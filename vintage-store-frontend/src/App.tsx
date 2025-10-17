// src/App.tsx
import React, { useEffect } from 'react';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import UserMenu from './components/UserMenu';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { initializeAuth } from './services/authInitializer';
import './App.css';

const App: React.FC = () => {
  useEffect(() => {
    // Инициализируем аутентификацию при загрузке приложения
    initializeAuth();
  }, []);

  return (
    <AuthProvider>
      <CartProvider>
        <div className="App">
          <UserMenu />
          <ProductList />
          <Cart />
        </div>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;