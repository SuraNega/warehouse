import { lazy } from 'react'
import { Routes, Route } from 'react-router-dom'

const Login = lazy(() => import('./components/container/Login/Login'))

export const AuthRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
    </Routes>
  )
}