import type {
  User,
  Contract,
  RentReceipt,
  ExpenseReceipt,
  Claim,
  AppNotification,
  FinancialSummary,
} from "@/types"

export const mockUser: User = {
  id: "usr-001",
  name: "Carlos Mendez",
  email: "carlos.mendez@email.com",
  phone: "+54 11 5555-1234",
  avatarUrl: null,
  unit: "4B",
  building: "Edificio Rivadavia 1250",
}

export const mockContract: Contract = {
  id: "ctr-001",
  startDate: "2025-03-01",
  endDate: "2028-03-01",
  monthlyRent: 285000,
  propertyAddress: "Av. Rivadavia 1250, Piso 4, Dpto B, CABA",
  landlord: "Maria Gonzalez",
}

export const mockRentReceipts: RentReceipt[] = [
  {
    id: "rent-001",
    period: "Marzo 2026",
    amount: 285000,
    dueDate: "2026-03-10",
    status: "pendiente",
    paidDate: null,
  },
  {
    id: "rent-002",
    period: "Febrero 2026",
    amount: 285000,
    dueDate: "2026-02-10",
    status: "vencido",
    paidDate: null,
  },
  {
    id: "rent-003",
    period: "Enero 2026",
    amount: 270000,
    dueDate: "2026-01-10",
    status: "pagado",
    paidDate: "2026-01-08",
  },
  {
    id: "rent-004",
    period: "Diciembre 2025",
    amount: 270000,
    dueDate: "2025-12-10",
    status: "pagado",
    paidDate: "2025-12-09",
  },
  {
    id: "rent-005",
    period: "Noviembre 2025",
    amount: 255000,
    dueDate: "2025-11-10",
    status: "pagado",
    paidDate: "2025-11-07",
  },
  {
    id: "rent-006",
    period: "Octubre 2025",
    amount: 255000,
    dueDate: "2025-10-10",
    status: "pagado",
    paidDate: "2025-10-10",
  },
]

export const mockExpenseReceipts: ExpenseReceipt[] = [
  {
    id: "exp-001",
    period: "Marzo 2026",
    amount: 45200,
    dueDate: "2026-03-15",
    status: "pendiente",
    paidDate: null,
    breakdown: [
      { label: "Limpieza", amount: 12000 },
      { label: "Seguridad", amount: 8500 },
      { label: "Mantenimiento ascensor", amount: 6200 },
      { label: "Agua y cloacas", amount: 5500 },
      { label: "Electricidad partes comunes", amount: 4800 },
      { label: "Administracion", amount: 8200 },
    ],
  },
  {
    id: "exp-002",
    period: "Febrero 2026",
    amount: 43800,
    dueDate: "2026-02-15",
    status: "pagado",
    paidDate: "2026-02-14",
    breakdown: [
      { label: "Limpieza", amount: 11500 },
      { label: "Seguridad", amount: 8500 },
      { label: "Mantenimiento ascensor", amount: 6000 },
      { label: "Agua y cloacas", amount: 5300 },
      { label: "Electricidad partes comunes", amount: 4500 },
      { label: "Administracion", amount: 8000 },
    ],
  },
  {
    id: "exp-003",
    period: "Enero 2026",
    amount: 42100,
    dueDate: "2026-01-15",
    status: "pagado",
    paidDate: "2026-01-13",
    breakdown: [
      { label: "Limpieza", amount: 11000 },
      { label: "Seguridad", amount: 8200 },
      { label: "Mantenimiento ascensor", amount: 5800 },
      { label: "Agua y cloacas", amount: 5100 },
      { label: "Electricidad partes comunes", amount: 4200 },
      { label: "Administracion", amount: 7800 },
    ],
  },
  {
    id: "exp-004",
    period: "Diciembre 2025",
    amount: 41500,
    dueDate: "2025-12-15",
    status: "pagado",
    paidDate: "2025-12-14",
    breakdown: [
      { label: "Limpieza", amount: 10800 },
      { label: "Seguridad", amount: 8000 },
      { label: "Mantenimiento ascensor", amount: 5600 },
      { label: "Agua y cloacas", amount: 5000 },
      { label: "Electricidad partes comunes", amount: 4100 },
      { label: "Administracion", amount: 8000 },
    ],
  },
  {
    id: "exp-005",
    period: "Noviembre 2025",
    amount: 40200,
    dueDate: "2025-11-15",
    status: "pagado",
    paidDate: "2025-11-12",
    breakdown: [
      { label: "Limpieza", amount: 10500 },
      { label: "Seguridad", amount: 7800 },
      { label: "Mantenimiento ascensor", amount: 5400 },
      { label: "Agua y cloacas", amount: 4800 },
      { label: "Electricidad partes comunes", amount: 3900 },
      { label: "Administracion", amount: 7800 },
    ],
  },
  {
    id: "exp-006",
    period: "Octubre 2025",
    amount: 39000,
    dueDate: "2025-10-15",
    status: "pagado",
    paidDate: "2025-10-14",
    breakdown: [
      { label: "Limpieza", amount: 10200 },
      { label: "Seguridad", amount: 7500 },
      { label: "Mantenimiento ascensor", amount: 5200 },
      { label: "Agua y cloacas", amount: 4600 },
      { label: "Electricidad partes comunes", amount: 3800 },
      { label: "Administracion", amount: 7700 },
    ],
  },
]

