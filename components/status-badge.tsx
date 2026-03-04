import { cn } from "@/lib/utils"
import type { ReceiptStatus, ClaimStatus } from "@/types"

type StatusType = ReceiptStatus | ClaimStatus

const statusConfig: Record<
  StatusType,
  { label: string; className: string }
> = {
  pagado: {
    label: "Pagado",
    className:
      "bg-[var(--color-status-paid-bg)] text-[var(--color-status-paid-foreground)]",
  },
  pendiente: {
    label: "Pendiente",
    className:
      "bg-[var(--color-status-pending-bg)] text-[var(--color-status-pending-foreground)]",
  },
  vencido: {
    label: "Vencido",
    className:
      "bg-[var(--color-status-overdue-bg)] text-[var(--color-status-overdue-foreground)]",
  },
  "en-curso": {
    label: "En Curso",
    className:
      "bg-[var(--color-status-in-progress-bg)] text-[var(--color-status-in-progress-foreground)]",
  },
  resuelto: {
    label: "Resuelto",
    className:
      "bg-[var(--color-status-resolved-bg)] text-[var(--color-status-resolved-foreground)]",
  },
}

interface StatusBadgeProps {
  status: StatusType
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status]
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  )
}
