export type UserRole = 'driver' | 'shipper' | 'dispatcher' | 'admin'
export type UserStatus = 'active' | 'blocked' | 'pending'

export interface User {
  id: string
  email: string
  name: string
  phone?: string | null
  role: UserRole
  status: UserStatus
  rating?: number
  reviewsCount?: number
  createdAt?: string
  updatedAt?: string
}