import React, { useState, useRef, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext.jsx'
import { useSocket } from '../../contexts/SocketContext.jsx'
import MessageList from './MessageList.jsx'
import MessageInput from './MessageInput.jsx'

const ChatWindow = ({ chat }) => {
  const { user } = useAuth()
  const { subscribeToChat, unsubscribeFromChat } = useSocket()
  const [messages, setMessages] = useState([])
  const [typingUsers, setTypingUsers] = useState(new Set())
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (chat) {
      subscribeToChat(chat.id)
      loadMessages()
    }

    return () => {
      if (chat) {
        unsubscribeFromChat(chat.id)
      }
    }
  }, [chat])

  const loadMessages = async () => {
    // Загрузка сообщений из API
    // Здесь нужно реализовать загрузку
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const getChatTitle = () => {
    if (chat.isGroup) {
      return chat.name
    }
    const otherUser = chat.users?.find(u => u.id !== user?.id)
    return otherUser ? `${otherUser.firstName} ${otherUser.lastName}` : 'Чат'
  }

  const getOnlineStatus = () => {
    if (chat.isGroup) {
      const onlineCount = chat.users?.filter(u => u.isOnline).length || 0
      return `${onlineCount} онлайн`
    }
    const otherUser = chat.users?.find(u => u.id !== user?.id)
    return otherUser?.isOnline ? 'Online' : 'Offline'
  }

  return (
    <div className="chat-window">
      <div className="chat-header">
        <div className="chat-header-details">
          <div className="chat-header-avatar">
            <img 
              src={chat?.avatar || 'https://via.placeholder.com/40'} 
              alt={getChatTitle()}
            />
          </div>
          <div className="chat-header-info">
            <div className="chat-header-name">
              {getChatTitle()}
            </div>
            <div className={`chat-header-status ${getOnlineStatus() === 'Online' ? 'online' : ''}`}>
              {getOnlineStatus()}
            </div>
          </div>
        </div>
        <div className="chat-header-actions">
          <button className="chat-header-button" title="Поиск">
            <span>🔍</span>
          </button>
          <button className="chat-header-button" title="Настройки">
            <span>⚙️</span>
          </button>
        </div>
      </div>

      <MessageList 
        messages={messages}
        typingUsers={typingUsers}
      />
      
      <MessageInput 
        chatId={chat?.id}
        onSendMessage={() => {}}
      />
    </div>
  )
}

export default ChatWindow