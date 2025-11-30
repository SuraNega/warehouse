import { useState } from 'react'
import { NotificationMenu } from '../NotificationMenu/NotificationMenu'
import './Header.scss'

interface HeaderProps {
  unreadNotifications: any[]
  username: string
  onToggleMenu: () => void
  onLogout: () => void
  onNotificationClick: (notification: any) => void
}

export const Header = ({
  unreadNotifications,
  username,
  onToggleMenu,
  onLogout,
  onNotificationClick
}: HeaderProps) => {
  const [showNotifications, setShowNotifications] = useState(false)

  const totalUnread = unreadNotifications.length

  return (
    <div className="cat-header">
      <div className="cat-header-left left">
        <div className="header-text right">WAREHOUSE</div>
        <div className="logo right">
          <img src="/assets/images/cats-logo.png" className="logo" alt="CATS Logo" />
        </div>
        <div className="toggle-menu-button left">
          <a className="icon" onClick={onToggleMenu}>
            <i className="fa fa-bars"></i>
          </a>
        </div>
      </div>
      <div className="cat-header-right right">
        <div className="right right-menu">
          <a className="icon" onClick={onLogout}>
            <i className="fa fa-sign-out-alt"></i>
          </a>
        </div>
        <div className="right right-menu">
          <a
            className="icon"
            style={{ color: '#ffffff' }}
            href="https://sites.google.com/view/cats-help-center/lo?authuser=0"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-question-circle" title="Help"></i>
          </a>
        </div>
        <div className="right right-menu">
          <a
            className="icon"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <i className="fa fa-bell"></i>
            {totalUnread > 0 && <span className="badge">{totalUnread}</span>}
          </a>
          {showNotifications && (
            <NotificationMenu
              unreadNotifications={unreadNotifications}
              onNotificationClick={onNotificationClick}
            />
          )}
        </div>
        <div className="right right-menu">
          <a className="icon">
            <span className="user-name">{username}</span>
            <i className="fa fa-user"></i>
          </a>
        </div>
      </div>
    </div>
  )
}