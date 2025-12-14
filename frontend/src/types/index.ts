export interface User {
  id: number;
  email: string;
  role: 'ADMIN' | 'USER';
  created_at: string;
}

export interface Sweet {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
  created_at: string;
  updated_at?: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
}

export interface SweetFormData {
  name: string;
  category: string;
  price: number;
  quantity: number;
}

export interface PurchaseData {
  quantity: number;
}
