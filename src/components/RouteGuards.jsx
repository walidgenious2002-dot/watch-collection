import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'

function Loader() {
  return <p className="py-20 text-center text-slate-500">Loading...</p>
}

// Login + verified email dorkar
export function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <Loader />
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (!user.emailVerified) return <Navigate to="/verify-email" replace />
  return <Outlet />
}

// Login/Register: login kora thakle ar dekhabe na
export function PublicRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <Loader />
  if (user && !user.emailVerified) return <Navigate to="/verify-email" replace />
  if (user) return <Navigate to={location.state?.from ?? '/watches'} replace />
  return <Outlet />
}

// Verify email page: login thakte hobe, kintu verified hole ar dorkar nei
export function VerifyRoute() {
  const { user, loading } = useAuth()

  if (loading) return <Loader />
  if (!user) return <Navigate to="/login" replace />
  if (user.emailVerified) return <Navigate to="/watches" replace />
  return <Outlet />
}
