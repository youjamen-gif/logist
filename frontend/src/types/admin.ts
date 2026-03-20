export interface AdminDashboardResponse {
  message: string
}

export interface AdminUser {
  id: string
  email: string
  name: string
  phone?: string | null
  role: string
  status: string
  createdAt?: string
  updatedAt?: string
}