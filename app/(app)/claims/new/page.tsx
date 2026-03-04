"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { MobileHeader } from "@/components/mobile-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { useClaims } from "@/hooks/use-claims"
import { CLAIM_CATEGORY_LABELS } from "@/types"
import type { ClaimCategory } from "@/types"
import { Loader2, Camera } from "lucide-react"

const categories = Object.entries(CLAIM_CATEGORY_LABELS) as [
  ClaimCategory,
  string,
][]

export default function NewClaimPage() {
  const router = useRouter()
  const { submitClaim, isSubmitting } = useClaims()
  const [category, setCategory] = useState<ClaimCategory | "">("")
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [success, setSuccess] = useState(false)

  const isValid = category !== "" && title.trim().length > 0 && description.trim().length > 0

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isValid || category === "") return

    try {
      await submitClaim({
        category,
        title: title.trim(),
        description: description.trim(),
      })
      setSuccess(true)
      setTimeout(() => {
        router.push("/claims")
      }, 1500)
    } catch {
      // handled by hook
    }
  }

  if (success) {
    return (
      <div className="flex flex-col">
        <MobileHeader title="Nuevo Reclamo" showBack />
        <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 pt-24">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-status-paid-bg)]">
            <svg
              className="h-8 w-8 text-[var(--color-status-paid-foreground)]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <div className="text-center">
            <h2 className="text-lg font-semibold text-foreground">
              Reclamo enviado
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Tu reclamo fue registrado correctamente. Te notificaremos cuando
              haya novedades.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col">
      <MobileHeader title="Nuevo Reclamo" showBack />

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-4">
        <Card>
          <CardContent className="flex flex-col gap-4 p-4">
            {/* Category */}
            <div className="flex flex-col gap-2">
              <Label className="text-sm font-medium text-foreground">
                Categoria
              </Label>
              <Select
                value={category}
                onValueChange={(val) => setCategory(val as ClaimCategory)}
              >
                <SelectTrigger className="h-12 w-full">
                  <SelectValue placeholder="Selecciona una categoria" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Title */}
            <div className="flex flex-col gap-2">
              <Label className="text-sm font-medium text-foreground">
                Titulo
              </Label>
              <Input
                placeholder="Ej: Perdida de agua en cocina"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="h-12"
                maxLength={80}
              />
            </div>

            {/* Description */}
            <div className="flex flex-col gap-2">
              <Label className="text-sm font-medium text-foreground">
                Descripcion
              </Label>
              <Textarea
                placeholder="Describe el problema con el mayor detalle posible..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                maxLength={500}
              />
              <span className="text-right text-xs text-muted-foreground">
                {description.length}/500
              </span>
            </div>

            {/* Photo (simulated) */}
            <div className="flex flex-col gap-2">
              <Label className="text-sm font-medium text-foreground">
                Foto (opcional)
              </Label>
              <button
                type="button"
                className="flex h-24 items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border transition-colors hover:bg-muted"
              >
                <Camera className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  Agregar foto
                </span>
              </button>
            </div>
          </CardContent>
        </Card>

        <Button
          type="submit"
          disabled={!isValid || isSubmitting}
          className="h-12 text-base font-semibold"
        >
          {isSubmitting ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : null}
          {isSubmitting ? "Enviando..." : "Enviar Reclamo"}
        </Button>
      </form>
    </div>
  )
}