export const mockClaims: Claim[] = [
  {
    id: "clm-001",
    category: "plomeria",
    title: "Perdida de agua en cocina",
    description:
      "Hay una perdida debajo de la pileta de la cocina. El goteo es constante y ya se formo humedad en el mueble.",
    status: "en-curso",
    createdAt: "2026-02-28",
    photoUrl: null,
  },
  {
    id: "clm-002",
    category: "ascensor",
    title: "Ascensor hace ruido",
    description:
      "El ascensor hace un ruido metalico fuerte al llegar al piso 4. Varios vecinos lo reportaron.",
    status: "pendiente",
    createdAt: "2026-03-01",
    photoUrl: null,
  },
  {
    id: "clm-003",
    category: "electricidad",
    title: "Luz del pasillo piso 4",
    description:
      "La luz del pasillo del piso 4 esta quemada desde hace una semana. Es peligroso por la oscuridad.",
    status: "resuelto",
    createdAt: "2026-02-15",
    photoUrl: null,
  },
  {
    id: "clm-004",
    category: "limpieza",
    title: "Falta limpieza en hall de entrada",
    description:
      "El hall de entrada no fue limpiado esta semana. Hay suciedad acumulada.",
    status: "resuelto",
    createdAt: "2026-02-10",
    photoUrl: null,
  },
  {
    id: "clm-005",
    category: "seguridad",
    title: "Portero electrico no funciona",
    description:
      "El portero electrico del departamento 4B no emite sonido cuando tocan el timbre desde la entrada.",
    status: "pendiente",
    createdAt: "2026-03-02",
    photoUrl: null,
  },
]

export const mockNotifications: AppNotification[] = [
  {
    id: "not-001",
    title: "Nuevo recibo de alquiler",
    message: "Se genero el recibo de alquiler de Marzo 2026 por $285.000.",
    date: "2026-03-01",
    read: false,
  },
  {
    id: "not-002",
    title: "Reclamo actualizado",
    message:
      "Tu reclamo sobre la perdida de agua en la cocina cambio de estado a 'En Curso'.",
    date: "2026-03-01",
    read: false,
  },
  {
    id: "not-003",
    title: "Expensas de Marzo disponibles",
    message: "Ya podes consultar el detalle de expensas de Marzo 2026.",
    date: "2026-03-01",
    read: false,
  },
  {
    id: "not-004",
    title: "Pago recibido",
    message: "Se registro el pago de expensas de Febrero 2026 por $43.800.",
    date: "2026-02-14",
    read: true,
  },
  {
    id: "not-005",
    title: "Recordatorio de pago",
    message:
      "Tu alquiler de Febrero 2026 se encuentra vencido. Por favor regulariza tu situacion.",
    date: "2026-02-11",
    read: true,
  },
  {
    id: "not-006",
    title: "Reclamo resuelto",
    message:
      "Tu reclamo sobre la luz del pasillo del piso 4 fue marcado como resuelto.",
    date: "2026-02-20",
    read: true,
  },
  {
    id: "not-007",
    title: "Mantenimiento programado",
    message:
      "Se realizara mantenimiento del ascensor el dia 5 de Marzo entre las 9 y 12 hs.",
    date: "2026-02-25",
    read: true,
  },
  {
    id: "not-008",
    title: "Nuevo reglamento de convivencia",
    message:
      "Se actualizo el reglamento de convivencia del edificio. Podes consultarlo en administracion.",
    date: "2026-02-18",
    read: true,
  },
]

export const mockFinancialSummary: FinancialSummary = {
  totalDebt: 330200,
  pendingRents: 285000,
  pendingExpenses: 45200,
  nextDueDate: "2026-03-10",
}
