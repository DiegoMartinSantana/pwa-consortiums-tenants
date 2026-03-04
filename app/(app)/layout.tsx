"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { BottomNav } from "@/components/bottom-nav"
import { useNotifications } from "@/hooks/use-notifications"
import { Loader2 } from "lucide-react"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, isHydrated } = useAuth()
  const router = useRouter()
  const { unreadCount } = useNotifications()

  useEffect(() => {
    if (isHydrated && !user) {
      router.replace("/")
    }
  }, [user, isHydrated, router])

  // Show spinner while hydrating auth state from sessionStorage
  if (!isHydrated || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1 pb-20">{children}</main>
      <BottomNav unreadCount={unreadCount} />
    </div>
  )
}
