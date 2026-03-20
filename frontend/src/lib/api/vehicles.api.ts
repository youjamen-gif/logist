import { apiClient } from './client'
import type { CreateVehicleDto, Vehicle } from '@/types/vehicle'

export async function createVehicle(payload: CreateVehicleDto): Promise<Vehicle> {
  const { data } = await apiClient.post<Vehicle>('/vehicles', payload)
  return data
}

export async function getMyVehicles(): Promise<Vehicle[]> {
  const { data } = await apiClient.get<Vehicle[]>('/vehicles/my')
  return data
}