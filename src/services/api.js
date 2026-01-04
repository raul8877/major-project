import axios from 'axios';

// Base API URL - Update this to your backend URL
const BASE_URL = process.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('authToken');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// ==================== MANUFACTURER APIs ====================

/**
 * Manufacturer registration
 * @param {Object} userData - { companyName, email, password, contactPerson, phone, address }
 * @returns {Promise} - Returns { message, userId }
 */
export const manufacturerRegister = async (userData) => {
  const response = await apiClient.post('/manufacturer/register', userData);
  return response.data;
};

/**
 * Manufacturer login
 * @param {Object} credentials - { email, password } or { walletAddress, password }
 * @returns {Promise} - Returns { token, user }
 */
export const manufacturerLogin = async (credentials) => {
  const response = await apiClient.post('/manufacturer/login', credentials);
  return response.data;
};

/**
 * Create new product (Frontend sends raw data only, backend handles hashing & signing)
 * @param {Object} productData - { name, batchNumber, manufacturingDate, qualityStatus }
 * @returns {Promise} - Returns { productId, qrCode, productHash, signature }
 */
export const createProduct = async (productData) => {
  const response = await apiClient.post('/product/create', productData);
  return response.data;
};

/**
 * Get manufacturer's products
 * @returns {Promise} - Returns array of products
 */
export const getManufacturerProducts = async () => {
  const response = await apiClient.get('/manufacturer/products');
  return response.data;
};

/**
 * Get specific product details
 * @param {string} productId
 * @returns {Promise} - Returns product details with QR code
 */
export const getProductDetails = async (productId) => {
  const response = await apiClient.get(`/product/${productId}`);
  return response.data;
};

// ==================== DISTRIBUTOR APIs ====================

/**
 * Distributor registration
 * @param {Object} userData - { businessName, email, password, contactPerson, phone, address, licenseNumber }
 * @returns {Promise} - Returns { message, userId }
 */
export const distributorRegister = async (userData) => {
  const response = await apiClient.post('/distributor/register', userData);
  return response.data;
};

/**
 * Distributor login
 * @param {Object} credentials - { email, password } or { walletAddress, password }
 * @returns {Promise} - Returns { token, user }
 */
export const distributorLogin = async (credentials) => {
  const response = await apiClient.post('/distributor/login', credentials);
  return response.data;
};

/**
 * Transfer product ownership (Backend handles blockchain transaction)
 * @param {Object} transferData - { productId, fromAddress, toAddress }
 * @returns {Promise} - Returns { success, transactionHash, newOwner }
 */
export const transferOwnership = async (transferData) => {
  const response = await apiClient.post('/product/transfer', transferData);
  return response.data;
};

/**
 * Get product ownership history
 * @param {string} productId
 * @returns {Promise} - Returns array of ownership transfers with timestamps
 */
export const getProductHistory = async (productId) => {
  const response = await apiClient.get(`/product/history/${productId}`);
  return response.data;
};

/**
 * Get distributor's products
 * @returns {Promise} - Returns array of products
 */
export const getDistributorProducts = async () => {
  const response = await apiClient.get('/distributor/products');
  return response.data;
};

// ==================== CUSTOMER APIs ====================

/**
 * Verify product authenticity (No login required)
 * @param {string} productId - Product ID from QR code
 * @returns {Promise} - Returns { isGenuine, product, manufacturer, owner, history }
 */
export const verifyProduct = async (productId) => {
  const response = await apiClient.get(`/product/verify?productId=${productId}`);
  return response.data;
};

/**
 * Verify product with full QR data (including hash and signature)
 * @param {Object} qrData - { productId, productHash, manufacturerSignature }
 * @returns {Promise} - Returns verification result
 */
export const verifyProductWithQR = async (qrData) => {
  const response = await apiClient.post('/product/verify-qr', qrData);
  return response.data;
};

// ==================== ANALYTICS APIs ====================

/**
 * Get manufacturer analytics
 * @returns {Promise} - Returns { totalProducts, monthlySales, defectRate, etc }
 */
export const getManufacturerAnalytics = async () => {
  const response = await apiClient.get('/manufacturer/analytics');
  return response.data;
};

/**
 * Get distributor analytics
 * @returns {Promise}
 */
export const getDistributorAnalytics = async () => {
  const response = await apiClient.get('/distributor/analytics');
  return response.data;
};

export default apiClient;
