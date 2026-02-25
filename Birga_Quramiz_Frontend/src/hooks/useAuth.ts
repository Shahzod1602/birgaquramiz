'use client'

import { useEffect } from 'react'
import { useAuthStore } from '@/store/authStore'
import { getProfile } from '@/lib/api/auth'

export function useAuth() {
  const { user, token, isAuthenticated, setUser, logout, initFromStorage } =
    useAuthStore()

  useEffect(() => {
    initFromStorage()
  }, [initFromStorage])

  useEffect(() => {
    if (token && !user) {
      getProfile()
        .then(setUser)
        .catch(() => logout())
    }
  }, [token, user, setUser, logout])

  return { user, token, isAuthenticated }
}
