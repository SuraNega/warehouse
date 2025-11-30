import { Routes, Route, Navigate } from 'react-router-dom'
import { FreeSpaceReport } from './components/FreeSpaceReport/FreeSpaceReport'

const SpaceDashboard = () => <div>Space Availability Dashboard Component</div>
const WarehouseSpace = () => <div>Warehouse Space Component</div>
const LocationSpace = () => <div>Location Space Component</div>

const SpaceAvailabilityModule = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="dashboard" replace />} />
      <Route path="dashboard" element={<SpaceDashboard />} />
      <Route path="warehouse" element={<WarehouseSpace />} />
      <Route path="location" element={<LocationSpace />} />
      <Route path="freespace-report" element={<FreeSpaceReport />} />
    </Routes>
  )
}

export default SpaceAvailabilityModule