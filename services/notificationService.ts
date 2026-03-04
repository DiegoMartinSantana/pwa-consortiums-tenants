import type { AppNotification } from "@/types"
import { mockNotifications } from "@/data/mocks"

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

let notifications = [...mockNotifications]

export async function getNotifications(): Promise<AppNotification[]> {
  await delay(350)
  return [...notifications].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}

export async function markAsRead(id: string): Promise<void> {
  await delay(200)
  notifications = notifications.map((n) =>
    n.id === id ? { ...n, read: true } : n
  )
}

export async function getUnreadCount(): Promise<number> {
  await delay(100)
  return notifications.filter((n) => !n.read).length
}
