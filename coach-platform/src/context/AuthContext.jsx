import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { authService } from '@/services/authService'
import { tokenStorage } from '@/services/tokenStorage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(authService.hasSession())

  const loadMe = useCallback(async () => {
    try {
      const me = await authService.me()
      setUser(me)
      return me
    } catch (error) {
      if (error.status === 401 || error.status === 403) tokenStorage.clear()
      setUser(null)
      return null
    }
  }, [])

  useEffect(() => {
    if (!authService.hasSession()) return
    loadMe().finally(() => setLoading(false))
  }, [loadMe])

  const withProfile = useCallback(
    async (authenticate) => {
      const result = await authenticate()
      return (await loadMe()) || { role: result.role }
    },
    [loadMe],
  )

  const value = useMemo(
    () => ({
      user,
      loading,
      refresh: loadMe,
      login: (email, password) => withProfile(() => authService.login(email, password)),
      registerCoach: (data) => withProfile(() => authService.registerCoach(data)),
      registerClient: (data) => withProfile(() => authService.registerClient(data)),
      registerMedical: (data) => withProfile(() => authService.registerMedical(data)),
      logout: () => {
        authService.signOut()
        setUser(null)
      },
    }),
    [user, loading, withProfile],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>.')
  return context
}
