import axios from 'axios';

// In dev, Vite proxy forwards /api → http://localhost:5000
// In production, set VITE_API_BASE_URL to your server URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

export default api;
