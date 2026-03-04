"use client"

import { useState, useEffect, useCallback } from "react"
import type { RentReceipt } from "@/types"
import { getRents } from "@/services/rentService"

interface UseRentsReturn {
  rents: RentReceipt[]
  isLoading: boolean
  error: string | null
  refetch: () => void
}

export function useRents(): UseRentsReturn {
  const [rents, setRents] = useState<RentReceipt[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchRents = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const data = await getRents()
      setRents(data)
    } catch {
      setError("Error al cargar los alquileres")
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchRents()
  }, [fetchRents])

  return { rents, isLoading, error, refetch: fetchRents }
}
