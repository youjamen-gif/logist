export interface Vehicle {
  id: string
  driverUserId: string
  plateNumber: string
  truckType: string
  capacity: number
  trailerNumber?: string | null
  dimensions?: string | null
  createdAt?: string
  updatedAt?: string
}

export interface CreateVehicleDto {
  plateNumber: string
  truckType: string
  capacity: number
}