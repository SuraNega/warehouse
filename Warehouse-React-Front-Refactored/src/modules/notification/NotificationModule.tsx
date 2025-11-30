import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'

const NotificationList = React.lazy(() => import('./components/NotificationList'))
const NotificationDetail = React.lazy(() => import('./components/NotificationDetail'))

const NotificationModule: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<NotificationList />} />
        <Route path="/:id" element={<NotificationDetail />} />
      </Routes>
    </Suspense>
  )
}

export default NotificationModule