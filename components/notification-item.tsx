"use client"

import { cn } from "@/lib/utils"
import type { AppNotification } from "@/types"

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00")
  return date.toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "short",
  })
}

interface NotificationItemProps {
  notification: AppNotification
  onPress?: () => void
}

export function NotificationItem({
  notification,
  onPress,
}: NotificationItemProps) {
  return (
    <button
      type="button"
      onClick={onPress}
      className={cn(
        "flex w-full items-start gap-3 rounded-lg p-4 text-left transition-colors",
        notification.read
          ? "bg-card"
          : "bg-primary/5"
      )}
    >
      <div className="relative mt-1.5 shrink-0">
        <div
          className={cn(
            "h-2.5 w-2.5 rounded-full",
            notification.read ? "bg-muted" : "bg-primary"
          )}
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="flex items-start justify-between gap-2">
          <p
            className={cn(
              "text-sm line-clamp-1",
              notification.read
                ? "font-medium text-foreground"
                : "font-semibold text-foreground"
            )}
          >
            {notification.title}
          </p>
          <span className="shrink-0 text-xs text-muted-foreground">
            {formatDate(notification.date)}
          </span>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-2">
          {notification.message}
        </p>
      </div>
    </button>
  )
}
