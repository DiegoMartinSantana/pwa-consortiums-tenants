import { Card, CardContent } from "@/components/ui/card"
import { StatusBadge } from "@/components/status-badge"
import { CLAIM_CATEGORY_LABELS } from "@/types"
import type { Claim } from "@/types"
import {
  Droplets,
  Zap,
  Building2,
  ArrowUpDown,
  Sparkles,
  Shield,
  HelpCircle,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { ClaimCategory } from "@/types"

const categoryIcons: Record<ClaimCategory, LucideIcon> = {
  plomeria: Droplets,
  electricidad: Zap,
  "areas-comunes": Building2,
  ascensor: ArrowUpDown,
  limpieza: Sparkles,
  seguridad: Shield,
  otro: HelpCircle,
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00")
  return date.toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

interface ClaimCardProps {
  claim: Claim
}

export function ClaimCard({ claim }: ClaimCardProps) {
  const Icon = categoryIcons[claim.category]

  return (
    <Card>
      <CardContent className="flex items-start gap-3 p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-semibold text-foreground line-clamp-1">
              {claim.title}
            </p>
            <StatusBadge status={claim.status} className="shrink-0" />
          </div>
          <p className="text-xs text-muted-foreground">
            {CLAIM_CATEGORY_LABELS[claim.category]}
          </p>
          <p className="text-xs text-muted-foreground line-clamp-2">
            {claim.description}
          </p>
          <p className="mt-1 text-xs text-muted-foreground/70">
            {formatDate(claim.createdAt)}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
