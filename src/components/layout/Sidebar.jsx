import React from 'react'
import { useAuth } from '../../contexts/AuthContext.jsx'
import ChatList from '../chat/ChatList.jsx'
import UserList from '../users/UserList.jsx'

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth()

  return (
    <>
      {isOpen && <div className="chat-overlay open" onClick={onClose} />}
      <div className={`chat-page-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="user-profile">
          <div className="user-profile-avatar">
            <img 
              src={user?.avatar || 'https://via.placeholder.com/48'} 
              alt={user?.firstName}
            />
            <div className={`online-status ${user?.isOnline ? 'online' : 'offline'}`} />
          </div>
          <div className="user-profile-info">
            <div className="user-profile-name">
              {user?.firstName} {user?.lastName}
            </div>
            <div className={`user-profile-status ${user?.isOnline ? 'online' : ''}`}>
              {user?.isOnline ? 'Online' : 'Offline'}
            </div>
          </div>
          <div className="user-profile-actions">
            <button 
              className="chat-header-button"
              onClick={logout}
              title="Выйти"
            >
              <span>🚪</span>
            </button>
          </div>
        </div>

        <div className="chat-search">
          <div className="search-container">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Поиск чатов или пользователей..."
              className="search-input"
            />
          </div>
        </div>

        <ChatList />
        <UserList />
      </div>
    </>
  )
}

export default Sidebar