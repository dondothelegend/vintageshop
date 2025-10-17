import React, { useState } from 'react';
import { CreateProductRequest } from '../types/Product';
import { productService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import './AddProductForm.css';

interface AddProductFormProps {
  onProductAdded: () => void;
}

const AddProductForm: React.FC<AddProductFormProps> = ({ onProductAdded }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<CreateProductRequest>({
    name: '',
    description: '',
    price: 0,
    category: 'Одежда',
    condition: 'Отличное',
    year: new Date().getFullYear() - 10,
  });

  const { isAuthenticated } = useAuth();

  const categories = ['Одежда', 'Мебель', 'Аксессуары', 'Техника', 'Книги', 'Другое'];
  const conditions = ['Отличное', 'Хорошее', 'Удовлетворительное', 'Носит следы времени'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      alert('Пожалуйста, войдите в систему чтобы добавить товар');
      return;
    }

    setLoading(true);

    try {
      console.log('🔄 Sending product data:', JSON.stringify(formData, null, 2));
      await productService.createProduct(formData);
      
      console.log('✅ Product created successfully');
      setFormData({
        name: '',
        description: '',
        price: 0,
        category: 'Одежда',
        condition: 'Отличное',
        year: new Date().getFullYear() - 10,
      });
      setIsOpen(false);
      onProductAdded();
    } catch (error: any) {
      console.error('❌ Error creating product:', error);
      console.error('🔍 Error response:', error.response);
      
      let errorMessage = 'Ошибка при создании товара';
      
      if (error.response?.status === 401) {
        errorMessage = 'Сессия истекла. Пожалуйста, войдите снова.';
        authService.logout();
        window.location.reload();
      } else if (error.response?.data) {
        const data = error.response.data;
        
        if (data.message) {
          errorMessage = data.message;
        } else if (data.error) {
          errorMessage = data.error;
        } else if (typeof data === 'string') {
          errorMessage = data;
        }
        
        if (data.details) {
          errorMessage += ` (${data.details})`;
        }
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'year' ? Number(value) : value,
    }));
  };

  if (!isAuthenticated) {
    return (
      <div className="add-product-button-container">
        <button 
          className="add-product-button disabled"
          disabled
        >
          🔐 Войдите, чтобы добавить товар
        </button>
      </div>
    );
  }

  if (!isOpen) {
    return (
      <div className="add-product-button-container">
        <button 
          className="add-product-button"
          onClick={() => setIsOpen(true)}
        >
          ➕ Добавить винтажную вещь
        </button>
      </div>
    );
  }

  return (
    <div className="add-product-form-overlay">
      <div className="add-product-form">
        <h2>🎁 Добавить новую винтажную вещь</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Название товара *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Например: Винтажное платье 60-х"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Описание *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={3}
              placeholder="Опишите состояние, особенности, историю вещи..."
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="price">Цена (₽) *</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
              />
            </div>

            <div className="form-group">
              <label htmlFor="year">Год выпуска *</label>
              <input
                type="number"
                id="year"
                name="year"
                value={formData.year}
                onChange={handleChange}
                required
                min="1900"
                max={new Date().getFullYear()}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Категория *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="condition">Состояние *</label>
              <select
                id="condition"
                name="condition"
                value={formData.condition}
                onChange={handleChange}
                required
              >
                {conditions.map(cond => (
                  <option key={cond} value={cond}>{cond}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={() => setIsOpen(false)}
              disabled={loading}
            >
              Отмена
            </button>
            <button
              type="submit"
              className="submit-button"
              disabled={loading}
            >
              {loading ? 'Добавление...' : 'Добавить товар'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProductForm;