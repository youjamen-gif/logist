import { Injectable } from '@nestjs/common'
import { PrismaService } from '../../database/prisma.service'
import { UserRole } from '@prisma/client'

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    })
  }

  async create(data: {
    email: string
    passwordHash: string
    name: string
    phone?: string
    role: UserRole
  }) {
    return this.prisma.user.create({
      data,
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        role: true,
        status: true,
        rating: true,
        reviewsCount: true,
        createdAt: true,
        updatedAt: true,
      },
    })
  }

  async findByIdWithPassword(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
    })
  }

  async findPublicById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        role: true,
        status: true,
        rating: true,
        reviewsCount: true,
        createdAt: true,
        updatedAt: true,
      },
    })
  }

  async updateRefreshTokenHash(userId: string, refreshTokenHash: string | null) {
    return this.prisma.user.update({
      where: { id: userId },
      data: { refreshTokenHash },
    })
  }

  async findAll() {
    return this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        role: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    })
  }

  async blockUser(id: string) {
    return this.prisma.user.update({
      where: { id },
      data: { status: 'blocked' },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        role: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    })
  }

  async updateProfile(
    userId: string,
    dto: {
      name?: string
      phone?: string
    },
  ) {
    return this.prisma.user.update({
      where: { id: userId },
      data: {
        ...(dto.name !== undefined ? { name: dto.name } : {}),
        ...(dto.phone !== undefined ? { phone: dto.phone } : {}),
      },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        role: true,
        status: true,
        rating: true,
        reviewsCount: true,
        createdAt: true,
        updatedAt: true,
      },
    })
  }
}