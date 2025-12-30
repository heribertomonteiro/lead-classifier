import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:3000',
});

// Se existir um token salvo, envia automaticamente em todas as requisições
if (typeof window !== 'undefined') {
  const token = localStorage.getItem('authToken');
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  }
}