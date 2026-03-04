import type { Claim, CreateClaimPayload } from "@/types"
import { mockClaims } from "@/data/mocks"

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

let claims = [...mockClaims]

export async function getClaims(): Promise<Claim[]> {
  await delay(400)
  return [...claims].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
}

export async function createClaim(payload: CreateClaimPayload): Promise<Claim> {
  await delay(600)
  const newClaim: Claim = {
    id: `clm-${String(claims.length + 1).padStart(3, "0")}`,
    category: payload.category,
    title: payload.title,
    description: payload.description,
    status: "pendiente",
    createdAt: new Date().toISOString().split("T")[0],
    photoUrl: null,
  }
  claims = [newClaim, ...claims]
  return newClaim
}
