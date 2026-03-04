// ─── User & Contract ───

export interface User {
  id: string
  name: string
  email: string
  phone: string
  avatarUrl: string | null
  unit: string
  building: string
}

export interface Contract {
  id: string
  startDate: string
  endDate: string
  monthlyRent: number
  propertyAddress: string
  landlord: string
}

// ─── Receipts ───

export type ReceiptStatus = "pagado" | "pendiente" | "vencido"

export interface RentReceipt {
  id: string
  period: string
  amount: number
  dueDate: string
  status: ReceiptStatus
  paidDate: string | null
}

export interface ExpenseBreakdownItem {
  label: string
  amount: number
}

export interface ExpenseReceipt {
  id: string
  period: string
  amount: number
  dueDate: string
  status: ReceiptStatus
  paidDate: string | null
  breakdown: ExpenseBreakdownItem[]
}

// ─── Claims ───

export type ClaimCategory =
  | "plomeria"
  | "electricidad"
  | "areas-comunes"
  | "ascensor"
  | "limpieza"
  | "seguridad"
  | "otro"

export type ClaimStatus = "pendiente" | "en-curso" | "resuelto"

export interface Claim {
  id: string
  category: ClaimCategory
  title: string
  description: string
  status: ClaimStatus
  createdAt: string
  photoUrl: string | null
}

export interface CreateClaimPayload {
  category: ClaimCategory
  title: string
  description: string
}

// ─── Notifications ───

export interface AppNotification {
  id: string
  title: string
  message: string
  date: string
  read: boolean
}

// ─── Financial Summary ───

export interface FinancialSummary {
  totalDebt: number
  pendingRents: number
  pendingExpenses: number
  nextDueDate: string
}

// ─── Claim category labels ───

export const CLAIM_CATEGORY_LABELS: Record<ClaimCategory, string> = {
  plomeria: "Plomeria",
  electricidad: "Electricidad",
  "areas-comunes": "Areas Comunes",
  ascensor: "Ascensor",
  limpieza: "Limpieza",
  seguridad: "Seguridad",
  otro: "Otro",
}
