import { Routes, Route } from 'react-router-dom'
import { Users } from './components/Users/Users'
import { Roles } from './components/Roles/Roles'
import { StoreAssignment } from './components/StoreAssignment/StoreAssignment'
import { StorekeeperStores } from './components/StorekeeperStores/StorekeeperStores'
import { ChangePassword } from './components/ChangePassword/ChangePassword'

export const UserManagementRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Users />} />
      <Route path=":id/roles" element={<Roles />} />
      <Route path="store-assignment" element={<StoreAssignment />} />
      <Route path="store-assignment/:id/stores" element={<StorekeeperStores />} />
      <Route path="change-password" element={<ChangePassword />} />
    </Routes>
  )
}