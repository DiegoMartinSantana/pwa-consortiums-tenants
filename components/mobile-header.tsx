"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { cn } from "@/lib/utils"

interface MobileHeaderProps {
  title: string
  showBack?: boolean
  className?: string
  rightAction?: React.ReactNode
}

export function MobileHeader({
  title,
  showBack = false,
  className,
  rightAction,
}: MobileHeaderProps) {
  const router = useRouter()

  return (
    <header
      className={cn(
        "sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-border bg-card px-4",
        className
      )}
    >
      {showBack && (
        <button
          type="button"
          onClick={() => router.back()}
          className="flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:bg-muted active:bg-muted"
          aria-label="Volver"
        >
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </button>
      )}
      <h1 className="flex-1 text-base font-semibold text-foreground">
        {title}
      </h1>
      {rightAction && <div>{rightAction}</div>}
    </header>
  )
}
