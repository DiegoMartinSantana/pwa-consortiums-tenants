import type { ExpenseReceipt } from "@/types"
import { mockExpenseReceipts } from "@/data/mocks"

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getExpenses(): Promise<ExpenseReceipt[]> {
  await delay(400)
  return mockExpenseReceipts
}

export async function getExpenseById(
  id: string
): Promise<ExpenseReceipt | null> {
  await delay(300)
  return mockExpenseReceipts.find((e) => e.id === id) ?? null
}
