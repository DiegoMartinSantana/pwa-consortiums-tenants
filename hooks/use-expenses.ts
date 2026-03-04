"use client"

import { useState, useEffect, useCallback } from "react"
import type { ExpenseReceipt } from "@/types"
import { getExpenses } from "@/services/expenseService"

interface UseExpensesReturn {
  expenses: ExpenseReceipt[]
  isLoading: boolean
  error: string | null
  refetch: () => void
}

export function useExpenses(): UseExpensesReturn {
  const [expenses, setExpenses] = useState<ExpenseReceipt[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchExpenses = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const data = await getExpenses()
      setExpenses(data)
    } catch {
      setError("Error al cargar las expensas")
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchExpenses()
  }, [fetchExpenses])

  return { expenses, isLoading, error, refetch: fetchExpenses }
}
