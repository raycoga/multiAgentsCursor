import axios from 'axios';
import type {
  Ingreso,
  Egreso,
  Totales,
  CreateIngresoDto,
  CreateEgresoDto,
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const ingresosService = {
  getAll: async (fechaDesde?: string, fechaHasta?: string): Promise<Ingreso[]> => {
    const params = new URLSearchParams();
    if (fechaDesde) params.append('fechaDesde', fechaDesde);
    if (fechaHasta) params.append('fechaHasta', fechaHasta);
    
    const queryString = params.toString();
    const url = queryString ? `/api/ingresos?${queryString}` : '/api/ingresos';
    const response = await api.get<Ingreso[]>(url);
    return response.data;
  },

  getById: async (id: string): Promise<Ingreso> => {
    const response = await api.get<Ingreso>(`/api/ingresos/${id}`);
    return response.data;
  },

  create: async (data: CreateIngresoDto): Promise<Ingreso> => {
    const response = await api.post<Ingreso>('/api/ingresos', data);
    return response.data;
  },

  update: async (id: string, data: Partial<CreateIngresoDto>): Promise<Ingreso> => {
    const response = await api.put<Ingreso>(`/api/ingresos/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/ingresos/${id}`);
  },
};

export const egresosService = {
  getAll: async (fechaDesde?: string, fechaHasta?: string): Promise<Egreso[]> => {
    const params = new URLSearchParams();
    if (fechaDesde) params.append('fechaDesde', fechaDesde);
    if (fechaHasta) params.append('fechaHasta', fechaHasta);
    
    const queryString = params.toString();
    const url = queryString ? `/api/egresos?${queryString}` : '/api/egresos';
    const response = await api.get<Egreso[]>(url);
    return response.data;
  },

  getById: async (id: string): Promise<Egreso> => {
    const response = await api.get<Egreso>(`/api/egresos/${id}`);
    return response.data;
  },

  create: async (data: CreateEgresoDto): Promise<Egreso> => {
    const response = await api.post<Egreso>('/api/egresos', data);
    return response.data;
  },

  update: async (id: string, data: Partial<CreateEgresoDto>): Promise<Egreso> => {
    const response = await api.put<Egreso>(`/api/egresos/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/egresos/${id}`);
  },
};

export const totalesService = {
  getTotales: async (fechaDesde?: string, fechaHasta?: string): Promise<Totales> => {
    const params = new URLSearchParams();
    if (fechaDesde) params.append('fechaDesde', fechaDesde);
    if (fechaHasta) params.append('fechaHasta', fechaHasta);
    
    const queryString = params.toString();
    const url = queryString ? `/api/totales?${queryString}` : '/api/totales';
    const response = await api.get<Totales>(url);
    return response.data;
  },
};

export default api;

