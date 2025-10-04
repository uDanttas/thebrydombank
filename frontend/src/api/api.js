import axios from 'axios';
const base = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const api = axios.create({ baseURL: base });
export default api;
