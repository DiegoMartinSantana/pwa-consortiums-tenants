"use client"

import { Card, CardContent } from "@/components/ui/card"
import { StatusBadge } from "@/components/status-badge"
import type { ReceiptStatus } from "@/types"
import { Calendar, DollarSign } from "lucide-react"

interface ReceiptCardProps {
  period: string
  amount: number
  dueDate: string
  status: ReceiptStatus
  onPress?: () => void
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00")
  return date.toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

export function ReceiptCard({
  period,
  amount,
  dueDate,
  status,
  onPress,
}: ReceiptCardProps) {
  return (
    <Card
      className="cursor-pointer transition-shadow hover:shadow-md active:scale-[0.98]"
      onClick={onPress}
    >
      <CardContent className="flex items-center justify-between p-4">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-semibold text-foreground">{period}</p>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar className="h-3.5 w-3.5" />
            <span className="text-xs">Vence: {formatDate(dueDate)}</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <div className="flex items-center gap-1">
            <DollarSign className="h-3.5 w-3.5 text-foreground" />
            <span className="text-sm font-bold text-foreground">
              {formatCurrency(amount)}
            </span>
          </div>
          <StatusBadge status={status} />
        </div>
      </CardContent>
    </Card>
  )
}
