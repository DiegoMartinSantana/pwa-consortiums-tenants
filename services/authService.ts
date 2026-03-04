import type { User } from "@/types"
import { mockUser } from "@/data/mocks"

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function login(
  email: string,
  password: string
): Promise<User> {
  await delay(800)

  if (email === "carlos@email.com" && password === "123456") {
    return mockUser
  }

  throw new Error("Credenciales incorrectas. Intenta con carlos@email.com / 123456")
}

export async function logout(): Promise<void> {
  await delay(300)
}
