// src/services/authService.ts
import api from './api';
import { AuthResponse, LoginRequest, RegisterRequest, User } from '../types/Product';

class AuthService {
  private tokenKey = 'vintageStoreToken';
  private userKey = 'vintageStoreUser';

  // Сохраняем токен и пользователя в localStorage
  private setAuthData(token: string, user: User): void {
    localStorage.setItem(this.tokenKey, token);
    localStorage.setItem(this.userKey, JSON.stringify(user));
  }

  // Устанавливаем токен для API (вызывается отдельно после инициализации)
  setAuthToken(token: string): void {
    if (api.defaults.headers) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
  }

  // Удаляем данные аутентификации
  private clearAuthData(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    if (api.defaults.headers) {
      delete api.defaults.headers.common['Authorization'];
    }
  }

  // Регистрация
  async register(request: RegisterRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/register', request);
    this.setAuthData(response.data.token, {
      id: response.data.userId,
      email: response.data.email,
      firstName: response.data.firstName,
      lastName: response.data.lastName,
    });
    this.setAuthToken(response.data.token);
    return response.data;
  }

  // Вход
  async login(request: LoginRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/login', request);
    this.setAuthData(response.data.token, {
      id: response.data.userId,
      email: response.data.email,
      firstName: response.data.firstName,
      lastName: response.data.lastName,
    });
    this.setAuthToken(response.data.token);
    return response.data;
  }

  // Выход
  logout(): void {
    this.clearAuthData();
  }

  // Получаем текущего пользователя
  getCurrentUser(): User | null {
    const userStr = localStorage.getItem(this.userKey);
    if (!userStr) return null;
    
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  }

  // Получаем токен
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  // Проверяем, авторизован ли пользователь
  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}

export const authService = new AuthService();