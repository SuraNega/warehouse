import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/auth/authStore'
import { hasRouteAccess } from '../config/routes'
import type { RouteConfig } from '../config/routes'

interface ProtectedRouteProps {
  children: React.ReactNode
  routeConfig?: RouteConfig
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, routeConfig }) => {
  const location = useLocation()
  const { user, isLoggedIn } = useAuthStore()

  // Check if user is logged in
  if (!isLoggedIn()) {
    return <Navigate to="/auth" state={{ from: location }} replace />
  }

  // If no route config provided, allow access (for public routes)
  if (!routeConfig) {
    return <>{children}</>
  }

  // Check role and store access
  const hasAccess = hasRouteAccess(
    routeConfig,
    user?.role_id,
    user?.store_id,
    user?.stores // Assuming user has stores array for assigned stores
  )

  if (!hasAccess) {
    return <Navigate to="/403" replace />
  }

  return <>{children}</>
}

export default ProtectedRoute