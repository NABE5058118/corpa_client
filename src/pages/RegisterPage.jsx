import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'
import Input from '../components/ui/Input.jsx'
import Button from '../components/ui/Button.jsx'

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    position: '',
    department: ''
  })
  
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  
  const { register } = useAuth()
  const navigate = useNavigate()

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.email) {
      newErrors.email = 'Email обязателен'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Неверный формат email'
    }
    
    if (!formData.password) {
      newErrors.password = 'Пароль обязателен'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Пароль должен быть минимум 6 символов'
    }
    
    if (!formData.firstName) {
      newErrors.firstName = 'Имя обязательно'
    }
    
    if (!formData.lastName) {
      newErrors.lastName = 'Фамилия обязательна'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setLoading(true)
    
    const result = await register(formData)
    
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
          <h1>Создать аккаунт</h1>
          <p>Присоединяйтесь к нашей команде</p>
        </div>
        
        <div className="auth-body">
          {errors.general && (
            <div className="auth-alert error">
              {errors.general}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-row">
              <Input
                name="firstName"
                placeholder="Имя"
                value={formData.firstName}
                onChange={handleChange}
                error={errors.firstName}
                icon="👤"
              />
              
              <Input
                name="lastName"
                placeholder="Фамилия"
                value={formData.lastName}
                onChange={handleChange}
                error={errors.lastName}
              />
            </div>
            
            <Input
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              icon="✉️"
            />
            
            <Input
              name="password"
              type="password"
              placeholder="Пароль"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              icon="🔒"
            />
            
            <div className="form-row">
              <Input
                name="position"
                placeholder="Должность"
                value={formData.position}
                onChange={handleChange}
                error={errors.position}
              />
              
              <Input
                name="department"
                placeholder="Отдел"
                value={formData.department}
                onChange={handleChange}
                error={errors.department}
              />
            </div>
            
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
                  Регистрация...
                </span>
              ) : 'Зарегистрироваться'}
            </Button>
          </form>
          
          <div className="auth-footer">
            Уже есть аккаунт? <Link to="/login">Войти</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage