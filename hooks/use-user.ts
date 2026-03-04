"use client"

import { useState, useEffect, useCallback } from "react"
import type { Contract, FinancialSummary } from "@/types"
import * as userService from "@/services/userService"

interface UseUserReturn {
  contract: Contract | null
  financialSummary: FinancialSummary | null
  isLoading: boolean
  error: string | null
  refetch: () => void
}

export function useUserData(): UseUserReturn {
  const [contract, setContract] = useState<Contract | null>(null)
  const [financialSummary, setFinancialSummary] =
    useState<FinancialSummary | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchAll = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const [contractData, summaryData] = await Promise.all([
        userService.getContract(),
        userService.getFinancialSummary(),
      ])
      setContract(contractData)
      setFinancialSummary(summaryData)
    } catch {
      setError("Error al cargar los datos del usuario")
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  return { contract, financialSummary, isLoading, error, refetch: fetchAll }
}
