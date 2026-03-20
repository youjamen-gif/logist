import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../../database/prisma.service'

@Injectable()
export class NotificationsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    userId: string,
    type: 'new_bid' | 'bid_accepted',
    title: string,
    message: string,
    freightId?: string,
  ) {
    return this.prisma.notification.create({
      data: {
        userId,
        type,
        title,
        message,
        freightId,
      },
      select: {
        id: true,
        userId: true,
        type: true,
        title: true,
        message: true,
        freightId: true,
        isRead: true,
        createdAt: true,
      },
    })
  }

  async findMy(userId: string) {
    return this.prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        type: true,
        title: true,
        message: true,
        freightId: true,
        isRead: true,
        createdAt: true,
      },
    })
  }

  async markAsRead(userId: string, id: string) {
    const notification = await this.prisma.notification.findFirst({
      where: {
        id,
        userId,
      },
    })

    if (!notification) {
      throw new NotFoundException('Уведомление не найдено')
    }

    return this.prisma.notification.update({
      where: { id },
      data: { isRead: true },
      select: {
        id: true,
        type: true,
        title: true,
        message: true,
        freightId: true,
        isRead: true,
        createdAt: true,
      },
    })
  }
}