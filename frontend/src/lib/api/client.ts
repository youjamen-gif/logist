import axios from 'axios'
import { clearTokens, getAccessToken } from '@/lib/auth/token-storage'

const baseURL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api'

export const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const token = getAccessToken()

  console.log('REQUEST TOKEN:', token)

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearTokens()
    }

    return Promise.reject(error)
  },
)