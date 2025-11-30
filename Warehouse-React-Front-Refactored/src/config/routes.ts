import { lazy } from 'react'
import { ROLES } from '../store/auth/authStore'

// Lazy load modules
const AuthModule = lazy(() => import('../modules/auth/AuthModule'))
const MainModule = lazy(() => import('../modules/main/MainModule'))

export interface RouteConfig {
  path: string
  component?: any
  module?: any
  children?: RouteConfig[]
  roles?: number[]
  stores?: 'all' | 'assigned'
  enabled?: boolean
  title: string
  icon?: string
  key: string
}

export const routeConfig: RouteConfig[] = [
  {
    path: '/auth',
    module: AuthModule,
    title: 'Authentication',
    key: 'auth',
    children: [
      {
        path: '',
        component: lazy(() => import('../modules/auth/components/container/Login/Login')),
        title: 'Login',
        key: 'login'
      }
    ]
  },
  {
    path: '/main',
    module: MainModule,
    roles: [ROLES.ADMIN, ROLES.MANAGER, ROLES.STORE_KEEPER, ROLES.OPERATOR],
    stores: 'all',
    enabled: true,
    title: 'Hub Authorization',
    key: 'main'
  },
  {
    path: '/403',
    component: lazy(() => import('../components/Unauthorized')),
    title: 'Unauthorized',
    key: 'unauthorized'
  }
]

// Helper function to get menu items from route config
export const getMenuItems = (routeConfig: RouteConfig[]): RouteConfig[] => {
  return routeConfig
    .filter(route => route.path === '/main')
    .flatMap(route => route.children || [])
    .filter(child => child.roles && child.enabled !== false)
}

// Helper function to check if user has access to a route
export const hasRouteAccess = (route: RouteConfig, userRole?: number, userStoreId?: number, userStores?: number[]): boolean => {
  if (!route.roles) return true // Public route

  // Check role access
  if (!route.roles.includes(userRole!)) return false

  // Check store access
  if (route.stores === 'assigned' && userRole === ROLES.STORE_KEEPER) {
    // For store keepers, check if they have access to specific stores
    return userStores ? userStores.includes(userStoreId!) : false
  }

  return true
}