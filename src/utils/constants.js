export const CONSTANTS = {
  // API Configuration
  API_BASE_URL: import.meta.env.VITE_API_URL || '/api',
  API_TIMEOUT: 10000,
  
  // Pagination
  ITEMS_PER_PAGE: 10,
  MAX_PAGES: 100,
  
  // Debounce/Throttle
  DEBOUNCE_DELAY: 300,
  THROTTLE_DELAY: 500,
  
  // Storage Keys
  STORAGE_KEYS: {
    THEME: 'theme',
    TOKEN: 'token',
    USER: 'user',
    CONFIG: 'config'
  },
  
  // Status Codes
  HTTP_STATUS: {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500
  },
  
  // Feature Flags
  FEATURES: {
    DARK_MODE: true,
    SEARCH_FILTER: true,
    PAGINATION: true,
    LAZY_LOAD: true
  },
  
  // Error Messages
  ERROR_MESSAGES: {
    NETWORK_ERROR: 'Network error. Please check your connection.',
    VALIDATION_ERROR: 'Please fix the errors below.',
    UNAUTHORIZED: 'Unauthorized access. Please login again.',
    NOT_FOUND: 'Resource not found.'
  }
}

export default CONSTANTS
