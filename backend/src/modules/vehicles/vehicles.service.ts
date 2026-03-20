import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';

@Injectable()
export class VehiclesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateVehicleDto) {
    return this.prisma.vehicle.create({
      data: {
        driverUserId: userId,
        plateNumber: dto.plateNumber,
        truckType: dto.truckType,
        capacity: dto.capacity,
      },
    });
  }

  async findMy(userId: string) {
    return this.prisma.vehicle.findMany({
      where: { driverUserId: userId },
      orderBy: { createdAt: 'desc' },
    });
  }
}