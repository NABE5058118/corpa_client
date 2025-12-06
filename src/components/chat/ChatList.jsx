import React, { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext.jsx'
import api from '../../services/api.js'

const ChatList = () => {
  const [chats, setChats] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedChat, setSelectedChat] = useState(null)
  const { user } = useAuth()

  useEffect(() => {
    loadChats()
  }, [])

  const loadChats = async () => {
    try {
      const response = await api.get('/chats')
      setChats(response.data.chats)
    } catch (error) {
      console.error('Error loading chats:', error)
    } finally {
      setLoading(false)
    }
  }

  const getChatName = (chat) => {
    if (chat.isGroup) {
      return chat.name
    }
    // Для личного чата показываем имя другого пользователя
    const otherUser = chat.users?.find(u => u.id !== user?.id)
    return otherUser ? `${otherUser.firstName} ${otherUser.lastName}` : 'Чат'
  }

  const getLastMessage = (chat) => {
    if (!chat.messages || chat.messages.length === 0) {
      return 'Нет сообщений'
    }
    const lastMessage = chat.messages[0]
    return `${lastMessage.sender?.firstName}: ${lastMessage.content}`
  }

  if (loading) {
    return (
      <div className="chat-list">
        <div className="empty-state">
          <div className="chat-loading-spinner"></div>
          <div>Загрузка чатов...</div>
        </div>
      </div>
    )
  }

  if (chats.length === 0) {
    return (
      <div className="chat-list">
        <div className="empty-state">
          <div className="empty-state-icon">💬</div>
          <div className="empty-state-title">Нет чатов</div>
          <div className="empty-state-description">
            Начните общение, выбрав пользователя из списка
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="chat-list">
      {chats.map(chat => (
        <div
          key={chat.id}
          className={`chat-item ${selectedChat?.id === chat.id ? 'active' : ''}`}
          onClick={() => setSelectedChat(chat)}
        >
          <div className="chat-item-avatar">
            <img 
              src={chat.avatar || 'https://via.placeholder.com/48'} 
              alt={getChatName(chat)}
            />
            {chat.isGroup && chat.users?.some(u => u.isOnline) && (
              <div className="online-status online" />
            )}
          </div>
          <div className="chat-item-info">
            <div className="chat-item-header">
              <div className="chat-item-name">
                {getChatName(chat)}
              </div>
              <div className="chat-item-time">
                {chat.updatedAt ? new Date(chat.updatedAt).toLocaleTimeString([], { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                }) : ''}
              </div>
            </div>
            <div className="chat-item-preview">
              <div className="chat-item-preview-text">
                {getLastMessage(chat)}
              </div>
              {chat.unreadCount > 0 && (
                <div className="chat-item-unread">
                  {chat.unreadCount}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ChatList