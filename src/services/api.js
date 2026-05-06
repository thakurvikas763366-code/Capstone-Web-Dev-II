import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor
API.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const api = {
  // GET requests
  get: (url, params = {}) => API.get(url, { params }),
  
  // POST requests
  post: (url, data = {}) => API.post(url, data),
  
  // PUT requests
  put: (url, data = {}) => API.put(url, data),
  
  // DELETE requests
  delete: (url) => API.delete(url),
  
  // Fetch all items
  fetchItems: () => api.get('/items'),
  
  // Search items
  searchItems: (query) => api.get('/items/search', { q: query }),
  
  // Get single item
  getItem: (id) => api.get(`/items/${id}`),
  
  // Create item
  createItem: (data) => api.post('/items', data),
  
  // Update item
  updateItem: (id, data) => api.put(`/items/${id}`, data),
  
  // Delete item
  deleteItem: (id) => api.delete(`/items/${id}`),
}

export default API
