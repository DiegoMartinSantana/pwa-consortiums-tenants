"use client"

import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { useUserData } from "@/hooks/use-user"
import { useNotifications } from "@/hooks/use-notifications"
import { FinancialSummaryCard } from "@/components/financial-summary-card"
import { QuickActionButton } from "@/components/quick-action-button"
import { NotificationItem } from "@/components/notification-item"
import { LoadingScreen } from "@/components/loading-screen"
import {
  CreditCard,
  MessageSquareText,
  ChevronRight,
  Building2,
} from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const { user } = useAuth()
  const { financialSummary, isLoading } = useUserData()
  const { notifications, markAsRead } = useNotifications()
  const router = useRouter()

  const firstName = user?.name.split(" ")[0] ?? ""
  const latestNotifications = notifications.slice(0, 3)

  if (isLoading || !financialSummary) {
    return <LoadingScreen />
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Branded Header */}
      <div className="bg-primary px-5 pb-14 pt-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-foreground/15">
              <Building2 className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <p className="text-xs font-medium text-primary-foreground/70">
                Bienvenido,
              </p>
              <h1 className="text-lg font-bold text-primary-foreground">
                Hola, {firstName}
              </h1>
            </div>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/15 text-sm font-bold text-primary-foreground">
            {user?.unit ?? ""}
          </div>
        </div>
      </div>

      {/* Main Content - overlapping header */}
      <div className="-mt-8 flex flex-col gap-4 px-4 pb-6">
        {/* Financial Summary */}
        <FinancialSummaryCard summary={financialSummary} />

        {/* Quick Actions */}
        <div className="flex gap-3">
          <QuickActionButton
            icon={CreditCard}
            label="Mis Cuentas"
            onPress={() => router.push("/accounts")}
          />
          <QuickActionButton
            icon={MessageSquareText}
            label="Nuevo Reclamo"
            onPress={() => router.push("/claims/new")}
          />
        </div>

        {/* Recent Notifications */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">
              Notificaciones recientes
            </h2>
            <Link
              href="/notifications"
              className="flex items-center gap-0.5 text-xs font-medium text-primary"
            >
              Ver todas
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            {latestNotifications.map((notification, i) => (
              <div key={notification.id}>
                {i > 0 && <div className="mx-4 border-t border-border" />}
                <NotificationItem
                  notification={notification}
                  onPress={() => {
                    if (!notification.read) {
                      markAsRead(notification.id)
                    }
                  }}
                />
              </div>
            ))}
            {latestNotifications.length === 0 && (
              <p className="p-4 text-center text-sm text-muted-foreground">
                No hay notificaciones
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
