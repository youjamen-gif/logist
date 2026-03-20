export type NotificationType = 'new_bid' | 'bid_accepted'

export interface NotificationItem {
  id: string
  type: NotificationType
  title: string
  message: string
  freightId?: string | null
  isRead: boolean
  createdAt: string
}