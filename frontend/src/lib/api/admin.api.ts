import { apiClient } from './client'
import { clearTokens, setTokens } from '@/lib/auth/token-storage'
import type {
  LoginDto,
  RegisterDto,
  LoginResponse,
  RegisterResponse,
} from '@/types/auth'
import type { User } from '@/types/user'

export async function login(payload: LoginDto): Promise<LoginResponse> {
  const { data } = await apiClient.post<LoginResponse>('/auth/login', payload)

  console.log('LOGIN RESPONSE:', data)

  if (data.accessToken) {
    setTokens(data.accessToken)
  }

  return data
}

export async function register(payload: RegisterDto): Promise<RegisterResponse> {
  const { data } = await apiClient.post<RegisterResponse>('/auth/register', payload)
  return data
}

export async function logout() {
  clearTokens()
  return { success: true }
}

export async function getMe(): Promise<User> {
  const { data } = await apiClient.get<User>('/auth/me')
  return data
}