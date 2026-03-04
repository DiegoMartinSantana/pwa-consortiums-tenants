import type { User, Contract, FinancialSummary } from "@/types"
import { mockUser, mockContract, mockFinancialSummary } from "@/data/mocks"

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getUser(): Promise<User> {
  await delay(300)
  return mockUser
}

export async function getContract(): Promise<Contract> {
  await delay(300)
  return mockContract
}

export async function getFinancialSummary(): Promise<FinancialSummary> {
  await delay(400)
  return mockFinancialSummary
}
