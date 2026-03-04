"use client"

import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { useUserData } from "@/hooks/use-user"
import { MobileHeader } from "@/components/mobile-header"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { LoadingScreen } from "@/components/loading-screen"
import {
  UserRound,
  Mail,
  Phone,
  Building2,
  Home,
  CalendarDays,
  DollarSign,
  LogOut,
} from "lucide-react"

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00")
  return date.toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const { contract, isLoading } = useUserData()
  const router = useRouter()

  function handleLogout() {
    logout()
    router.replace("/")
  }

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <div className="flex flex-col">
      <MobileHeader title="Mi Perfil" />

      <div className="flex flex-col gap-4 p-4">
        {/* Avatar + Name */}
        <div className="flex flex-col items-center gap-3 py-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <UserRound className="h-10 w-10 text-primary" />
          </div>
          <div className="text-center">
            <h2 className="text-lg font-bold text-foreground">{user?.name}</h2>
            <p className="text-sm text-muted-foreground">
              Unidad {user?.unit} - {user?.building}
            </p>
          </div>
        </div>

        {/* Contact Info */}
        <Card>
          <CardContent className="flex flex-col gap-3 p-4">
            <h3 className="text-sm font-semibold text-foreground">
              Datos de contacto
            </h3>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-foreground">{user?.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-foreground">{user?.phone}</span>
            </div>
          </CardContent>
        </Card>

        {/* Contract Info */}
        {contract && (
          <Card>
            <CardContent className="flex flex-col gap-3 p-4">
              <h3 className="text-sm font-semibold text-foreground">
                Datos del contrato
              </h3>
              <div className="flex items-start gap-3">
                <Home className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="text-sm text-foreground">
                  {contract.propertyAddress}
                </span>
              </div>
              <Separator />
              <div className="flex items-center gap-3">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground">
                    Propietario
                  </span>
                  <span className="text-sm text-foreground">
                    {contract.landlord}
                  </span>
                </div>
              </div>
              <Separator />
              <div className="flex items-center gap-3">
                <CalendarDays className="h-4 w-4 text-muted-foreground" />
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground">
                    Vigencia
                  </span>
                  <span className="text-sm text-foreground">
                    {formatDate(contract.startDate)} -{" "}
                    {formatDate(contract.endDate)}
                  </span>
                </div>
              </div>
              <Separator />
              <div className="flex items-center gap-3">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground">
                    Alquiler mensual
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    {formatCurrency(contract.monthlyRent)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Logout */}
        <Button
          variant="outline"
          className="h-12 text-base font-medium text-[var(--color-status-overdue-foreground)]"
          onClick={handleLogout}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Cerrar sesion
        </Button>
      </div>
    </div>
  )
}
