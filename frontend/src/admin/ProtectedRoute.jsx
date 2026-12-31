import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Loading from '../components/Loading'

export default function ProtectedRoute() {
  const { admin, loading } = useAuth()
  if (loading) return <Loading label="Checking admin session..." />
  if (!admin) return <Navigate to="/admin/login" replace />
  return <Outlet />
}
