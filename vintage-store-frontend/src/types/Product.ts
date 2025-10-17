// src/types/Product.ts
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  condition: string;
  year: number;
  createdAt: string;
  userId: number;
  userName: string;
}
  
 export interface CreateProductRequest {
  name: string;
  description: string;
  price: number;
  category: string;
  condition: string;
  year: number;
}
  export interface CartItem {
    product: Product;
    quantity: number;
  }
  
  export interface Cart {
    items: CartItem[];
    total: number;
    itemCount: number;
  }
  export interface User {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
  }
  
  export interface AuthResponse {
    userId: number;
    email: string;
    firstName: string;
    lastName: string;
    token: string;
  }
  
  export interface LoginRequest {
    email: string;
    password: string;
  }
  
  export interface RegisterRequest {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }



  export {}