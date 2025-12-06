import React from 'react'
import { useAuth } from '../../contexts/AuthContext.jsx'
import { format } from 'date-fns'

const MessageList = ({ messages, typingUsers }) => {
  const { user } = useAuth()

  const formatTime = (date) => {
    return format(new Date(date), 'HH:mm')
  }

  const formatDate = (date) => {
    return format(new Date(date), 'dd.MM.yyyy')
  }

  const renderMessage = (message) => {
    const isOutgoing = message.senderId === user?.id
    
    return (
      <div 
        key={message.id} 
        className={`message ${isOutgoing ? 'message-outgoing' : 'message-incoming'}`}
      >
        {!isOutgoing && (
          <div className="message-avatar">
            <img 
              src={message.sender?.avatar || 'https://via.placeholder.com/36'} 
              alt={message.sender?.firstName}
            />
          </div>
        )}
        
        <div className="message-content">
          {!isOutgoing && (
            <div className="message-sender">
              {message.sender?.firstName} {message.sender?.lastName}
            </div>
          )}
          
          <div className="message-bubble">
            {message.content}
          </div>
          
          <div className="message-time">
            {formatTime(message.createdAt)}
            {isOutgoing && (
              <span className={`message-status ${message.readBy?.length > 1 ? 'read' : ''}`}>
                {message.readBy?.length > 1 ? '✓✓' : '✓'}
              </span>
            )}
          </div>
        </div>
      </div>
    )
  }

  const groupMessagesByDate = () => {
    const groups = {}
    
    messages.forEach(message => {
      const date = formatDate(message.createdAt)
      if (!groups[date]) {
        groups[date] = []
      }
      groups[date].push(message)
    })
    
    return groups
  }

  const renderDateSeparator = (date) => {
    return (
      <div className="message-date" key={`date-${date}`}>
        <span>{date}</span>
      </div>
    )
  }

  const messageGroups = groupMessagesByDate()

  return (
    <div className="chat-messages">
      {Object.entries(messageGroups).map(([date, dateMessages]) => (
        <React.Fragment key={date}>
          {renderDateSeparator(date)}
          {dateMessages.map(renderMessage)}
        </React.Fragment>
      ))}
      
      {typingUsers.size > 0 && (
        <div className="typing-indicator">
          <span></span>
          <span></span>
          <span></span>
        </div>
      )}
      
      <div ref={(el) => { this.messagesEndRef = el }} />
    </div>
  )
}

export default MessageList