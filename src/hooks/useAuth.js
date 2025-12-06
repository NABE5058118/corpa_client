import { useCallback } from 'react';
import { useAuth as useAuthContext } from '../contexts/AuthContext';

export const useAuth = () => {
  const {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    login,
    register,
    logout,
    updateUser,
    checkAuth,
    clearError,
    setError,
  } = useAuthContext();

  // Декоратор для login с обработкой ошибок
  const loginWithErrorHandling = useCallback(async (email, password) => {
    try {
      return await login(email, password);
    } catch (err) {
      throw new Error(err.message || 'Ошибка входа');
    }
  }, [login]);

  // Декоратор для register с обработкой ошибок
  const registerWithErrorHandling = useCallback(async (userData) => {
    try {
      return await register(userData);
    } catch (err) {
      throw new Error(err.message || 'Ошибка регистрации');
    }
  }, [register]);

  // Проверка ролей пользователя
  const hasRole = useCallback((role) => {
    if (!user) return false;
    return user.role === role;
  }, [user]);

  const isAdmin = useCallback(() => hasRole('admin'), [hasRole]);
  const isModerator = useCallback(() => hasRole('moderator'), [hasRole]);

  // Проверка, может ли пользователь выполнить действие
  const can = useCallback((action, resource) => {
    if (!user) return false;
    
    // Простая система прав доступа
    if (user.role === 'admin') {
      return true; // Администратор может всё
    }
    
    if (user.role === 'moderator') {
      // Модератор может редактировать/удалять сообщения
      return action === 'edit' || action === 'delete';
    }
    
    // Обычный пользователь может только создавать и читать
    return action === 'create' || action === 'read';
  }, [user]);

  return {
    // Данные
    user,
    token,
    loading,
    error,
    isAuthenticated,
    
    // Основные методы
    login: loginWithErrorHandling,
    register: registerWithErrorHandling,
    logout,
    updateUser,
    checkAuth,
    clearError,
    setError,
    
    // Вспомогательные методы
    hasRole,
    isAdmin,
    isModerator,
    can,
    
    // Свойства пользователя
    userId: user?.id,
    userName: user?.name,
    userEmail: user?.email,
    userRole: user?.role,
    userAvatar: user?.avatar,
    userPosition: user?.position,
    userDepartment: user?.department,
    isOnline: user?.is_online,
  };
};