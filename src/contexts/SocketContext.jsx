import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import { io } from 'socket.io-client'
import { useAuth } from './AuthContext.jsx'

const SocketContext = createContext({})

export const useSocket = () => useContext(SocketContext)

export const SocketProvider = ({ children }) => {
  const { user, token } = useAuth()
  const socketRef = useRef(null)
  const [isConnected, setIsConnected] = useState(false)
  const [onlineUsers, setOnlineUsers] = useState([])

  useEffect(() => {
    if (!user || !token) return

    // Инициализация WebSocket подключения
    socketRef.current = io('http://localhost:5000', {
      auth: { token },
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000
    })

    // Обработчики событий
    socketRef.current.on('connect', () => {
      console.log('✅ WebSocket connected')
      setIsConnected(true)
    })

    socketRef.current.on('disconnect', () => {
      console.log('❌ WebSocket disconnected')
      setIsConnected(false)
    })

    socketRef.current.on('error', (error) => {
      console.error('WebSocket error:', error)
    })

    socketRef.current.on('users:online', (data) => {
      setOnlineUsers(data.users)
    })

    // Очистка при размонтировании
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect()
      }
    }
  }, [user, token])

  // Присоединиться к чату
  const joinChat = (chatId) => {
    if (socketRef.current) {
      socketRef.current.emit('join:chat', chatId)
    }
  }

  // Покинуть чат
  const leaveChat = (chatId) => {
    if (socketRef.current) {
      socketRef.current.emit('leave:chat', chatId)
    }
  }

  // Отправить сообщение
  const sendMessage = (messageData) => {
    return new Promise((resolve, reject) => {
      if (!socketRef.current || !isConnected) {
        reject(new Error('Socket not connected'))
        return
      }

      socketRef.current.emit('message:send', messageData, (response) => {
        if (response && response.success) {
          resolve(response)
        } else {
          reject(new Error('Failed to send message'))
        }
      })
    })
  }

  // Индикатор набора текста
  const startTyping = (chatId) => {
    if (socketRef.current) {
      socketRef.current.emit('typing:start', { chatId })
    }
  }

  const stopTyping = (chatId) => {
    if (socketRef.current) {
      socketRef.current.emit('typing:stop', { chatId })
    }
  }

  // Подписка на события
  const onMessageReceived = (callback) => {
    if (socketRef.current) {
      socketRef.current.on('message:new', callback)
    }
  }

  const onTypingStarted = (callback) => {
    if (socketRef.current) {
      socketRef.current.on('typing:start', callback)
    }
  }

  const onTypingStopped = (callback) => {
    if (socketRef.current) {
      socketRef.current.on('typing:stop', callback)
    }
  }

  const onUsersOnline = (callback) => {
    if (socketRef.current) {
      socketRef.current.on('users:online', callback)
    }
  }

  const removeListener = (event, callback) => {
    if (socketRef.current) {
      socketRef.current.off(event, callback)
    }
  }

  const value = {
    socket: socketRef.current,
    isConnected,
    onlineUsers,
    joinChat,
    leaveChat,
    sendMessage,
    startTyping,
    stopTyping,
    onMessageReceived,
    onTypingStarted,
    onTypingStopped,
    onUsersOnline,
    removeListener
  }

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  )
}