import React from 'react'
import { useParams } from 'react-router-dom'

const NotificationDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()

  return (
    <div>
      <h2>Notification Detail</h2>
      <p>Notification ID: {id}</p>
    </div>
  )
}

export default NotificationDetail