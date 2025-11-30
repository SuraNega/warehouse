import { useEffect, useState, useMemo, useCallback, memo } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../../../store/auth/authStore'
import { useMenuStore } from '../../../../store/main/menuStore'
import { useNotificationStore } from '../../../../store/main/notificationStore'
import { Header } from '../Header/Header'
import { Menu } from '../Menu/Menu'
import { Footer } from '../Footer/Footer'
import './Layout.scss'

interface LayoutProps {
  children?: React.ReactNode
}

const LayoutComponent = ({ children }: LayoutProps) => {
  const [isSidebarVisible, setIsSidebarVisible] = useState(true)
  const navigate = useNavigate()

  const user = useAuthStore(state => state.user)
  const logout = useAuthStore(state => state.logout)
  const allMenus = useMenuStore(state => state.menus)
  const fetchMenus = useMenuStore(state => state.fetchMenus)

  // Filter menus based on user role - memoized to prevent unnecessary re-renders
  const menus = useMemo(() => {
    if (!user || !user.role_id) return []

    const roleMenuAccess = {
      1: ['floor-plan', 'setups', 'space-availability', 'receipts', 'stacking', 'dispatches', 'notifications', 'users', 'reports', 'distribution'],
      2: ['floor-plan', 'space-availability', 'receipts', 'stacking', 'dispatches', 'notifications', 'reports'],
      3: ['stacking', 'receipts', 'dispatches', 'notifications'],
      4: ['receipts', 'notifications']
    }
    const allowedKeys = roleMenuAccess[user.role_id as keyof typeof roleMenuAccess] || []
    return allMenus.filter(menu => allowedKeys.includes(menu.key))
  }, [allMenus, user])
  const unreadNotifications = useNotificationStore(state => state.unreadNotifications)
  const fetchUnreadNotifications = useNotificationStore(state => state.fetchUnreadNotifications)
  const markAsRead = useNotificationStore(state => state.markAsRead)

  const username = useMemo(() => user ? `${user.first_name} ${user.last_name}` : '', [user])

  useEffect(() => {
    fetchMenus()
    fetchUnreadNotifications()
  }, [fetchMenus, fetchUnreadNotifications])

  const toggleMenu = useCallback(() => {
    setIsSidebarVisible(!isSidebarVisible)
  }, [isSidebarVisible])

  const onLogout = useCallback(() => {
    logout()
    navigate('/auth')
  }, [logout, navigate])

  const onNotificationClick = useCallback((notification: any) => {
    markAsRead(notification.id)
    navigate(`/notifications/${notification.id}`)
  }, [markAsRead, navigate])

  return (
    <>
      <Header
        unreadNotifications={unreadNotifications}
        username={username}
        onToggleMenu={toggleMenu}
        onLogout={onLogout}
        onNotificationClick={onNotificationClick}
      />
      <div className={`cat-content ${!isSidebarVisible ? 'hidden-menu-content' : ''}`}>
        <Menu visible={isSidebarVisible} username={username} items={menus} />
        {children || <Outlet />}
      </div>
      <Footer />
    </>
  )
}

export const Layout = memo(LayoutComponent)