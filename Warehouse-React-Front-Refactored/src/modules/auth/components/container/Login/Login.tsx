import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuthStore } from '@/store/auth/authStore'
import LoginForm from '../../ui/LoginForm/LoginForm'
import './Login.scss'

const Login = () => {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (credentials: { email: string }) => {
    setIsLoading(true)
    try {
      const user = useAuthStore.getState().loginByEmail(credentials.email)
      if (user) {
        // Route based on role
        const roleRoutes = {
          1: '/main', // Admin
          2: '/main', // Manager
          3: '/main/stacking', // Store Keeper
          4: '/main/receipts' // Operator
        }
        const route = roleRoutes[user.role_id as keyof typeof roleRoutes] || '/main'
        navigate(route)
        toast.success(`Welcome ${user.first_name}! Logged in as ${user.role_id === 1 ? 'Admin' : user.role_id === 2 ? 'Manager' : user.role_id === 3 ? 'Store Keeper' : 'Operator'}`)
      } else {
        toast.error('Invalid email. Please use one of the mock emails.')
      }
    } catch (error: any) {
      const message = error.response?.data?.error || error.message || 'Login failed'
      toast.error(`Error: ${message}`)
    } finally {
      setIsLoading(false)
    }
  }


  return (
    <main>
      <div className="flex-container">
        <LoginForm
          onSubmit={handleSubmit}
          isLoading={isLoading}
          className="flex-item"
        />
      </div>
    </main>
  )
}

export default Login