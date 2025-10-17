// src/context/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, LoginRequest, RegisterRequest, AuthResponse } from '../types/Product';
import { authService } from '../services/authService';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (request: LoginRequest) => Promise<void>;
  register: (request: RegisterRequest) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Проверяем аутентификацию при загрузке приложения
    const initializeAuth = async () => {
      try {
        const currentUser = authService.getCurrentUser();
        const token = authService.getToken();
        
        if (currentUser && token) {
          // Проверяем, что токен валидный (можно добавить проверку с бекендом)
          setUser(currentUser);
        } else {
          // Если что-то не так, очищаем
          authService.logout();
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        authService.logout();
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (request: LoginRequest): Promise<void> => {
    try {
      const response: AuthResponse = await authService.login(request);
      setUser({
        id: response.userId,
        email: response.email,
        firstName: response.firstName,
        lastName: response.lastName,
      });
    } catch (error) {
      authService.logout(); // Очищаем при ошибке
      throw error;
    }
  };

  const register = async (request: RegisterRequest): Promise<void> => {
    try {
      const response: AuthResponse = await authService.register(request);
      setUser({
        id: response.userId,
        email: response.email,
        firstName: response.firstName,
        lastName: response.lastName,
      });
    } catch (error) {
      authService.logout(); // Очищаем при ошибке
      throw error;
    }
  };

  const logout = (): void => {
    authService.logout();
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};