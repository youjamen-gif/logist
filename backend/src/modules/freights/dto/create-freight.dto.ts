import {
  IsDateString,
  IsNumber,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateFreightDto {
  @IsString()
  @MinLength(3)
  title: string;

  @IsString()
  @MinLength(2)
  originCity: string;

  @IsString()
  @MinLength(2)
  destinationCity: string;

  @IsString()
  bodyType: string;

  @IsNumber()
  weight: number;

  @IsOptional()
  @IsNumber()
  price?: number;

  @IsString()
  paymentType: string;

  @IsDateString()
  loadDate: string;

  @IsOptional()
  @IsString()
  note?: string;
}