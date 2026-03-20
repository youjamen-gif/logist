import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateBidDto } from './dto/create-bid.dto';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class BidsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notificationsService: NotificationsService,
  ) {}

  async create(userId: string, dto: CreateBidDto) {
    const freight = await this.prisma.freight.findUnique({
      where: { id: dto.freightId },
    });

    if (!freight) {
      throw new NotFoundException('Груз не найден');
    }

    if (freight.shipperUserId === userId) {
      throw new BadRequestException('Нельзя делать ставку на свой груз');
    }

    if (freight.status !== 'open') {
      throw new BadRequestException('Ставки на этот груз уже закрыты');
    }

    const existingBid = await this.prisma.bid.findFirst({
      where: {
        freightId: dto.freightId,
        driverUserId: userId,
      },
    });

    if (existingBid) {
      throw new BadRequestException('Вы уже сделали ставку на этот груз');
    }

    const bid = await this.prisma.bid.create({
      data: {
        freightId: dto.freightId,
        driverUserId: userId,
        amount: dto.amount,
        note: dto.note,
      },
      select: {
        id: true,
        freightId: true,
        driverUserId: true,
        amount: true,
        note: true,
        createdAt: true,
      },
    });

    await this.notificationsService.create(
      freight.shipperUserId,
           'new_bid',
           'Новая ставка',
           `По вашему грузу появилась новая ставка на сумму ${dto.amount}`,
            dto.freightId,
    );

    return bid;
  }

  async findMy(userId: string) {
    return this.prisma.bid.findMany({
      where: { driverUserId: userId },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        freightId: true,
        amount: true,
        note: true,
        createdAt: true,
      },
    });
  }

  async findByFreight(userId: string, freightId: string) {
    const freight = await this.prisma.freight.findUnique({
      where: { id: freightId },
    });

    if (!freight) {
      throw new NotFoundException('Груз не найден');
    }

    if (freight.shipperUserId !== userId) {
      throw new BadRequestException('Это не ваш груз');
    }

    return this.prisma.bid.findMany({
      where: { freightId },
      orderBy: { amount: 'asc' },
      select: {
        id: true,
        amount: true,
        note: true,
        createdAt: true,
        driver: {
          select: {
            id: true,
            name: true,
            phone: true,
          },
        },
      },
    });
  }

  async acceptBid(userId: string, bidId: string) {
  const bid = await this.prisma.bid.findUnique({
    where: { id: bidId },
    include: { freight: true },
  });

  if (!bid) {
    throw new NotFoundException('Ставка не найдена');
  }

  if (bid.freight.shipperUserId !== userId) {
    throw new BadRequestException('Это не ваш груз');
  }

  if (bid.freight.status !== 'open') {
    throw new BadRequestException('Этот груз уже не доступен для принятия ставки');
  }

  await this.prisma.freight.update({
    where: { id: bid.freightId },
    data: {
      status: 'assigned',
      acceptedBidId: bid.id,
    },
  });

  await this.notificationsService.create(
    bid.driverUserId,
    'bid_accepted',
    'Ставка принята',
    'Ваша ставка была принята грузовладельцем',
    bid.freightId,
  );

  return {
    message: 'Ставка принята',
    bidId: bid.id,
    freightId: bid.freightId,
    status: 'assigned',
  };
}
}