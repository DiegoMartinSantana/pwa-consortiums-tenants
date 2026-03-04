"use client"

import { MobileHeader } from "@/components/mobile-header"
import { NotificationItem } from "@/components/notification-item"
import { LoadingList } from "@/components/loading-screen"
import { useNotifications } from "@/hooks/use-notifications"

export default function NotificationsPage() {
  const { notifications, isLoading, markAsRead } = useNotifications()

  return (
    <div className="flex flex-col">
      <MobileHeader title="Notificaciones" />

      {isLoading ? (
        <LoadingList />
      ) : (
        <div className="flex flex-col">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-12">
              <p className="text-sm text-muted-foreground">
                No tenes notificaciones
              </p>
            </div>
          ) : (
            notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onPress={() => {
                  if (!notification.read) {
                    markAsRead(notification.id)
                  }
                }}
              />
            ))
          )}
        </div>
      )}
    </div>
  )
}
