import { create } from 'zustand'
import type { User } from '../../types/auth/user'

interface UserState {
  users: User[]
  loading: boolean
  setUsers: (users: User[]) => void
  setLoading: (loading: boolean) => void
  getUsers: (applicationModule: string) => Promise<void>
  addUser: (user: User) => Promise<void>
  updateUser: (id: number, user: Partial<User>) => Promise<void>
  changePassword: (payload: any) => Promise<void>
  reset: () => void
}

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  loading: false,

  setUsers: (users: User[]) => set({ users }),

  setLoading: (loading: boolean) => set({ loading }),

  getUsers: async (applicationModule: string) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.get(`/cats_core/users?prefix=${applicationModule}`)
      // set({ users: response.data })
    } catch (error) {
      console.error('Error getting users:', error)
    } finally {
      set({ loading: false })
    }
  },

  addUser: async (user: User) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.post('/cats_core/users', { payload: user })
      // set(state => ({ users: [...state.users, response.data] }))
    } catch (error) {
      console.error('Error adding user:', error)
    } finally {
      set({ loading: false })
    }
  },

  updateUser: async (id: number, user: Partial<User>) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.put(`/cats_core/users/${id}`, { payload: user })
      // set(state => ({
      //   users: state.users.map(u => u.id === id ? { ...u, ...response.data } : u)
      // }))
    } catch (error) {
      console.error('Error updating user:', error)
    } finally {
      set({ loading: false })
    }
  },

  changePassword: async (payload: any) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // await api.patch('/cats_core/change_pass', { payload })
    } catch (error) {
      console.error('Error changing password:', error)
    } finally {
      set({ loading: false })
    }
  },

  reset: () => set({ users: [], loading: false })
}))