import { AxiosInstance } from 'axios';

export function setupInterceptors(api: AxiosInstance) {
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response) {
        console.error('Erro da API:', error.response.data);
      } else if (error.request) {
        console.error('Sem resposta do servidor:', error.request);
      } else {
        console.error('Erro ao configurar requisição:', error.message);
      }
      return Promise.reject(error);
    }
  );
} 