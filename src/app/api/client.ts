// API Client for FitForge Backend
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

// Get auth token from localStorage
const getToken = (): string | null => {
  const session = localStorage.getItem('fitforge_session');
  if (session) {
    try {
      return JSON.parse(session).token;
    } catch {
      return null;
    }
  }
  return null;
};

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  
  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    let message = `API error ${res.status}`;
    try {
      const json = JSON.parse(text);
      message = json.message || message;
    } catch {
      message = text || message;
    }
    throw new Error(message);
  }

  return (await res.json()) as T;
}

// Auth API
export const authApi = {
  login: (email: string, password: string) => 
    api<{ success: boolean; message: string; data: { token: string; userId: number; name: string; email: string } }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
    
  register: (name: string, email: string, password: string, phone?: string) =>
    api<{ success: boolean; message: string; data: { token: string; userId: number; name: string; email: string } }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, phone }),
    }),
};

// User API
export const userApi = {
  getProfile: () => api<{ success: boolean; data: any }>('/users/profile'),
  updateProfile: (data: any) => api<{ success: boolean; data: any }>('/users/profile', {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  getBMI: () => api<{ success: boolean; data: number }>('/users/bmi'),
};

// Workout API
export const workoutApi = {
  getAll: () => api<{ success: boolean; data: any[] }>('/workouts'),
  create: (data: any) => api<{ success: boolean; data: any }>('/workouts', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  complete: (id: number) => api<{ success: boolean; data: any }>(`/workouts/${id}/complete`, {
    method: 'PATCH',
  }),
  delete: (id: number) => api<{ success: boolean }>(`/workouts/${id}`, {
    method: 'DELETE',
  }),
};

// Meal API
export const mealApi = {
  getAll: () => api<{ success: boolean; data: any[] }>('/meals'),
  create: (data: any) => api<{ success: boolean; data: any }>('/meals', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  delete: (id: number) => api<{ success: boolean }>(`/meals/${id}`, {
    method: 'DELETE',
  }),
  getNutrition: () => api<{ success: boolean; data: any }>('/meals/nutrition/today'),
};

// Goal API
export const goalApi = {
  getAll: () => api<{ success: boolean; data: any[] }>('/goals'),
  create: (data: any) => api<{ success: boolean; data: any }>('/goals', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  updateProgress: (id: number, currentValue: number) => api<{ success: boolean; data: any }>(`/goals/${id}/progress`, {
    method: 'PATCH',
    body: JSON.stringify({ currentValue }),
  }),
  delete: (id: number) => api<{ success: boolean }>(`/goals/${id}`, {
    method: 'DELETE',
  }),
};

// Trainer API
export const trainerApi = {
  getAll: () => api<{ success: boolean; data: any[] }>('/trainers'),
  getById: (id: number) => api<{ success: boolean; data: any }>(`/trainers/${id}`),
  getBySpecialty: (specialty: string) => api<{ success: boolean; data: any[] }>(`/trainers/specialty/${specialty}`),
};

// Payment API
export const paymentApi = {
  createOrder: (amount: number, planType: string, trainerId?: number) => 
    api<{ success: boolean; data: { orderId: string; keyId: string; amount: number; currency: string; description: string; userName: string; userEmail: string } }>('/payment/create-order', {
      method: 'POST',
      body: JSON.stringify({ amount, planType, trainerId }),
    }),
    
  verifyPayment: (razorpayOrderId: string, razorpayPaymentId: string, razorpaySignature: string) =>
    api<{ success: boolean; data: any }>('/payment/verify', {
      method: 'POST',
      body: JSON.stringify({ razorpayOrderId, razorpayPaymentId, razorpaySignature }),
    }),
    
  getHistory: () => api<{ success: boolean; data: any[] }>('/payment/history'),
};

// Razorpay script loader
export const loadRazorpay = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if ((window as any).Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};
