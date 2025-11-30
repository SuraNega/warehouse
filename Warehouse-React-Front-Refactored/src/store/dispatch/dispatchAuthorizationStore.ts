import { create } from 'zustand'
import type { DispatchAuthorization } from '../../types/dispatch/dispatchAuthorization'

interface DispatchAuthorizationState {
  authorizations: DispatchAuthorization[]
  loading: boolean
  error: string | null
  setAuthorizations: (authorizations: DispatchAuthorization[]) => void
  addAuthorization: (authorization: DispatchAuthorization) => void
  updateAuthorization: (id: number, authorization: Partial<DispatchAuthorization>) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  reset: () => void
}

export const useDispatchAuthorizationStore = create<DispatchAuthorizationState>((set, get) => ({
  authorizations: [],
  loading: false,
  error: null,

  setAuthorizations: (authorizations: DispatchAuthorization[]) => set({ authorizations }),

  addAuthorization: (authorization: DispatchAuthorization) =>
    set(state => ({ authorizations: [...state.authorizations, authorization] })),

  updateAuthorization: (id: number, authorization: Partial<DispatchAuthorization>) =>
    set(state => ({
      authorizations: state.authorizations.map(auth =>
        auth.id === id ? { ...auth, ...authorization } : auth
      )
    })),

  setLoading: (loading: boolean) => set({ loading }),

  setError: (error: string | null) => set({ error }),

  reset: () => set({
    authorizations: [],
    loading: false,
    error: null
  })
}))