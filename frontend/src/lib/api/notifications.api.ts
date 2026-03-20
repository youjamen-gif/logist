import { apiClient } from './client'
import type { NotificationItem } from '@/types/notification'

export async function getMyNotifications(): Promise<NotificationItem[]> {
  const { data } = await apiClient.get<NotificationItem[]>('/notifications/my')
  return data
}

export async function markNotificationAsRead(
  id: string,
): Promise<NotificationItem> {
  const { data } = await apiClient.patch<NotificationItem>(
    `/notifications/${id}/read`,
  )
  return data
}

export async function getUnreadNotificationsCount(): Promise<number> {
  const data = await getMyNotifications()
  return data.filter((item) => !item.isRead).length
}