// src/services/authInitializer.ts
import { authService } from './authService';
import api from './api';

// Функция для инициализации аутентификации
export const initializeAuth = () => {
  const token = authService.getToken();
  if (token && api.defaults.headers) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }
};

// Экспортируем уже инициализированный api
export { api };