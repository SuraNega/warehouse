import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import type { RouteConfig } from '../config/routes'
import ProtectedRoute from './ProtectedRoute'

interface RouteRendererProps {
  routes: RouteConfig[]
}

const RouteRenderer: React.FC<RouteRendererProps> = ({ routes }) => {
  const renderRoutes = (routeList: RouteConfig[], parentPath = ''): React.ReactNode[] => {
    return routeList.flatMap(route => {
      const fullPath = parentPath ? `${parentPath}/${route.path}`.replace(/\/+/g, '/') : route.path

      const routeElement = route.module ? (
        <Suspense fallback={<div>Loading...</div>}>
          <route.module />
        </Suspense>
      ) : route.component ? (
        <Suspense fallback={<div>Loading...</div>}>
          <route.component />
        </Suspense>
      ) : null

      const protectedElement = route.roles ? (
        <ProtectedRoute routeConfig={route}>
          {routeElement}
        </ProtectedRoute>
      ) : (
        routeElement
      )

      const routesArray: React.ReactNode[] = []

      if (routeElement) {
        routesArray.push(
          <Route
            key={route.key}
            path={fullPath}
            element={protectedElement}
          />
        )
      }

      if (route.children) {
        routesArray.push(...renderRoutes(route.children, fullPath))
      }

      return routesArray
    })
  }

  return <Routes>{renderRoutes(routes)}</Routes>
}

export default RouteRenderer