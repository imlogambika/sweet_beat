import apiClient from './client';
import { Sweet, SweetFormData, PurchaseData } from '../types';

export const sweetsApi = {
  getAll: async (): Promise<Sweet[]> => {
    const response = await apiClient.get<Sweet[]>('/api/sweets');
    return response.data;
  },

  search: async (params: { name?: string; category?: string; min_price?: number; max_price?: number }): Promise<Sweet[]> => {
    const response = await apiClient.get<Sweet[]>('/api/sweets/search', { params });
    return response.data;
  },

  create: async (data: SweetFormData): Promise<Sweet> => {
    const response = await apiClient.post<Sweet>('/api/sweets', data);
    return response.data;
  },

  update: async (id: number, data: Partial<SweetFormData>): Promise<Sweet> => {
    const response = await apiClient.put<Sweet>(`/api/sweets/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/api/sweets/${id}`);
  },

  purchase: async (id: number, data: PurchaseData): Promise<Sweet> => {
    const response = await apiClient.post<Sweet>(`/api/sweets/${id}/purchase`, data);
    return response.data;
  },

  restock: async (id: number, quantity: number): Promise<Sweet> => {
    const response = await apiClient.post<Sweet>(`/api/sweets/${id}/restock`, { quantity });
    return response.data;
  },
};
