import axios from 'axios';
import Constants from 'expo-constants';
import { setupInterceptors } from './interceptors';

// Tenta pegar a baseURL do app.json (expo.extra) ou usa fallback
const baseURL = Constants.expoConfig?.extra?.API_BASE_URL || 'http://localhost:3000/api';

export const api = axios.create({
  baseURL,
});

setupInterceptors(api); 