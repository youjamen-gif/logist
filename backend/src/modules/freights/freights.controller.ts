import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { FreightsService } from './freights.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { CreateFreightDto } from './dto/create-freight.dto';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { FilterFreightsDto } from './dto/filter-freights.dto';

@Controller('freights')
export class FreightsController {
  constructor(private readonly freightsService: FreightsService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('shipper', 'admin')
  @Post()
  create(@CurrentUser() user: any, @Body() dto: CreateFreightDto) {
    return this.freightsService.create(user.userId, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('my')
  findMy(@CurrentUser() user: any) {
    return this.freightsService.findMy(user.userId);
  }

  @Get()
  findAll(@Query() query: FilterFreightsDto) {
    return this.freightsService.findAll(query);
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.freightsService.findById(id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('shipper', 'admin')
  @Post(':id/complete')
  complete(@CurrentUser() user: any, @Param('id') id: string) {
    return this.freightsService.complete(user.userId, id);
  }
}