import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

export const recordsApi = {
  list:   (params = {}) => api.get('/records/', { params }),
  create: (data)        => api.post('/records/', data),
  update: (id, data)    => api.put(`/records/${id}/`, data),
  remove: (id)          => api.delete(`/records/${id}/`),
}

export default api
