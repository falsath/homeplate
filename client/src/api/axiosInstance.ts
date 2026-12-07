import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  (config) => {

    const  isAdminRoute=config.url?.startsWith('/admin');
    const token =isAdminRoute? localStorage.getItem('adminToken'):localStorage.getItem('token'); 

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);