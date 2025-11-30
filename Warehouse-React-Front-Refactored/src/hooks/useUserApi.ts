import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/api'
import type { User } from '../types/auth/user'
import { toast } from 'react-toastify'

// Query keys
export const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (prefix: string) => [...userKeys.lists(), prefix] as const,
  details: () => [...userKeys.all, 'detail'] as const,
  detail: (id: number) => [...userKeys.details(), id] as const,
}

// API functions
const fetchUsers = async (applicationPrefix: string): Promise<User[]> => {
  const response = await api.get(`/cats_core/users?prefix=${applicationPrefix}`)
  return response.data.data || response.data
}

const createUser = async (user: User): Promise<User> => {
  const response = await api.post('/cats_core/users', { payload: user })
  return response.data.data || response.data
}

const updateUser = async ({ id, user }: { id: number; user: Partial<User> }): Promise<User> => {
  const response = await api.put(`/cats_core/users/${id}`, { payload: user })
  return response.data.data || response.data
}

const changePassword = async (payload: any): Promise<void> => {
  await api.patch('/cats_core/change_pass', { payload })
}

// React Query hooks
export const useUsers = (applicationPrefix: string) => {
  return useQuery({
    queryKey: userKeys.list(applicationPrefix),
    queryFn: () => fetchUsers(applicationPrefix),
    enabled: !!applicationPrefix,
  })
}

export const useCreateUser = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createUser,
    onSuccess: (_data) => {
      queryClient.invalidateQueries({ queryKey: userKeys.all })
      toast.success('User created successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to create user')
    },
  })
}

export const useUpdateUser = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateUser,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: userKeys.all })
      queryClient.setQueryData(userKeys.detail(data.id!), data)
      toast.success('User updated successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to update user')
    },
  })
}

export const useChangePassword = () => {
  return useMutation({
    mutationFn: changePassword,
    onSuccess: () => {
      toast.success('Password changed successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to change password')
    },
  })
}

// Custom hook for user API calls and utilities
export const useUserApi = () => {
  // Password confirmation validator
  const validatePasswordConfirmation = (password: string, confirmPassword: string) => {
    return password === confirmPassword ? null : { passwordMatch: true }
  }

  return {
    validatePasswordConfirmation
  }
}