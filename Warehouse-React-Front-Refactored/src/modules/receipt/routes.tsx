import { lazy } from 'react'
import { RouteObject } from 'react-router-dom'

// Lazy load receipt components
const ReceiptModule = lazy(() => import('./ReceiptModule'))

export const receiptRoutes: RouteObject[] = [
  {
    path: 'receipt/*',
    element: <ReceiptModule />,
  },
]

export default receiptRoutes