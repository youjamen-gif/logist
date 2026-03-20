import {
  Body,
  Controller,
  Get,
  Patch,
  UseGuards,
} from '@nestjs/common'
import { UsersService } from './users.service'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { CurrentUser } from '../../common/decorators/current-user.decorator'

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMe(@CurrentUser() user: { sub: string }) {
    return this.usersService.findPublicById(user.sub)
  }

  @UseGuards(JwtAuthGuard)
  @Patch('profile')
  updateProfile(
    @CurrentUser() user: { sub: string },
    @Body()
    dto: {
      name?: string
      phone?: string
    },
  ) {
    return this.usersService.updateProfile(user.sub, dto)
  }
}