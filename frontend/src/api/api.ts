import axios from "axios";

const BASE_URL = "http://localhost:5000";

const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface LoginResponse {
  token: string;
  userId: string;
}

export interface SubscriptionPlan {
  _id: string;
  name: string;
  price: number;
  durationDays: number;
}

export interface UserSubscription {
  _id: string;
  userId: string;
  planId: SubscriptionPlan;
  expiryDate: string;
  isActive: boolean;
}

export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await api.post<LoginResponse>("/auth/login", {
      email,
      password,
    });
    return response.data;
  },
};

export const subscriptionAPI = {
  getSubscriptionPlans: async () => {
    const response = await api.get<SubscriptionPlan[]>("/api/subscriptions");
    return response.data;
  },

  createSubscriptionPlan: async (
    name: string,
    price: number,
    durationDays: number
  ) => {
    const response = await api.post<SubscriptionPlan>("/api/subscriptions", {
      name,
      price,
      durationDays,
    });
    return response.data;
  },

  subscribeUser: async (userId: string, planId: string) => {
    const response = await api.post<UserSubscription>(
      `/api/users/${userId}/subscribe`,
      {
        planId,
      }
    );
    return response.data;
  },

  getUserSubscription: async (userId: string) => {
    const response = await api.get<UserSubscription>(
      `/api/users/${userId}/subscription`
    );
    return response.data;
  },
};
