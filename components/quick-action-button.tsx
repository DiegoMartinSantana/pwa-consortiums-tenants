"use client"

import type { LucideIcon } from "lucide-react"

interface QuickActionButtonProps {
  icon: LucideIcon
  label: string
  onPress: () => void
}

export function QuickActionButton({
  icon: Icon,
  label,
  onPress,
}: QuickActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onPress}
      className="flex flex-1 flex-col items-center gap-2 rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:shadow-md active:scale-[0.97]"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <span className="text-xs font-medium text-foreground">{label}</span>
    </button>
  )
}
