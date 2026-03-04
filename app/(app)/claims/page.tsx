"use client"

import Link from "next/link"
import { MobileHeader } from "@/components/mobile-header"
import { ClaimCard } from "@/components/claim-card"
import { LoadingList } from "@/components/loading-screen"
import { useClaims } from "@/hooks/use-claims"
import { Plus } from "lucide-react"

export default function ClaimsPage() {
  const { claims, isLoading } = useClaims()

  return (
    <div className="relative flex flex-col">
      <MobileHeader title="Reclamos" />

      {isLoading ? (
        <LoadingList />
      ) : (
        <div className="flex flex-col gap-3 p-4">
          {claims.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-12">
              <p className="text-sm text-muted-foreground">
                No tenes reclamos registrados
              </p>
            </div>
          ) : (
            claims.map((claim) => (
              <ClaimCard key={claim.id} claim={claim} />
            ))
          )}
        </div>
      )}

      {/* FAB - New Claim */}
      <Link
        href="/claims/new"
        className="fixed bottom-24 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary shadow-lg transition-transform hover:scale-105 active:scale-95 max-w-md:right-4 md:right-[calc(50%-12rem)]"
        aria-label="Nuevo reclamo"
      >
        <Plus className="h-6 w-6 text-primary-foreground" />
      </Link>
    </div>
  )
}
