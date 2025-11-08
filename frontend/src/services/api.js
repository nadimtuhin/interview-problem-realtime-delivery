import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const deliveryApi = {
  getAll: () => api.get('/deliveries'),
  getById: (id) => api.get(`/deliveries/${id}`),
  create: (data) => api.post('/deliveries', data),
  updateLocation: (id, lat, lng) => api.patch(`/deliveries/${id}/location`, { lat, lng }),
  updateStatus: (id, status) => api.patch(`/deliveries/${id}/status`, { status })
};

export default api;
