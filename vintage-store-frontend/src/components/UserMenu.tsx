// src/components/UserMenu.tsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import './UserMenu.css';

const UserMenu: React.FC = () => {
  const { user, logout } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const handleLoginClick = () => {
    setAuthMode('login');
    setShowAuth(true);
  };

  const handleRegisterClick = () => {
    setAuthMode('register');
    setShowAuth(true);
  };

  const handleCloseAuth = () => {
    setShowAuth(false);
  };

  const handleSwitchToRegister = () => {
    setAuthMode('register');
  };

  const handleSwitchToLogin = () => {
    setAuthMode('login');
  };

  if (user) {
  return (
    <div className="user-menu">
      <div className="user-info">
        <span className="user-greeting">
          👋 Привет, {user.firstName} {user.lastName}!
        </span>
        <button className="logout-button" onClick={logout}>
          Выйти
        </button>
      </div>
    </div>
  );
}

  return (
    <>
      <div className="user-menu">
        <button className="auth-button login-button" onClick={handleLoginClick}>
          Войти
        </button>
        <button className="auth-button register-button" onClick={handleRegisterClick}>
          Регистрация
        </button>
      </div>

      {showAuth && (
        <>
          {authMode === 'login' ? (
            <LoginForm
              onSwitchToRegister={handleSwitchToRegister}
              onClose={handleCloseAuth}
            />
          ) : (
            <RegisterForm
              onSwitchToLogin={handleSwitchToLogin}
              onClose={handleCloseAuth}
            />
          )}
        </>
      )}
    </>
  );
};

export default UserMenu;