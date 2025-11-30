import { lazy } from 'react'
import { RouteObject } from 'react-router-dom'

const ReportModule = lazy(() => import('./ReportModule'))

export const reportRoutes: RouteObject[] = [
  {
    path: 'reports/*',
    element: <ReportModule />,
  },
]

export default reportRoutes