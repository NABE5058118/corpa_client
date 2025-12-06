import React, { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext.jsx'
import api from '../../services/api.js'

const UserList = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)
  const { user } = useAuth()

  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = async () => {
    try {
      setLoading(true)
      const response = await api.get('/users')
      setUsers(response.data.users)
    } catch (error) {
      console.error('Error loading users:', error)
    } finally {
      setLoading(false)
    }
  }

  const startChat = async (otherUser) => {
    try {
      const response = await api.post('/chats', {
        userIds: [otherUser.id],
        isGroup: false
      })
      
      // Обработка созданного чата
      console.log('Chat created:', response.data.chat)
    } catch (error) {
      console.error('Error creating chat:', error)
    }
  }

  if (loading) {
    return (
      <div className="chat-list">
        <div className="empty-state">
          <div className="chat-loading-spinner"></div>
          <div>Загрузка пользователей...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="chat-list">
      <div className="chat-header">
        <div className="chat-header-title">Пользователи</div>
        <div className="chat-header-actions">
          <span>{users.length}</span>
        </div>
      </div>
      
      {users.map(userItem => (
        <div
          key={userItem.id}
          className={`chat-item ${selectedUser?.id === userItem.id ? 'active' : ''}`}
          onClick={() => startChat(userItem)}
        >
          <div className="chat-item-avatar">
            <img 
              src={userItem.avatar || 'https://via.placeholder.com/48'} 
              alt={`${userItem.firstName} ${userItem.lastName}`}
            />
            <div className={`online-status ${userItem.isOnline ? 'online' : 'offline'}`} />
          </div>
          <div className="chat-item-info">
            <div className="chat-item-header">
              <div className="chat-item-name">
                {userItem.firstName} {userItem.lastName}
              </div>
            </div>
            <div className="chat-item-preview">
              <div className="chat-item-preview-text">
                {userItem.position || 'Нет должности'}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default UserList