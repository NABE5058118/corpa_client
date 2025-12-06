import React, { useState, useRef } from 'react'
import Button from '../ui/Button.jsx'

const MessageInput = ({ chatId, onSendMessage }) => {
  const [message, setMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [attachments, setAttachments] = useState([])
  const textareaRef = useRef(null)
  const fileInputRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!message.trim() && attachments.length === 0) return
    
    onSendMessage({
      chatId,
      content: message.trim(),
      attachments
    })
    
    setMessage('')
    setAttachments([])
    setIsTyping(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const handleTyping = () => {
    if (!isTyping) {
      setIsTyping(true)
      // Отправка события typing:start
    }
  }

  const handleStopTyping = () => {
    if (isTyping) {
      setIsTyping(false)
      // Отправка события typing:stop
    }
  }

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files)
    setAttachments(prev => [...prev, ...files])
  }

  const removeAttachment = (index) => {
    setAttachments(prev => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="chat-input-container">
      {attachments.length > 0 && (
        <div className="attachments-preview">
          {attachments.map((file, index) => (
            <div key={index} className="attachment-item">
              <span>{file.name}</span>
              <button onClick={() => removeAttachment(index)}>×</button>
            </div>
          ))}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="chat-input-form">
        <div className="chat-input-actions">
          <button
            type="button"
            className="chat-input-button"
            onClick={() => fileInputRef.current?.click()}
            title="Прикрепить файл"
          >
            📎
          </button>
          <input
            type="file"
            ref={fileInputRef}
            multiple
            onChange={handleFileSelect}
            style={{ display: 'none' }}
          />
        </div>
        
        <textarea
          ref={textareaRef}
          className="chat-input"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={handleTyping}
          onBlur={handleStopTyping}
          placeholder="Введите сообщение..."
          rows={1}
        />
        
        <Button
          type="submit"
          disabled={!message.trim() && attachments.length === 0}
          className="chat-input-button"
          title="Отправить"
        >
          📤
        </Button>
      </form>
    </div>
  )
}

export default MessageInput