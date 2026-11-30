import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { verifyToken } from '../api/services'

const AuthContext = createContext(null)

// the token is a JWT, the user info (id, name, role) is inside its payload
function decodeToken(token) {
  try {
    let payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    payload += '='.repeat((4 - (payload.length % 4)) % 4)
    const bytes = Uint8Array.from(atob(payload), (c) => c.charCodeAt(0))
    return JSON.parse(new TextDecoder().decode(bytes))
  } catch {
    return null
  }
}

function getStoredToken() {
  const saved = localStorage.getItem('token')
  if (!saved) return null
  const decoded = decodeToken(saved)
  const expired = decoded?.exp && decoded.exp * 1000 < Date.now()
  if (!decoded || expired) {
    localStorage.removeItem('token')
    return null
  }
  return saved
}

export function AuthProvider({ children }) {
  const queryClient = useQueryClient()
  const [token, setToken] = useState(getStoredToken)

  const user = useMemo(() => (token ? decodeToken(token) : null), [token])

  const saveToken = (newToken) => {
    localStorage.setItem('token', newToken)
    setToken(newToken)
  }

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    queryClient.clear()
  }

  // make sure the saved token is still valid when the app opens
  useEffect(() => {
    if (!token) return
    verifyToken().catch((error) => {
      if (error.response?.status === 401) logout()
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const value = { token, user, userId: user?.id, saveToken, logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext)
}
