import api from '@/api/api'
import { useAuthStore } from './authStore'
import { toast } from 'react-toastify'

export const authService = {
  login: async (email: string, password: string) => {
    try {
      const response = await api.post('/cats_core/login', { auth: { email, password } })
      const { token, user } = response.data // Assuming response structure
      useAuthStore.getState().login(token, user)
      return response.data
    } catch (error: any) {
      const message = error.response?.data?.error || error.message || 'Login failed'
      toast.error(`Error: ${message}`)
      throw error
    }
  },

  logout: () => {
    useAuthStore.getState().logout()
  },

  getUsersByRole: async (role: string) => {
    try {
      const response = await api.get(`/cats_core/roles/${role}/users`)
      const { success, data, error } = response.data
      if (success) {
        useAuthStore.getState().setUsersByRole(data)
        return data
      } else {
        toast.error(`Error: ${error}`)
        throw new Error(error)
      }
    } catch (error: any) {
      const message = error.response?.data?.error || error.message || 'Failed to fetch users'
      toast.error(`Error: ${message}`)
      throw error
    }
  }
}