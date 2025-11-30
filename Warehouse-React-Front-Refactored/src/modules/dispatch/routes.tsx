import { lazy } from 'react'
import { RouteObject } from 'react-router-dom'

const DispatchModule = lazy(() => import('./DispatchModule'))

export const dispatchRoutes: RouteObject[] = [
  {
    path: 'dispatch/*',
    element: <DispatchModule />,
  },
]

export default dispatchRoutes