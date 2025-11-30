import { create } from 'zustand'
import api from '../../services/api'
import type { Role } from '../../types/userManagement/role'

interface RoleState {
  roles: Role[]
  allRoles: Role[]
  loading: boolean
  setRoles: (roles: Role[]) => void
  setAllRoles: (roles: Role[]) => void
  setLoading: (loading: boolean) => void
  getAllRoles: (userId: any) => Promise<void>
  getRoles: (id: any) => Promise<void>
  assignRole: (role: Role) => Promise<void>
  revokeRole: (role: Role, userId: any) => Promise<void>
  reset: () => void
}

export const useRoleStore = create<RoleState>((set, get) => ({
  roles: [],
  allRoles: [],
  loading: false,

  setRoles: (roles: Role[]) => set({ roles }),

  setAllRoles: (roles: Role[]) => set({ allRoles: roles }),

  setLoading: (loading: boolean) => set({ loading }),

  getAllRoles: async (userId: any) => {
    set({ loading: true })
    try {
      const response = await api.get('/roles')
      set({ allRoles: response.data })
    } catch (error) {
      console.error('Error getting all roles:', error)
    } finally {
      set({ loading: false })
    }
  },

  getRoles: async (id: any) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.get(`/cats_core/users/${id}/roles`)
      // set({ roles: response.data })
    } catch (error) {
      console.error('Error getting roles:', error)
    } finally {
      set({ loading: false })
    }
  },

  assignRole: async (role: Role) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const { user_id, role_id, warehouse_id, hub_id } = role
      // const response = await api.post(`/cats_core/users/${user_id}/assign_role`, { role_id, warehouse_id, hub_id })
      // set(state => ({
      //   roles: [...state.roles, response.data],
      //   allRoles: state.allRoles.filter(r => r.id !== role_id)
      // }))
    } catch (error) {
      console.error('Error assigning role:', error)
    } finally {
      set({ loading: false })
    }
  },

  revokeRole: async (role: Role, userId: any) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // await api.post(`/cats_core/users/${userId}/revoke_role`, { role_id: role.id })
      // set(state => ({
      //   roles: state.roles.filter(r => r.id !== role.id),
      //   allRoles: [...state.allRoles, role]
      // }))
    } catch (error) {
      console.error('Error revoking role:', error)
    } finally {
      set({ loading: false })
    }
  },

  reset: () => set({ roles: [], allRoles: [], loading: false })
}))