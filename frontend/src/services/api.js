import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
  withCredentials: true,
  timeout: 20000,
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong. Please try again.'
    return Promise.reject(new Error(message))
  }
)

export const publicApi = {
  getSettings: () => api.get('/api/settings'),
  getCategories: () => api.get('/api/categories'),
  getProducts: (params) => api.get('/api/products', { params }),
  getFeatured: () => api.get('/api/products/featured'),
  getProduct: (slug) => api.get(`/api/products/${slug}`),
  sendEnquiry: (payload) => api.post('/api/enquiries', payload),
}

export const adminApi = {
  login: (payload) => api.post('/api/admin/login', payload),
  logout: () => api.post('/api/admin/logout'),
  me: () => api.get('/api/admin/me'),
  dashboard: () => api.get('/api/admin/dashboard'),
  getProducts: (params) => api.get('/api/admin/products', { params }),
  getProduct: (id) => api.get(`/api/admin/products/${id}`),
  createProduct: (payload) => api.post('/api/admin/products', payload),
  updateProduct: (id, payload) => api.put(`/api/admin/products/${id}`, payload),
  updateStatus: (id, payload) => api.patch(`/api/admin/products/${id}/status`, payload),
  deleteProduct: (id) => api.delete(`/api/admin/products/${id}`),
  uploadImages: (id, formData) =>
    api.post(`/api/admin/products/${id}/images`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  deleteImage: (id, imageId) => api.delete(`/api/admin/products/${id}/images/${imageId}`),
  getCategories: () => api.get('/api/admin/categories'),
  createCategory: (payload) => api.post('/api/admin/categories', payload),
  updateCategory: (id, payload) => api.put(`/api/admin/categories/${id}`, payload),
  deleteCategory: (id) => api.delete(`/api/admin/categories/${id}`),
  updateSettings: (payload) => api.put('/api/admin/settings', payload),
  getEnquiries: () => api.get('/api/admin/enquiries'),
}

export default api
