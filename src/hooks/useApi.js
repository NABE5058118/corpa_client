import { useState, useCallback } from 'react';
import * as api from '../services/api';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  // Обертка для выполнения запросов
  const callApi = useCallback(async (apiCall, ...args) => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiCall(...args);
      setData(result);
      return result;
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.message || 'Ошибка запроса';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Методы API
  const methods = {
    // Auth
    login: (email, password) => callApi(api.authAPI.login, email, password),
    register: (userData) => callApi(api.authAPI.register, userData),
    getMe: () => callApi(api.authAPI.getMe),
    
    // Users
    getAllUsers: () => callApi(api.usersAPI.getAll),
    getUserById: (id) => callApi(api.usersAPI.getById, id),
    updateUser: (id, data) => callApi(api.usersAPI.update, id, data),
    
    // Chats
    getUserChats: () => callApi(api.chatsAPI.getUserChats),
    getChatById: (id) => callApi(api.chatsAPI.getById, id),
    createChat: (data) => callApi(api.chatsAPI.create, data),
    getChatParticipants: (chatId) => callApi(api.chatsAPI.getParticipants, chatId),
    
    // Messages
    getChatMessages: (chatId, params) => callApi(api.messagesAPI.getChatMessages, chatId, params),
    getMessageById: (messageId) => callApi(api.messagesAPI.getById, messageId),
    
    // Upload
    uploadFile: (file) => callApi(api.uploadAPI.upload, file),
    
    // Health
    checkHealth: () => callApi(api.healthAPI.check),
  };

  // Очистка ошибки
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Очистка данных
  const clearData = useCallback(() => {
    setData(null);
  }, []);

  // Сброс состояния
  const reset = useCallback(() => {
    setLoading(false);
    setError(null);
    setData(null);
  }, []);

  return {
    // Состояние
    loading,
    error,
    data,
    
    // Методы API
    ...methods,
    
    // Вспомогательные методы
    clearError,
    clearData,
    reset,
    setError,
  };
};