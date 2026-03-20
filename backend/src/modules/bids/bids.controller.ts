import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { BidsService } from './bids.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { CreateBidDto } from './dto/create-bid.dto';
import { Param } from '@nestjs/common';

@Controller('bids')
export class BidsController {
  constructor(private readonly bidsService: BidsService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('driver', 'admin')
  @Post()
  create(@CurrentUser() user: any, @Body() dto: CreateBidDto) {
    return this.bidsService.create(user.userId, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('driver', 'admin')
  @Get('my')
  findMy(@CurrentUser() user: any) {
    return this.bidsService.findMy(user.userId);
  }
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('shipper', 'admin')
  @Get('freight/:id')
  findByFreight(
  @CurrentUser() user: any,
  @Param('id') id: string,
  ) {
  return this.bidsService.findByFreight(user.userId, id);
    }
  @Post(':id/accept')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('shipper', 'admin')
  accept(
  @CurrentUser() user: any,
  @Param('id') id: string,
  ) {
  return this.bidsService.acceptBid(user.userId, id);
    }
}