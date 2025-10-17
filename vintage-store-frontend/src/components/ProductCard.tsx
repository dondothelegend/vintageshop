// src/components/ProductCard.tsx
import React from 'react';
import { Product } from '../types/Product';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <div className="image-placeholder">📸</div>
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        
        <div className="product-owner">
          <span className="owner-badge">👤 {product.userName}</span>
        </div>
        
        <div className="product-details">
          <span className="product-price">{product.price.toLocaleString('ru-RU')} ₽</span>
          <span className="product-year">{product.year} год</span>
        </div>
        <div className="product-meta">
          <span className="product-category">{product.category}</span>
          <span className="product-condition">{product.condition}</span>
        </div>
        <div className="product-date">
          Добавлено: {new Date(product.createdAt).toLocaleDateString('ru-RU')}
        </div>
        
        {isAuthenticated && (
          <button 
            className="add-to-cart-btn"
            onClick={handleAddToCart}
          >
            🛒 Добавить в корзину
          </button>
        )}
        
        {!isAuthenticated && (
          <div className="login-prompt">
            🔐 Войдите, чтобы добавить в корзину
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;