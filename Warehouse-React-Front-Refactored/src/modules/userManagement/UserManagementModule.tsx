import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'

// Lazy load components to match Angular structure
const Users = React.lazy(() => import('./components/Users/Users'))
const Roles = React.lazy(() => import('./components/Roles/Roles'))
const StoreAssignment = React.lazy(() => import('./components/StoreAssignment/StoreAssignment'))
const StorekeeperStores = React.lazy(() => import('./components/StorekeeperStores/StorekeeperStores'))
const ChangePassword = React.lazy(() => import('./components/ChangePassword/ChangePassword'))

const UserManagementModule: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Users />} />
        <Route path="/:id/roles" element={<Roles />} />
        <Route path="/store-assignment" element={<StoreAssignment />} />
        <Route path="/store-assignment/:id/stores" element={<StorekeeperStores />} />
        <Route path="/change-password" element={<ChangePassword />} />
      </Routes>
    </Suspense>
  )
}

export default UserManagementModule