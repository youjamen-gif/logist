import { Transform, Type } from 'class-transformer'
import { IsIn, IsNumber, IsOptional, IsString, Min } from 'class-validator'

export class FilterFreightsDto {
  @IsOptional()
  @IsString()
  originCity?: string

  @IsOptional()
  @IsString()
  destinationCity?: string

  @IsOptional()
  @IsString()
  bodyType?: string

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  minWeight?: number

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  maxWeight?: number

  @IsOptional()
  @IsString()
  loadDate?: string

  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  query?: string

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page: number = 1

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  limit: number = 10

  @IsOptional()
  @IsIn(['asc', 'desc'])
  sortByCreatedAt: 'asc' | 'desc' = 'desc'

  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  status?: string
}