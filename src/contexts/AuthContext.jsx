import React, { createContext, useState, useContext, useEffect } from 'react'
import api from '../services/api.js'

const AuthContext = createContext({})

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      loadUser()
    } else {
      setLoading(false)
    }
  }, [])

  const loadUser = async () => {
    try {
      const response = await api.get('/auth/me')
      setUser(response.data.user)
      setError(null)
    } catch (err) {
      localStorage.removeItem('token')
      delete api.defaults.headers.common['Authorization']
      setError('Сессия истекла. Пожалуйста, войдите снова.')
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password })
      const { token, user } = response.data
      
      localStorage.setItem('token', token)
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      
      setUser(user)
      setError(null)
      return { success: true }
    } catch (err) {
      const error = err.response?.data?.error || 'Ошибка входа'
      setError(error)
      return { success: false, error }
    }
  }

  const register = async (userData) => {
    try {
      const response = await api.post('/auth/register', userData)
      const { token, user } = response.data
      
      localStorage.setItem('token', token)
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      
      setUser(user)
      setError(null)
      return { success: true }
    } catch (err) {
      const error = err.response?.data?.error || 'Ошибка регистрации'
      setError(error)
      return { success: false, error }
    }
  }

  const logout = async () => {
    try {
      await api.post('/auth/logout')
    } catch (err) {
      console.error('Logout error:', err)
    } finally {
      localStorage.removeItem('token')
      delete api.defaults.headers.common['Authorization']
      setUser(null)
    }
  }

  const updateProfile = async (profileData) => {
    try {
      const response = await api.put('/users/profile', profileData)
      setUser(prev => ({ ...prev, ...response.data.user }))
      return { success: true }
    } catch (err) {
      const error = err.response?.data?.error || 'Ошибка обновления профиля'
      return { success: false, error }
    }
  }

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user
  }

  if (loading) {
    return (
      <div className="app-loading">
        <div className="chat-loading-spinner"></div>
        Загрузка...
      </div>
    )
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}