import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'

// Lazy load components to match Angular structure
const StackingDetail = React.lazy(() => import('./components/StackingDetail/StackingDetail'))
const StackTransaction = React.lazy(() => import('./components/StackTransaction/StackTransaction'))
const InventoryAdjustment = React.lazy(() => import('./components/InventoryAdjustment/InventoryAdjustment'))

const StorageModule: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<StackingDetail />} />
        <Route path="/stack-transaction" element={<StackTransaction />} />
        <Route path="/inventory-adjustment" element={<InventoryAdjustment />} />
      </Routes>
    </Suspense>
  )
}

export default StorageModule