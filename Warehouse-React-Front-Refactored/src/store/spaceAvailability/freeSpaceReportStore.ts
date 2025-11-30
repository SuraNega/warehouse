import { create } from 'zustand'
import type { FreeSpaceTreeNode, FreeSpaceData } from '../../types/spaceAvailability/freeSpace'

interface FreeSpaceReportState {
  freeSpaces: FreeSpaceTreeNode[]
  selectedHub: any
  selectedWarehouse: any
  selectedStore: any
  loading: boolean
  setFreeSpaces: (freeSpaces: FreeSpaceTreeNode[]) => void
  setSelectedHub: (hub: any) => void
  setSelectedWarehouse: (warehouse: any) => void
  setSelectedStore: (store: any) => void
  setLoading: (loading: boolean) => void
  getHubFreeSpace: (hubId: number) => Promise<void>
  getWarehouseFreeSpace: (warehouseId: number) => Promise<void>
  getStoreFreeSpace: (storeId: number) => Promise<void>
  convertToTree: (data: FreeSpaceData) => void
  reset: () => void
}

export const useFreeSpaceReportStore = create<FreeSpaceReportState>((set, get) => ({
  freeSpaces: [],
  selectedHub: null,
  selectedWarehouse: null,
  selectedStore: null,
  loading: false,

  setFreeSpaces: (freeSpaces: FreeSpaceTreeNode[]) => set({ freeSpaces }),

  setSelectedHub: (hub: any) => set({ selectedHub: hub }),

  setSelectedWarehouse: (warehouse: any) => set({ selectedWarehouse: warehouse }),

  setSelectedStore: (store: any) => set({ selectedStore: store }),

  setLoading: (loading: boolean) => set({ loading }),

  getHubFreeSpace: async (hubId: number) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.get(`/hubs/${hubId}/space`)
      // get().convertToTree(response.data)
    } catch (error) {
      console.error('Error getting hub free space:', error)
    } finally {
      set({ loading: false })
    }
  },

  getWarehouseFreeSpace: async (warehouseId: number) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.get(`/warehouses/${warehouseId}/space`)
      // get().convertToTree(response.data)
    } catch (error) {
      console.error('Error getting warehouse free space:', error)
    } finally {
      set({ loading: false })
    }
  },

  getStoreFreeSpace: async (storeId: number) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.get(`/stores/${storeId}/space`)
      // get().convertToTree(response.data)
    } catch (error) {
      console.error('Error getting store free space:', error)
    } finally {
      set({ loading: false })
    }
  },

  convertToTree: (data: FreeSpaceData) => {
    const tree: FreeSpaceTreeNode[] = []
    const parent: FreeSpaceTreeNode = {
      key: data.code,
      data: {
        code: data.code,
        name: data.name,
        freespace: data.total_space
      },
      expanded: true
    }
    tree.push(parent)
    constructSubtree(data, parent)
    set({ freeSpaces: tree })

    function constructSubtree(node: any, parentNode: FreeSpaceTreeNode) {
      if ('details' in node && node.details) {
        node.details.forEach((child: any, index: number) => {
          const newNode: FreeSpaceTreeNode = {
            key: `${parentNode.key}-${index}`,
            data: {
              code: child.code,
              name: child.name,
              freespace: child.total_space || child.freespace
            },
            expanded: false
          }

          if (parentNode.children) {
            parentNode.children.push(newNode)
          } else {
            parentNode.children = [newNode]
          }

          constructSubtree(child, newNode)
        })
      }
    }
  },

  reset: () => set({
    freeSpaces: [],
    selectedHub: null,
    selectedWarehouse: null,
    selectedStore: null,
    loading: false
  })
}))