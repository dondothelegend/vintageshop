// src/services/api.ts
import axios from 'axios';
import { Product, CreateProductRequest } from '../types/Product';

const API_BASE_URL = 'https://localhost:7000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Перехватчик для обработки ошибок аутентификации
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Используем динамический импорт чтобы избежать циклической зависимости
      import('./authService').then(({ authService }) => {
        authService.logout();
        window.location.href = '/';
      });
    }
    return Promise.reject(error);
  }
);

export const productService = {
  async getAllProducts(): Promise<Product[]> {
    const response = await api.get<Product[]>('/products');
    return response.data;
  },

  async getProductById(id: number): Promise<Product> {
    const response = await api.get<Product>(`/products/${id}`);
    return response.data;
  },

  async createProduct(product: CreateProductRequest): Promise<Product> {
    const response = await api.post<Product>('/products', product);
    return response.data;
  },
};

export default api;