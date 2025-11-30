import { lazy } from 'react'
import { RouteObject } from 'react-router-dom'

const SpaceAvailabilityModule = lazy(() => import('./SpaceAvailabilityModule'))

export const spaceAvailabilityRoutes: RouteObject[] = [
  {
    path: 'space-availability/*',
    element: <SpaceAvailabilityModule />,
  },
]

export default spaceAvailabilityRoutes