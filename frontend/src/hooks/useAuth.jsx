import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { adminApi } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    adminApi
      .me()
      .then((res) => setAdmin(res.data.data))
      .catch(() => setAdmin(null))
      .finally(() => setLoading(false))
  }, [])

  const value = useMemo(
    () => ({
      admin,
      loading,
      async login(payload) {
        const res = await adminApi.login(payload)
        setAdmin(res.data.data)
        return res.data
      },
      async logout() {
        await adminApi.logout()
        setAdmin(null)
      },
    }),
    [admin, loading]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
