// src/components/ProductList.tsx
import React, { useState, useEffect } from 'react';
import { Product } from '../types/Product';
import { productService } from '../services/api';
import ProductCard from './ProductCard';
import AddProductForm from './AddProductForm';
import SearchAndFilter from './SearchAndFilter';
import './ProductList.css';

const ProductList: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getAllProducts();
      setProducts(data);
      setFilteredProducts(data); // Изначально показываем все товары
      setError(null);
    } catch (err) {
      setError('Ошибка при загрузке товаров');
      console.error('Error loading products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleProductAdded = () => {
    loadProducts(); // Перезагружаем список после добавления товара
  };

  const handleFilterChange = (filtered: Product[]) => {
    setFilteredProducts(filtered);
  };

  if (loading) {
    return (
      <div className="product-list">
        <div className="loading-container">
          <div className="loading">🕰️ Загрузка винтажных treasures...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="product-list">
        <div className="error-container">
          <div className="error">
            <h2>😞 Упс! Что-то пошло не так</h2>
            <p>{error}</p>
            <button onClick={loadProducts}>🔄 Попробовать снова</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-list">
      <header className="page-header">
        <h1>🎪 Винтажный Магазин</h1>
        <p className="subtitle">Найдите уникальные вещи из прошлого с историей и душой</p>
      </header>

      <AddProductForm onProductAdded={handleProductAdded} />

      {products.length > 0 && (
        <SearchAndFilter 
          products={products} 
          onFilterChange={handleFilterChange} 
        />
      )}

      <div className="products-section">
        <h2 className="section-title">
          📦 Наш ассортимент 
          <span className="products-count">
            ({filteredProducts.length} из {products.length} вещей)
          </span>
        </h2>

        {filteredProducts.length === 0 && products.length > 0 ? (
          <div className="no-results">
            <div className="no-results-icon">🔍</div>
            <h3>Ничего не найдено</h3>
            <p>Попробуйте изменить параметры поиска или фильтры</p>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {products.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">🛍️</div>
            <h2>Магазин пока пуст</h2>
            <p>Станьте первым, кто добавит винтажную вещь!</p>
            <p className="empty-hint">Нажмите на кнопку выше, чтобы добавить товар</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;