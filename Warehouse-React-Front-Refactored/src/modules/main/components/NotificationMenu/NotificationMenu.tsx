import { useNavigate } from 'react-router-dom'
import './NotificationMenu.scss'

interface NotificationMenuProps {
  unreadNotifications: any[]
  onNotificationClick: (notification: any) => void
}

export const NotificationMenu = ({
  unreadNotifications,
  onNotificationClick
}: NotificationMenuProps) => {
  const navigate = useNavigate()

  const showAll = () => {
    navigate('/notifications')
  }

  return (
    <div className="notification-menu">
      <button onClick={showAll}>
        <i className="fa fa-eye"></i> Show All
      </button>
      <hr />
      {unreadNotifications.map((group, index) => (
        <div key={index}>
          <h2 className="notification-date">{group[0]?.created_at}</h2>
          {group.map((item: any) => (
            <div
              key={item.id}
              className="notification-container"
              onClick={() => onNotificationClick(item)}
            >
              <div className="notification-header">{item?.title}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}