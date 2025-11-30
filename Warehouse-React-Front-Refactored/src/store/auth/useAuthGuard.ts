import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from './authStore'

export const useAuthGuard = () => {
  const navigate = useNavigate()
  const isLoggedIn = useAuthStore(state => state.isLoggedIn())

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/auth')
    }
  }, [isLoggedIn, navigate])

  return isLoggedIn
}