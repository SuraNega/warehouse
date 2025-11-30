import { useNavigate } from 'react-router-dom'
import { useNotificationStore } from '../../../../store/main/notificationStore'
import './Menu.scss'

interface MenuProps {
  visible: boolean
  username: string
  items: any[]
}

export const Menu = ({ visible, username, items }: MenuProps) => {
  const navigate = useNavigate()
  const unreadNotifications = useNotificationStore(state => state.unreadNotifications)

  const totalUnread = unreadNotifications.length

  const onNotificationClick = () => {
    navigate('/notifications')
  }

  if (!visible) return null

  return (
    <div className="cat-menubar">
      <div className="cat-panelmenu">
        {items && items.length > 0 ? items.map((item, index) => (
          <div
            key={index}
            className="menu-item"
            onClick={() => item.path && navigate(item.path)}
            style={{ cursor: item.path ? 'pointer' : 'default' }}
          >
            <i className={item.icon}></i> {item.label}
          </div>
        )) : (
          <div className="menu-item">Loading menu...</div>
        )}
      </div>
      <div className="additional-menu">
        <hr />
        <div className="menuitem-1" onClick={onNotificationClick}>
          <a className="icon">
            <i className="fa fa-bell"></i>
            {totalUnread > 0 && <span className="badge">{totalUnread}</span>}
            Notifications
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
            <i className="fa fa-question-circle"></i>
          </a>
        </div>
        <div>
          <a className="icon">
            <i className="fa fa-user"></i> {username}
          </a>
        </div>
        <div>
          <a className="icon">
            <i className="fa fa-sign-out-alt"></i> Logout
          </a>
        </div>
      </div>
    </div>
  )
}