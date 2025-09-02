/**
 * API client
 * Handles HTTP requests to the API
 */
const api = {
  /**
   * Base URL for API requests
   */
  baseUrl: import.meta.env.VITE_API_URL || 'https://api.example.com',

  /**
   * Default headers for API requests
   */
  defaultHeaders: {
    'Content-Type': 'application/json'
  },

  /**
   * Get authentication headers
   * @param {string} token - Authentication token
   * @returns {Object} - Headers object with authentication
   */
  getAuthHeaders: (token) => {
    return {
      ...api.defaultHeaders,
      'Authorization': `Bearer ${token}`
    };
  },

  /**
   * Make a GET request
   * @param {string} endpoint - API endpoint
   * @param {Object} options - Request options
   * @returns {Promise} - Promise that resolves to the response data
   */
  get: async (endpoint, options = {}) => {
    const { headers = {}, params = {}, token } = options;
    
    // Build URL with query parameters
    const url = new URL(`${api.baseUrl}${endpoint}`);
    Object.keys(params).forEach(key => {
      url.searchParams.append(key, params[key]);
    });
    
    // Make request
    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: token ? api.getAuthHeaders(token) : { ...api.defaultHeaders, ...headers }
    });
    
    // Handle response
    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }
    
    return await response.json();
  },

  /**
   * Make a POST request
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request data
   * @param {Object} options - Request options
   * @returns {Promise} - Promise that resolves to the response data
   */
  post: async (endpoint, data, options = {}) => {
    const { headers = {}, token } = options;
    
    // Make request
    const response = await fetch(`${api.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: token ? api.getAuthHeaders(token) : { ...api.defaultHeaders, ...headers },
      body: JSON.stringify(data)
    });
    
    // Handle response
    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }
    
    return await response.json();
  },

  /**
   * Make a PUT request
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request data
   * @param {Object} options - Request options
   * @returns {Promise} - Promise that resolves to the response data
   */
  put: async (endpoint, data, options = {}) => {
    const { headers = {}, token } = options;
    
    // Make request
    const response = await fetch(`${api.baseUrl}${endpoint}`, {
      method: 'PUT',
      headers: token ? api.getAuthHeaders(token) : { ...api.defaultHeaders, ...headers },
      body: JSON.stringify(data)
    });
    
    // Handle response
    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }
    
    return await response.json();
  },

  /**
   * Make a PATCH request
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request data
   * @param {Object} options - Request options
   * @returns {Promise} - Promise that resolves to the response data
   */
  patch: async (endpoint, data, options = {}) => {
    const { headers = {}, token } = options;
    
    // Make request
    const response = await fetch(`${api.baseUrl}${endpoint}`, {
      method: 'PATCH',
      headers: token ? api.getAuthHeaders(token) : { ...api.defaultHeaders, ...headers },
      body: JSON.stringify(data)
    });
    
    // Handle response
    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }
    
    return await response.json();
  },

  /**
   * Make a DELETE request
   * @param {string} endpoint - API endpoint
   * @param {Object} options - Request options
   * @returns {Promise} - Promise that resolves to the response data
   */
  delete: async (endpoint, options = {}) => {
    const { headers = {}, token } = options;
    
    // Make request
    const response = await fetch(`${api.baseUrl}${endpoint}`, {
      method: 'DELETE',
      headers: token ? api.getAuthHeaders(token) : { ...api.defaultHeaders, ...headers }
    });
    
    // Handle response
    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }
    
    return await response.json();
  }
};

export default api;

