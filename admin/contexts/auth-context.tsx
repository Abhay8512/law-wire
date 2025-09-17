'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { AuthService } from '@/lib/auth'
import { User } from '@/lib/types'

interface AuthContextType {
  user: User | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
  hasPermission: (requiredRole: User['role']) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = AuthService.onAuthStateChanged((user) => {
      setUser(user)
      setLoading(false)
    })

    return unsubscribe
  }, [])

  const signIn = async (email: string, password: string) => {
    try {
      const user = await AuthService.signIn(email, password)
      setUser(user)
    } catch (error) {
      throw error
    }
  }

  const signOut = async () => {
    try {
      await AuthService.signOut()
      setUser(null)
    } catch (error) {
      throw error
    }
  }

  const hasPermission = (requiredRole: User['role']) => {
    return AuthService.hasPermission(user, requiredRole)
  }

  const value = {
    user,
    loading,
    signIn,
    signOut,
    hasPermission,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
