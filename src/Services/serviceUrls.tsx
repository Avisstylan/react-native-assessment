
import {API_BASE_URL} from '@env';

console.log('API BASE URL:', API_BASE_URL);

export const serviceUrls = {
  Auth: {
    register: 'api/auth/register',
    login: 'api/auth/login',
  },
  Home: {
    getAllInventoryList: 'api/dashboard',
  },
  Product: {
    getAllProductList: 'api/products',
    getProductDetails: 'api/products',
    getProductHistory: 'api/products',
    deleteProduct: 'api/products',
    addProduct: 'api/products'
  }
};

export const BaseURL = API_BASE_URL;