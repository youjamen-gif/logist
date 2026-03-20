import { apiClient } from './client'
import type { CreateBidDto } from '@/types/bid'

export async function createBid(payload: CreateBidDto) {
  const { data } = await apiClient.post('/bids', payload)
  return data
}

export async function getMyBids() {
  const { data } = await apiClient.get('/bids/my')
  return data
}

export async function acceptBid(bidId: string) {
  const { data } = await apiClient.post(`/bids/${bidId}/accept`)
  return data
}