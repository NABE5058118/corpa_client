import { jwtDecode } from 'jwt-decode';

// Проверка валидности токена
export const isTokenValid = (token) => {
  if (!token) {
    console.log('❌ Нет токена для проверки');
    return false;
  }

  try {
    const decoded = jwtDecode(token);
    const currentTime = Date.now() / 1000;
    
    if (decoded.exp < currentTime) {
      console.log('❌ Токен истек');
      return false;
    }
    
    console.log('✅ Токен валиден');
    return true;
  } catch (error) {
    console.error('❌ Ошибка декодирования токена:', error);
    return false;
  }
};

// Получение данных из токена
export const getTokenData = (token) => {
  if (!token) {
    return null;
  }

  try {
    return jwtDecode(token);
  } catch (error) {
    console.error('❌ Ошибка декодирования токена:', error);
    return null;
  }
};

// Сохранение данных аутентификации
export const saveAuthData = (token, user) => {
  console.log('💾 Сохранение данных аутентификации');
  
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
  
  const tokenData = getTokenData(token);
  if (tokenData?.exp) {
    const expiresAt = tokenData.exp * 1000;
    localStorage.setItem('expires_at', expiresAt);
  }
  
  console.log('✅ Данные сохранены');
};

// Очистка данных аутентификации
export const clearAuthData = () => {
  console.log('🧹 Очистка данных аутентификации');
  
  ['token', 'user', 'expires_at'].forEach(item => {
    if (localStorage.getItem(item)) {
      localStorage.removeItem(item);
    }
  });
  
  console.log('✅ Данные очищены');
};

// Валидация email
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Валидация пароля
export const isValidPassword = (password) => {
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;
  return passwordRegex.test(password);
};

// Проверка наличия данных пользователя
export const checkAuthData = () => {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');
  
  if (token && user) {
    try {
      const parsedUser = JSON.parse(user);
      return { token, user: parsedUser, isValid: true };
    } catch (e) {
      return { token, user: null, isValid: false };
    }
  }
  
  return { token: null, user: null, isValid: false };
};