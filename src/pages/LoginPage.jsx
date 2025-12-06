import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'
import Input from '../components/ui/Input.jsx'
import Button from '../components/ui/Button.jsx'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  
  const { login } = useAuth()
  const navigate = useNavigate()

  const validateForm = () => {
    const newErrors = {}
    
    if (!email) {
      newErrors.email = 'Email обязателен'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Неверный формат email'
    }
    
    if (!password) {
      newErrors.password = 'Пароль обязателен'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setLoading(true)
    
    const result = await login(email, password)
    
    if (result.success) {
      navigate('/chat')
    } else {
      setErrors({ general: result.error })
    }
    
    setLoading(false)
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Добро пожаловать</h1>
          <p>Войдите в ваш аккаунт</p>
        </div>
        
        <div className="auth-body">
          {errors.general && (
            <div className="auth-alert error">
              {errors.general}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="auth-form">
            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              icon="✉️"
            />
            
            <Input
              type="password"
              placeholder="Пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              icon="🔒"
            />
            
            <Button
              type="submit"
              variant="primary"
              size="large"
              disabled={loading}
              className="auth-button"
            >
              {loading ? (
                <span className="auth-loading">
                  <span className="auth-loading-spinner"></span>
                  Вход...
                </span>
              ) : 'Войти'}
            </Button>
          </form>
          
          <div className="auth-footer">
            Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginPage