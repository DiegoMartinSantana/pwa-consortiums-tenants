"use client"

import { useState } from "react"
import { MobileHeader } from "@/components/mobile-header"
import { ReceiptCard } from "@/components/receipt-card"
import { StatusBadge } from "@/components/status-badge"
import { LoadingList } from "@/components/loading-screen"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from "@/components/ui/drawer"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { useRents } from "@/hooks/use-rents"
import { useExpenses } from "@/hooks/use-expenses"
import type { RentReceipt, ExpenseReceipt } from "@/types"
import { X } from "lucide-react"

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

export default function AccountsPage() {
  const { rents, isLoading: rentsLoading } = useRents()
  const { expenses, isLoading: expensesLoading } = useExpenses()
  const [selectedRent, setSelectedRent] = useState<RentReceipt | null>(null)
  const [selectedExpense, setSelectedExpense] = useState<ExpenseReceipt | null>(
    null
  )

  return (
    <div className="flex flex-col">
      <MobileHeader title="Mis Cuentas" />

      <Tabs defaultValue="alquileres" className="flex flex-col">
        <div className="px-4 pt-3">
          <TabsList className="w-full">
            <TabsTrigger value="alquileres" className="flex-1">
              Alquileres
            </TabsTrigger>
            <TabsTrigger value="expensas" className="flex-1">
              Expensas
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="alquileres" className="flex flex-col gap-3 p-4">
          {rentsLoading ? (
            <LoadingList />
          ) : (
            rents.map((rent) => (
              <ReceiptCard
                key={rent.id}
                period={rent.period}
                amount={rent.amount}
                dueDate={rent.dueDate}
                status={rent.status}
                onPress={() => setSelectedRent(rent)}
              />
            ))
          )}
        </TabsContent>

        <TabsContent value="expensas" className="flex flex-col gap-3 p-4">
          {expensesLoading ? (
            <LoadingList />
          ) : (
            expenses.map((expense) => (
              <ReceiptCard
                key={expense.id}
                period={expense.period}
                amount={expense.amount}
                dueDate={expense.dueDate}
                status={expense.status}
                onPress={() => setSelectedExpense(expense)}
              />
            ))
          )}
        </TabsContent>
      </Tabs>

      {/* Rent Detail Drawer */}
      <Drawer
        open={!!selectedRent}
        onOpenChange={(open) => {
          if (!open) setSelectedRent(null)
        }}
      >
        <DrawerContent>
          {selectedRent && (
            <>
              <DrawerHeader className="relative">
                <DrawerClose asChild>
                  <button
                    type="button"
                    className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100"
                    aria-label="Cerrar"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </DrawerClose>
                <DrawerTitle>Alquiler - {selectedRent.period}</DrawerTitle>
                <DrawerDescription>
                  Detalle del recibo de alquiler
                </DrawerDescription>
              </DrawerHeader>
              <div className="flex flex-col gap-4 px-4 pb-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Monto</span>
                  <span className="text-lg font-bold text-foreground">
                    {formatCurrency(selectedRent.amount)}
                  </span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Vencimiento
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {formatDate(selectedRent.dueDate)}
                  </span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Estado</span>
                  <StatusBadge status={selectedRent.status} />
                </div>
                {selectedRent.paidDate && (
                  <>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Fecha de pago
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        {formatDate(selectedRent.paidDate)}
                      </span>
                    </div>
                  </>
                )}
                {selectedRent.status !== "pagado" && (
                  <Button className="mt-2 h-12 text-base font-semibold">
                    Pagar ahora
                  </Button>
                )}
              </div>
            </>
          )}
        </DrawerContent>
      </Drawer>

      {/* Expense Detail Drawer */}
      <Drawer
        open={!!selectedExpense}
        onOpenChange={(open) => {
          if (!open) setSelectedExpense(null)
        }}
      >
        <DrawerContent>
          {selectedExpense && (
            <>
              <DrawerHeader className="relative">
                <DrawerClose asChild>
                  <button
                    type="button"
                    className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100"
                    aria-label="Cerrar"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </DrawerClose>
                <DrawerTitle>Expensas - {selectedExpense.period}</DrawerTitle>
                <DrawerDescription>
                  Detalle del recibo de expensas
                </DrawerDescription>
              </DrawerHeader>
              <div className="flex flex-col gap-4 px-4 pb-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Total
                  </span>
                  <span className="text-lg font-bold text-foreground">
                    {formatCurrency(selectedExpense.amount)}
                  </span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Estado</span>
                  <StatusBadge status={selectedExpense.status} />
                </div>
                <Separator />
                <div className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-foreground">
                    Desglose
                  </span>
                  {selectedExpense.breakdown.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between"
                    >
                      <span className="text-sm text-muted-foreground">
                        {item.label}
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  ))}
                </div>
                {selectedExpense.status !== "pagado" && (
                  <Button className="mt-2 h-12 text-base font-semibold">
                    Pagar ahora
                  </Button>
                )}
              </div>
            </>
          )}
        </DrawerContent>
      </Drawer>
    </div>
  )
}
