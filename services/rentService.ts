import type { RentReceipt } from "@/types"
import { mockRentReceipts } from "@/data/mocks"

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getRents(): Promise<RentReceipt[]> {
  await delay(400)
  return mockRentReceipts
}

export async function getRentById(id: string): Promise<RentReceipt | null> {
  await delay(300)
  return mockRentReceipts.find((r) => r.id === id) ?? null
}
