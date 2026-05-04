import { useState, useEffect } from 'react'
import { authService } from '../services'

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [admin, setAdmin] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      validateToken()
    } else {
      setLoading(false)
    }
  }, [])

  const validateToken = async () => {
    try {
      const response = await authService.me()
      setAdmin(response.data)
      setIsAuthenticated(true)
    } catch (error) {
      localStorage.removeItem('token')
      setIsAuthenticated(false)
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    try {
      const response = await authService.login(email, password)
      localStorage.setItem('token', response.data.token)
      setAdmin(response.data.admin)
      setIsAuthenticated(true)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Login failed')
    }
  }

  const logout = () => {
    authService.logout()
    setIsAuthenticated(false)
    setAdmin(null)
  }

  return { isAuthenticated, admin, loading, login, logout, validateToken }
}
