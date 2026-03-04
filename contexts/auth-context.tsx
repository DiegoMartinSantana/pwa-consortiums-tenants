"use client"

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
} from "react"
import type { User } from "@/types"
import * as authService from "@/services/authService"

interface AuthContextValue {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  isHydrated: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

function getStoredUser(): User | null {
  if (typeof window === "undefined") return null
  try {
    const stored = sessionStorage.getItem("consorcio_user")
    return stored ? (JSON.parse(stored) as User) : null
  } catch {
    return null
  }
}

function storeUser(user: User | null): void {
  if (typeof window === "undefined") return
  try {
    if (user) {
      sessionStorage.setItem("consorcio_user", JSON.stringify(user))
    } else {
      sessionStorage.removeItem("consorcio_user")
    }
  } catch {
    // ignore storage errors
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const initialized = useRef(false)

  // Hydrate user from sessionStorage on mount (client only)
  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true
      const storedUser = getStoredUser()
      if (storedUser) {
        setUser(storedUser)
      }
      setIsHydrated(true)
    }
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const loggedUser = await authService.login(email, password)
      setUser(loggedUser)
      storeUser(loggedUser)
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Error al iniciar sesion"
      setError(message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    storeUser(null)
  }, [])

  return (
    <AuthContext
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        isHydrated,
        error,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext>
  )
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
