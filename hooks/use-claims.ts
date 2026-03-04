"use client"

import { useState, useEffect, useCallback } from "react"
import type { Claim, CreateClaimPayload } from "@/types"
import * as claimService from "@/services/claimService"

interface UseClaimsReturn {
  claims: Claim[]
  isLoading: boolean
  error: string | null
  isSubmitting: boolean
  submitClaim: (payload: CreateClaimPayload) => Promise<Claim>
  refetch: () => void
}

export function useClaims(): UseClaimsReturn {
  const [claims, setClaims] = useState<Claim[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const fetchClaims = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const data = await claimService.getClaims()
      setClaims(data)
    } catch {
      setError("Error al cargar los reclamos")
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchClaims()
  }, [fetchClaims])

  const submitClaim = useCallback(
    async (payload: CreateClaimPayload): Promise<Claim> => {
      setIsSubmitting(true)
      try {
        const newClaim = await claimService.createClaim(payload)
        setClaims((prev) => [newClaim, ...prev])
        return newClaim
      } finally {
        setIsSubmitting(false)
      }
    },
    []
  )

  return { claims, isLoading, error, isSubmitting, submitClaim, refetch: fetchClaims }
}
