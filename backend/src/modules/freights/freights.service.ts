import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common'
import { Prisma } from '@prisma/client'
import { PrismaService } from '../../database/prisma.service'
import { CreateFreightDto } from './dto/create-freight.dto'
import { FilterFreightsDto } from './dto/filter-freights.dto'

@Injectable()
export class FreightsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateFreightDto) {
    return this.prisma.freight.create({
      data: {
        shipperUserId: userId,
        title: dto.title,
        originCity: dto.originCity,
        destinationCity: dto.destinationCity,
        bodyType: dto.bodyType,
        weight: dto.weight,
        price: dto.price,
        paymentType: dto.paymentType,
        loadDate: new Date(dto.loadDate),
        note: dto.note,
      },
      select: {
        id: true,
        title: true,
        originCity: true,
        destinationCity: true,
        bodyType: true,
        weight: true,
        price: true,
        paymentType: true,
        loadDate: true,
        note: true,
        status: true,
        createdAt: true,
      },
    })
  }

  async findAll(filters: FilterFreightsDto) {
    const page = filters.page ?? 1
    const limit = filters.limit ?? 10
    const skip = (page - 1) * limit

    let loadDateFilter: Prisma.DateTimeFilter | undefined

    if (filters.loadDate) {
      const start = new Date(filters.loadDate)
      const end = new Date(filters.loadDate)

      if (!Number.isNaN(start.getTime())) {
        start.setHours(0, 0, 0, 0)
        end.setHours(23, 59, 59, 999)

        loadDateFilter = {
          gte: start,
          lte: end,
        }
      }
    }

    const where: Prisma.FreightWhereInput = {
      ...(filters.originCity
        ? {
            originCity: {
              contains: filters.originCity,
              mode: 'insensitive',
            },
          }
        : {}),
      ...(filters.destinationCity
        ? {
            destinationCity: {
              contains: filters.destinationCity,
              mode: 'insensitive',
            },
          }
        : {}),
      ...(filters.bodyType
        ? {
            bodyType: {
              contains: filters.bodyType,
              mode: 'insensitive',
            },
          }
        : {}),
      ...(filters.status ? { status: filters.status as any } : {}),
      ...(filters.minWeight !== undefined || filters.maxWeight !== undefined
        ? {
            weight: {
              ...(filters.minWeight !== undefined ? { gte: filters.minWeight } : {}),
              ...(filters.maxWeight !== undefined ? { lte: filters.maxWeight } : {}),
            },
          }
        : {}),
      ...(loadDateFilter
        ? {
            loadDate: loadDateFilter,
          }
        : {}),
      ...(filters.query
        ? {
            OR: [
              {
                title: {
                  contains: filters.query,
                  mode: 'insensitive',
                },
              },
              {
                originCity: {
                  contains: filters.query,
                  mode: 'insensitive',
                },
              },
              {
                destinationCity: {
                  contains: filters.query,
                  mode: 'insensitive',
                },
              },
              {
                bodyType: {
                  contains: filters.query,
                  mode: 'insensitive',
                },
              },
              {
                paymentType: {
                  contains: filters.query,
                  mode: 'insensitive',
                },
              },
              {
                note: {
                  contains: filters.query,
                  mode: 'insensitive',
                },
              },
            ],
          }
        : {}),
    }

    const [items, total] = await Promise.all([
      this.prisma.freight.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          createdAt: filters.sortByCreatedAt ?? 'desc',
        },
        select: {
          id: true,
          title: true,
          originCity: true,
          destinationCity: true,
          bodyType: true,
          weight: true,
          price: true,
          paymentType: true,
          loadDate: true,
          note: true,
          status: true,
          createdAt: true,
        },
      }),
      this.prisma.freight.count({ where }),
    ])

    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    }
  }

  async findById(id: string) {
    const freight = await this.prisma.freight.findUnique({
      where: { id },
      select: {
        id: true,
        title: true,
        originCity: true,
        destinationCity: true,
        bodyType: true,
        weight: true,
        price: true,
        paymentType: true,
        loadDate: true,
        note: true,
        status: true,
        acceptedBidId: true,
        createdAt: true,
        shipper: {
         select: {
          id: true,
          name: true,
          phone: true,
          rating: true,
          reviewsCount: true,
    },
  },
  bids: {
    select: {
      id: true,
      amount: true,
      createdAt: true,
      driverUserId: true,
    },
  },
},
    })

    if (!freight) {
      throw new NotFoundException('Груз не найден')
    }

    return freight
  }

  async findMy(userId: string) {
    return this.prisma.freight.findMany({
      where: { shipperUserId: userId },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        title: true,
        originCity: true,
        destinationCity: true,
        bodyType: true,
        weight: true,
        price: true,
        paymentType: true,
        loadDate: true,
        note: true,
        status: true,
        createdAt: true,
      },
    })
  }

  async complete(userId: string, freightId: string) {
    const freight = await this.prisma.freight.findUnique({
      where: { id: freightId },
    })

    if (!freight) {
      throw new NotFoundException('Груз не найден')
    }

    if (freight.shipperUserId !== userId) {
      throw new BadRequestException('Это не ваш груз')
    }

    if (freight.status !== 'assigned') {
      throw new BadRequestException('Завершить можно только назначенный груз')
    }

    return this.prisma.freight.update({
      where: { id: freightId },
      data: {
        status: 'completed',
      },
      select: {
        id: true,
        title: true,
        status: true,
        updatedAt: true,
      },
    })
  }
}