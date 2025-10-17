// src/components/Cart.tsx
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  const handleQuantityChange = (productId: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    updateQuantity(productId, newQuantity);
  };

  const handleCheckout = () => {
    alert('🎉 Поздравляем с покупкой! Спасибо за заказ в нашем винтажном магазине!');
    clearCart();
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button 
        className="cart-button"
        onClick={() => setIsOpen(true)}
      >
        🛒 Корзина
        {cart.itemCount > 0 && (
          <span className="cart-badge">{cart.itemCount}</span>
        )}
      </button>
    );
  }

  return (
    <div className="cart-overlay">
      <div className="cart-sidebar">
        <div className="cart-header">
          <h2>🛒 Ваша корзина</h2>
          <button 
            className="close-cart"
            onClick={() => setIsOpen(false)}
          >
            ✕
          </button>
        </div>

        <div className="cart-content">
          {cart.items.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛍️</div>
              <p>Ваша корзина пуста</p>
              <p>Добавьте что-нибудь из нашего винтажного ассортимента!</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.items.map(item => (
                  <div key={item.product.id} className="cart-item">
                    <div className="item-info">
                      <h4>{item.product.name}</h4>
                      <p className="item-price">{item.product.price.toLocaleString('ru-RU')} ₽</p>
                    </div>
                    
                    <div className="item-controls">
                      <div className="quantity-controls">
                        <button
                          onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button
                          onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      
                      <button
                        className="remove-item"
                        onClick={() => removeFromCart(item.product.id)}
                      >
                        🗑️
                      </button>
                    </div>
                    
                    <div className="item-total">
                      {(item.product.price * item.quantity).toLocaleString('ru-RU')} ₽
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-summary">
                <div className="summary-row">
                  <span>Товаров:</span>
                  <span>{cart.itemCount} шт.</span>
                </div>
                <div className="summary-row total">
                  <span>Итого:</span>
                  <span>{cart.total.toLocaleString('ru-RU')} ₽</span>
                </div>
                
                <div className="cart-actions">
                  <button 
                    className="clear-cart-btn"
                    onClick={clearCart}
                  >
                    Очистить корзину
                  </button>
                  <button 
                    className="checkout-btn"
                    onClick={handleCheckout}
                  >
                    Оформить заказ
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;