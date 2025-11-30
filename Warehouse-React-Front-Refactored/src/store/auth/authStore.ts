import { create } from 'zustand'
import type { User } from '../../types/auth/user'

// Define roles
export const ROLES = {
  ADMIN: 1,
  MANAGER: 2,
  STORE_KEEPER: 3,
  OPERATOR: 4
} as const

export const ROLE_NAMES = {
  [ROLES.ADMIN]: 'Admin',
  [ROLES.MANAGER]: 'Manager',
  [ROLES.STORE_KEEPER]: 'Store Keeper',
  [ROLES.OPERATOR]: 'Operator'
} as const

// Mock users for different roles
const mockUsers: User[] = [
  {
    id: 1,
    first_name: 'Admin',
    last_name: 'User',
    email: 'admin@cats.com',
    role_id: ROLES.ADMIN,
    store_id: 1,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 2,
    first_name: 'Manager',
    last_name: 'User',
    email: 'manager@cats.com',
    role_id: ROLES.MANAGER,
    store_id: 1,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 3,
    first_name: 'Store',
    last_name: 'Keeper',
    email: 'storekeeper@cats.com',
    role_id: ROLES.STORE_KEEPER,
    store_id: 1,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 4,
    first_name: 'Operator',
    last_name: 'User',
    email: 'operator@cats.com',
    role_id: ROLES.OPERATOR,
    store_id: 1,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
]

interface AuthState {
  token: string | null
  user: User | null
  usersByRole?: any
  isMockMode: boolean
  isLoggedIn: () => boolean
  login: (token: string, user: User) => void
  logout: () => void
  loginByEmail: (email: string) => User | null
  setUsersByRole: (users: any) => void
  setMockMode: (mock: boolean) => void
}

const SESSION_KEY = 'cats_session'

const getInitialState = (): { token: string | null; user: User | null } => {
  try {
    const stored = localStorage.getItem(SESSION_KEY)
    if (stored) {
      const sessionData = JSON.parse(stored)
      return { token: sessionData.token, user: sessionData.user }
    }
  } catch (error) {
    console.error('Error loading session:', error)
  }
  return { token: null, user: null }
}

export const useAuthStore = create<AuthState>((set, get) => ({
  ...getInitialState(),
  usersByRole: undefined,
  isMockMode: true, // Enable mock mode by default for development

  isLoggedIn: () => get().isMockMode || !!get().token,

  login: (token: string, user: User) => {
    set({ token, user })
    localStorage.setItem(SESSION_KEY, JSON.stringify({ token, user }))
  },

  logout: () => {
    set({ token: null, user: null })
    localStorage.removeItem(SESSION_KEY)
  },

  loginByEmail: (email: string): User | null => {
    const user = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase())
    if (user) {
      const token = `mock-token-${user.id}-${Date.now()}`
      get().login(token, user)
      return user
    }
    return null
  },

  setUsersByRole: (users: any) => {
    set({ usersByRole: users })
  },

  setMockMode: (mock: boolean) => {
    set({ isMockMode: mock })
  }
}))