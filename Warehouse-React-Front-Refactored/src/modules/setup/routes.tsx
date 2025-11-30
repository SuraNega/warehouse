import { lazy } from 'react'
import { RouteObject } from 'react-router-dom'

const SetupModule = lazy(() => import('./SetupModule'))

export const setupRoutes: RouteObject[] = [
  {
    path: 'setup/*',
    element: <SetupModule />,
  },
]

export default setupRoutes