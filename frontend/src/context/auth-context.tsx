'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { User } from '@/types/user'
import type { LoginDto, RegisterDto } from '@/types/auth'
import { clearTokens, getAccessToken } from '@/lib/auth/token-storage'
import * as authApi from '@/lib/api/auth.api'

interface AuthContextType {
  user: User | null
  loading: boolean
  isAuthenticated: boolean
  login: (payload: LoginDto) => Promise<void>
  register: (payload: RegisterDto) => Promise<void>
  logout: () => Promise<void>
  refreshMe: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const refreshMe = useCallback(async () => {
  const token = getAccessToken()

  if (!token) {
    setUser(null)
    setLoading(false)
    return
  }

  try {
    const me = await authApi.getMe()
    setUser(me)
  } catch {
    clearTokens()
    setUser(null)
  } finally {
    setLoading(false)
  }
}, [])

  useEffect(() => {
    refreshMe()
  }, [refreshMe])

  const handleLogin = useCallback(async (payload: LoginDto) => {
  setLoading(true)

  try {
    await authApi.login(payload)
    const me = await authApi.getMe()
    setUser(me)
  } catch (error) {
    clearTokens()
    setUser(null)
    throw error
  } finally {
    setLoading(false)
  }
}, [])

  const handleRegister = useCallback(async (payload: RegisterDto) => {
    await authApi.register(payload)
  }, [])

  const handleLogout = useCallback(async () => {
    clearTokens()
    setUser(null)

    if (typeof window !== 'undefined') {
      window.location.href = '/login'
    }
  }, [])

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: !!user,
      login: handleLogin,
      register: handleRegister,
      logout: handleLogout,
      refreshMe,
    }),
    [user, loading, handleLogin, handleRegister, handleLogout, refreshMe],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}