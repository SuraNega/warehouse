import { create } from 'zustand'

interface Notification {
  id: string
  // add other fields as needed
}

interface NotificationState {
  notifications: Notification[]
  unreadNotifications: Notification[]
  loading: boolean
  setNotifications: (notifications: Notification[]) => void
  setUnreadNotifications: (unread: Notification[]) => void
  setLoading: (loading: boolean) => void
  fetchNotifications: () => Promise<void>
  fetchUnreadNotifications: () => Promise<void>
  markAsRead: (id: string) => Promise<void>
  markAsUnread: (id: string) => Promise<void>
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],
  unreadNotifications: [],
  loading: false,

  setNotifications: (notifications: Notification[]) => set({ notifications }),

  setUnreadNotifications: (unread: Notification[]) => set({ unreadNotifications: unread }),

  setLoading: (loading: boolean) => set({ loading }),

  fetchNotifications: async () => {
    set({ loading: true })
    try {
      // TODO: implement API call
    } catch (error) {
      console.error('Error fetching notifications:', error)
    } finally {
      set({ loading: false })
    }
  },

  fetchUnreadNotifications: async () => {
    set({ loading: true })
    try {
      // TODO: implement API call
    } catch (error) {
      console.error('Error fetching unread notifications:', error)
    } finally {
      set({ loading: false })
    }
  },

  markAsRead: async (id: string) => {
    try {
      // TODO: implement API call
      // Update unread list
      const unread = get().unreadNotifications.filter(n => n.id !== id)
      set({ unreadNotifications: unread })
    } catch (error) {
      console.error('Error marking as read:', error)
    }
  },

  markAsUnread: async (id: string) => {
    try {
      // TODO: implement API call
    } catch (error) {
      console.error('Error marking as unread:', error)
    }
  }
}))