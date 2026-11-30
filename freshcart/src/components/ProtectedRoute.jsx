import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// pages that need a logged in user (cart, wishlist, orders ...)
export function ProtectedRoute({ children }) {
  const { token } = useAuth()
  const location = useLocation()

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }
  return children
}

// pages for guests only (login, register ...)
export function GuestRoute({ children }) {
  const { token } = useAuth()

  if (token) {
    return <Navigate to="/" replace />
  }
  return children
}
