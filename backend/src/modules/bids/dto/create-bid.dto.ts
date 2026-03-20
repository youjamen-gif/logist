import { IsNumber, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateBidDto {
  @IsString()
  @MinLength(1)
  freightId: string;

  @IsNumber()
  amount: number;

  @IsOptional()
  @IsString()
  note?: string;
}