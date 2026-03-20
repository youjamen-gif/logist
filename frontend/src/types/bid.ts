export interface CreateBidDto {
  freightId: string
  amount: number
  note?: string
}

export interface Bid {
  id: string
  amount: number
  note?: string | null
  createdAt: string
  updatedAt?: string
  freightId: string
  driverId?: string

  freight?: {
    id: string
    title?: string | null
    originCity?: string | null
    destinationCity?: string | null
    price?: number | null
    status?: string
  }
}