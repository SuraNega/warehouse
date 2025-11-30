import { Routes, Route, Navigate } from 'react-router-dom'

const SetupDashboard = () => <div>Setup Dashboard Component</div>
const WarehouseSetup = () => <div>Warehouse Setup Component</div>
const UserSetup = () => <div>User Setup Component</div>

const SetupModule = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="dashboard" replace />} />
      <Route path="dashboard" element={<SetupDashboard />} />
      <Route path="warehouse" element={<WarehouseSetup />} />
      <Route path="users" element={<UserSetup />} />
    </Routes>
  )
}

export default SetupModule