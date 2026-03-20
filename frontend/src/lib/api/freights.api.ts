import { apiClient } from './client'
import type {
  CreateFreightDto,
  Freight,
  FreightListResponse,
} from '@/types/freight'

export async function getFreights(params?: {
  page?: number
  limit?: number
  originCity?: string
  destinationCity?: string
  bodyType?: string
  status?: string
  minWeight?: number
  maxWeight?: number
  loadDate?: string
  query?: string
  sortByCreatedAt?: 'asc' | 'desc'
}) {
  const { data } = await apiClient.get<FreightListResponse>('/freights', {
    params,
  })
  return data
}

export async function getFreightById(id: string): Promise<Freight> {
  const { data } = await apiClient.get<Freight>(`/freights/${id}`)
  return data
}

export async function createFreight(
  payload: CreateFreightDto,
): Promise<Freight> {
  const { data } = await apiClient.post<Freight>('/freights', payload)
  return data
}

export async function getMyFreights(): Promise<Freight[]> {
  const { data } = await apiClient.get<Freight[]>('/freights/my')
  return data
}