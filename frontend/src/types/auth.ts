import type { User } from './user'

export interface LoginDto {
  email: string
  password: string
}

export interface RegisterDto {
  email: string
  password: string
  name: string
  phone?: string
  role: 'driver' | 'shipper' | 'dispatcher'
}

export interface LoginResponse {
  accessToken: string
}

export interface RegisterResponse {
  message: string
  user: User
}