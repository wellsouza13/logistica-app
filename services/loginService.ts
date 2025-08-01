import { api } from '../api/api';

export async function login(matricula: string, senha: string) {
  const response = await api.post('/auth/login', { matricula, senha });
  return response.data;
} 