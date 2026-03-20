export type FreightStatus = 'open' | 'assigned' | 'completed'

export interface Freight {
  id: string
  title?: string | null
  originCity?: string | null
  destinationCity?: string | null
  bodyType?: string | null
  weight?: number | null
  price?: number | null
  paymentType?: string | null
  loadDate?: string | null
  note?: string | null
  status: FreightStatus
  acceptedBidId?: string | null
  createdAt?: string | null
  updatedAt?: string | null
  shipper?: {
    id: string
    name: string
    phone?: string | null
    rating?: number | null
    reviewsCount?: number | null
  }
  bids?: Array<{
    id: string
    amount: number
    createdAt: string
    driverUserId: string
  }>
}

export interface FreightListResponse {
  items: Freight[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export interface CreateFreightDto {
  title: string
  originCity: string
  destinationCity: string
  bodyType: string
  weight: number
  price?: number
  paymentType: string
  loadDate: string
  note?: string
}