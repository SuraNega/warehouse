import { Routes, Route } from 'react-router-dom'
import { StackingDetail } from './components/StackingDetail/StackingDetail'
import { StackTransaction } from './components/StackTransaction/StackTransaction'
import { InventoryAdjustment } from './components/InventoryAdjustment/InventoryAdjustment'

export const StorageRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<StackingDetail />} />
      <Route path="stack-transaction" element={<StackTransaction />} />
      <Route path="inventory-adjustment" element={<InventoryAdjustment />} />
    </Routes>
  )
}