import { Card, CardContent } from "@/components/ui/card"
import type { FinancialSummary } from "@/types"
import { AlertCircle, CalendarClock } from "lucide-react"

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
    month: "long",
    year: "numeric",
  })
}

interface FinancialSummaryCardProps {
  summary: FinancialSummary
}

export function FinancialSummaryCard({ summary }: FinancialSummaryCardProps) {
  return (
    <Card className="border border-border bg-card shadow-md">
      <CardContent className="flex flex-col gap-4 p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <AlertCircle className="h-4 w-4 text-primary" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Saldo pendiente total
            </span>
          </div>
        </div>
        <p className="text-3xl font-bold tracking-tight text-foreground">
          {formatCurrency(summary.totalDebt)}
        </p>
        <div className="flex gap-6">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-muted-foreground">Alquiler</span>
            <span className="text-sm font-semibold text-foreground">
              {formatCurrency(summary.pendingRents)}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-muted-foreground">Expensas</span>
            <span className="text-sm font-semibold text-foreground">
              {formatCurrency(summary.pendingExpenses)}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 border-t border-border pt-3">
          <CalendarClock className="h-3.5 w-3.5 text-primary" />
          <span className="text-xs font-medium text-muted-foreground">
            Proximo vencimiento: {formatDate(summary.nextDueDate)}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
