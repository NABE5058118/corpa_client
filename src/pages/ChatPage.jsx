import React, { useState } from 'react'
import Sidebar from '../components/layout/Sidebar.jsx'
import ChatWindow from '../components/chat/ChatWindow.jsx'

const ChatPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [selectedChat, setSelectedChat] = useState(null)

  return (
    <div className="chat-page">
      <Sidebar 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <div className="chat-page-main">
        <div className="chat-header">
          <button 
            className="mobile-menu-button"
            onClick={() => setIsSidebarOpen(true)}
          >
            ☰
          </button>
          
          <div className="chat-header-details">
            <div className="chat-header-name">
              {selectedChat ? 'Чат' : 'Выберите чат'}
            </div>
          </div>
        </div>
        
        {selectedChat ? (
          <ChatWindow chat={selectedChat} />
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">💬</div>
            <div className="empty-state-title">Выберите чат</div>
            <div className="empty-state-description">
              Выберите существующий чат или начните новый разговор
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ChatPage