"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Building2, Loader2 } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const { login, isLoading, error } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    try {
      await login(email, password)
      router.push("/dashboard")
    } catch {
      // error is handled by the auth context
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header branding */}
      <div className="flex flex-col items-center gap-4 bg-primary px-6 pb-10 pt-16">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-foreground/10">
          <Building2 className="h-9 w-9 text-primary-foreground" />
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-primary-foreground">
            ConsorcioApp
          </h1>
          <p className="mt-1 text-sm text-primary-foreground/70">
            Gestion de inquilinos
          </p>
        </div>
      </div>

      {/* Login form */}
      <div className="-mt-4 flex flex-1 flex-col px-5">
        <Card className="rounded-xl shadow-lg">
          <CardContent className="flex flex-col gap-5 p-5">
            <div className="text-center">
              <h2 className="text-lg font-semibold text-foreground">
                Iniciar sesion
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Ingresa tus credenciales para acceder
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="email" className="text-sm font-medium text-foreground">
                  Correo electronico
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="carlos@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="h-12"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="password" className="text-sm font-medium text-foreground">
                  Contrasena
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="123456"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="h-12"
                />
              </div>

              {error && (
                <p className="rounded-lg bg-[var(--color-status-overdue-bg)] p-3 text-xs text-[var(--color-status-overdue-foreground)]">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                disabled={isLoading}
                className="h-12 text-base font-semibold"
              >
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : null}
                {isLoading ? "Ingresando..." : "Ingresar"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Demo: carlos@email.com / 123456
        </p>
      </div>
    </div>
  )
}
