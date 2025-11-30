import { create } from 'zustand'
import type { Location } from '../../types/setup/location'

interface LocationState {
  locations: Location[]
  loading: boolean
  setLocations: (locations: Location[]) => void
  setLoading: (loading: boolean) => void
  getLocations: (locationType?: string, parentId?: number) => Promise<void>
  addLocation: (location: Location) => Promise<void>
  updateLocation: (id: number, location: Partial<Location>) => Promise<void>
  filterLocations: (criteria: any) => Promise<void>
  reset: () => void
}

export const useLocationStore = create<LocationState>((set, get) => ({
  locations: [],
  loading: false,

  setLocations: (locations: Location[]) => set({ locations }),

  setLoading: (loading: boolean) => set({ loading }),

  getLocations: async (locationType?: string, parentId?: number) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.get('/locations', { params: { location_type: locationType, parent_id: parentId } })
      // set({ locations: response.data })
    } catch (error) {
      console.error('Error getting locations:', error)
    } finally {
      set({ loading: false })
    }
  },

  addLocation: async (location: Location) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.post('/locations', location)
      // set(state => ({ locations: [...state.locations, response.data] }))
    } catch (error) {
      console.error('Error adding location:', error)
    } finally {
      set({ loading: false })
    }
  },

  updateLocation: async (id: number, location: Partial<Location>) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.put(`/locations/${id}`, location)
      // set(state => ({
      //   locations: state.locations.map(l => l.id === id ? { ...l, ...response.data } : l)
      // }))
    } catch (error) {
      console.error('Error updating location:', error)
    } finally {
      set({ loading: false })
    }
  },

  filterLocations: async (criteria: any) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.get('/locations/filter', { params: criteria })
      // set({ locations: response.data })
    } catch (error) {
      console.error('Error filtering locations:', error)
    } finally {
      set({ loading: false })
    }
  },

  reset: () => set({ locations: [], loading: false })
}))