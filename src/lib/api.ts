/**
 * API Client for GazNika Frontend
 * Centralized configuration of all backend endpoints
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.gaznika.com/v1';

// Helper function for API requests
async function fetchApi<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultHeaders = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  const response = await fetch(url, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
    credentials: 'include', // For cookies/auth
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'API request failed');
  }

  return response.json();
}

// Authentication API
export const authApi = {
  register: (data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone: string;
    address: string;
  }) => fetchApi('/auth/register', {
    method: 'POST',
    body: JSON.stringify(data),
  }),

  login: (email: string, password: string) => 
    fetchApi('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  logout: () => fetchApi('/auth/logout', { method: 'POST' }),

  getCurrentUser: () => fetchApi('/auth/me'),
};

// Products API
export const productsApi = {
  getAll: () => fetchApi('/products'),
  
  getById: (id: string) => fetchApi(`/products/${id}`),
  
  createOrder: (productId: string, quantity: number) => 
    fetchApi('/orders', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity }),
    }),
};

// Orders API
export const ordersApi = {
  getMyOrders: () => fetchApi('/orders/me'),
  
  getOrderDetails: (orderId: string) => 
    fetchApi(`/orders/${orderId}`),
  
  cancelOrder: (orderId: string) =>
    fetchApi(`/orders/${orderId}/cancel`, { method: 'POST' }),
};

// User Profile API
export const userApi = {
  updateProfile: (data: {
    firstName?: string;
    lastName?: string;
    phone?: string;
    address?: string;
  }) => fetchApi('/users/me', {
    method: 'PATCH',
    body: JSON.stringify(data),
  }),

  changePassword: (currentPassword: string, newPassword: string) =>
    fetchApi('/users/me/password', {
      method: 'PATCH',
      body: JSON.stringify({ currentPassword, newPassword }),
    }),
};

// Contact & Support
export const supportApi = {
  contact: (data: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) => fetchApi('/contact', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
};

// Types
declare global {
  interface Window {
    env: {
      NEXT_PUBLIC_API_URL?: string;
    };
  }
}
