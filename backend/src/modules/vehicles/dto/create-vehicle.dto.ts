import { IsNumber, IsString } from 'class-validator';

export class CreateVehicleDto {
  @IsString()
  plateNumber: string;

  @IsString()
  truckType: string;

  @IsNumber()
  capacity: number;
}