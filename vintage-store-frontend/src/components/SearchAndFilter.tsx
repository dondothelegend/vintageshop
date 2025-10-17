// src/components/SearchAndFilter.tsx
import React, { useState, useEffect } from 'react';
import { Product } from '../types/Product';
import './SearchAndFilter.css';

interface SearchAndFilterProps {
  products: Product[];
  onFilterChange: (filteredProducts: Product[]) => void;
}

const SearchAndFilter: React.FC<SearchAndFilterProps> = ({ products, onFilterChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Все');
  const [selectedCondition, setSelectedCondition] = useState<string>('Все');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
  const [yearRange, setYearRange] = useState<[number, number]>([1900, new Date().getFullYear()]);

  // Получаем уникальные категории и состояния для фильтров (исправленная версия)
  const categories = ['Все'];
  const conditions = ['Все'];
  
  // Вручную добавляем уникальные категории
  products.forEach(product => {
    if (!categories.includes(product.category)) {
      categories.push(product.category);
    }
    if (!conditions.includes(product.condition)) {
      conditions.push(product.condition);
    }
  });

  // Эффект для применения фильтров
  useEffect(() => {
    const filtered = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'Все' || product.category === selectedCategory;
      const matchesCondition = selectedCondition === 'Все' || product.condition === selectedCondition;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchesYear = product.year >= yearRange[0] && product.year <= yearRange[1];

      return matchesSearch && matchesCategory && matchesCondition && matchesPrice && matchesYear;
    });

    onFilterChange(filtered);
  }, [searchTerm, selectedCategory, selectedCondition, priceRange, yearRange, products, onFilterChange]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(e.target.value);
  };

  const handleConditionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCondition(e.target.value);
  };

  const handlePriceRangeChange = (min: number, max: number) => {
    setPriceRange([min, max]);
  };

  const handleYearRangeChange = (min: number, max: number) => {
    setYearRange([min, max]);
  };

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('Все');
    setSelectedCondition('Все');
    setPriceRange([0, 100000]);
    setYearRange([1900, new Date().getFullYear()]);
  };

  // Вычисляем текущие мин/макс значения для отображения
  const currentMaxPrice = Math.max(...products.map(p => p.price), 0);
  const currentMinYear = Math.min(...products.map(p => p.year), 1900);
  const currentMaxYear = Math.max(...products.map(p => p.year), new Date().getFullYear());

  return (
    <div className="search-filter-container">
      <div className="search-section">
        <div className="search-input-container">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Поиск по названию или описанию..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
          {searchTerm && (
            <button 
              className="clear-search"
              onClick={() => setSearchTerm('')}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <div className="filters-section">
        <div className="filter-group">
          <label>Категория</label>
          <select value={selectedCategory} onChange={handleCategoryChange}>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Состояние</label>
          <select value={selectedCondition} onChange={handleConditionChange}>
            {conditions.map(condition => (
              <option key={condition} value={condition}>{condition}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Цена: до {priceRange[1].toLocaleString('ru-RU')} ₽</label>
          <input
            type="range"
            min="0"
            max="100000"
            step="1000"
            value={priceRange[1]}
            onChange={(e) => handlePriceRangeChange(0, parseInt(e.target.value))}
            className="range-slider"
          />
        </div>

        <div className="filter-group">
          <label>Год: {yearRange[0]} - {yearRange[1]}</label>
          <div className="year-range">
            <input
              type="range"
              min={currentMinYear}
              max={currentMaxYear}
              value={yearRange[0]}
              onChange={(e) => handleYearRangeChange(parseInt(e.target.value), yearRange[1])}
              className="range-slider"
            />
            <input
              type="range"
              min={currentMinYear}
              max={currentMaxYear}
              value={yearRange[1]}
              onChange={(e) => handleYearRangeChange(yearRange[0], parseInt(e.target.value))}
              className="range-slider"
            />
          </div>
        </div>

        <button className="reset-filters" onClick={resetFilters}>
          🗑️ Сбросить фильтры
        </button>
      </div>
    </div>
  );
};

export default SearchAndFilter;