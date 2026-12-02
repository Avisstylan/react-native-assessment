import { Alert } from 'react-native';
import axios, {
  InternalAxiosRequestConfig,
} from 'axios';
import { CommonActions } from '@react-navigation/native';

import { getNavigation } from './navigationServices';
import { store } from '../Redux/Store';
import {serviceUrls, BaseURL} from './serviceUrls';


const axiosInstance = axios.create({
  baseURL: BaseURL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ======================================
// TOKEN REFRESH CONFIGURATION
// ======================================

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

let isRefreshing = false;

let failedQueue: {
  resolve: (token: string) => void;
  reject: (error: any) => void;
}[] = [];

const processQueue = (
  error: any,
  token: string | null,
) => {
  failedQueue.forEach(promise => {
    if (error) {
      promise.reject(error);
    } else if (token) {
      promise.resolve(token);
    }
  });

  failedQueue = [];
};

// ======================================
// LOGOUT / NAVIGATION
// ======================================

const logoutUser = () => {
  // Dispatch logout without importing AuthSlice,
  // avoiding an additional circular dependency.
  store.dispatch({
    type: 'AuthSlice/logout',
  });

  const navigation = getNavigation();

  navigation?.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [{ name: 'SignInScreen' }],
    }),
  );
};

// ======================================
// REQUEST INTERCEPTOR
// ======================================

axiosInstance.interceptors.request.use(
  async config => {
    const accessToken = store.getState().AuthSlice.accessToken;

    if (accessToken) {
      config.headers.set(
        'Authorization',
        `Bearer ${accessToken}`,
      );
    }

    config.headers.set('Content-Type', 'application/json');
    config.headers.set('X-Platform', 'mobile');

    return config;
  },

  error => Promise.reject(error),
);

// ======================================
// RESPONSE INTERCEPTOR
// ======================================

axiosInstance.interceptors.response.use(
  response => response,

  async error => {
    const originalRequest =
      error.config as CustomAxiosRequestConfig | undefined;

    const status = error?.response?.status;

    // Request was cancelled
    if (axios.isCancel(error)) {
      return Promise.reject(error);
    }

    // No response or no request configuration
    if (!originalRequest) {
      return Promise.reject(error);
    }

    // Only handle 401 errors
    if (status !== 401) {
      if (status && status >= 500) {
        Alert.alert(
          'Server Error',
          'Something went wrong. Please try again later.',
        );
      }

      return Promise.reject(error);
    }

    // Prevent repeated retries
    if (originalRequest._retry) {
      return Promise.reject(error);
    }

    const state = store.getState().AuthSlice;

    const refreshToken = state.refreshToken;

    // No refresh token available
    if (!refreshToken) {
      logoutUser();
      return Promise.reject(error);
    }

    // ======================================
    // QUEUE MULTIPLE REQUESTS
    // ======================================

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({
          resolve: token => {
            originalRequest.headers.set(
              'Authorization',
              `Bearer ${token}`,
            );

            resolve(axiosInstance(originalRequest));
          },

          reject: err => {
            reject(err);
          },
        });
      });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      // Use axios directly instead of axiosInstance.
      // This prevents the refresh request from
      // triggering the same response interceptor.

      const refreshResponse = await axios.post(
        `${BaseURL}${serviceUrls.Auth.refresh}`,
        {
          refresh_token: refreshToken,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'X-Platform': 'mobile',
          },
        },
      );

      // Adjust these paths to match your API response.
    const newAccessToken =
  refreshResponse.data?.access_token;

const newRefreshToken =
  refreshResponse.data?.refresh_token || refreshToken;

      if (!newAccessToken) {
        throw new Error('Access token not received');
      }

      // Update Redux token state
      store.dispatch({
        type: 'AuthSlice/setAuthTokens',
        payload: {
          accessToken: newAccessToken,
          refreshToken: newRefreshToken,
        },
      });

      // Update default authorization header
      axiosInstance.defaults.headers.common.Authorization =
        `Bearer ${newAccessToken}`;

      // Release all queued requests
      processQueue(null, newAccessToken);

      // Retry the original request
      originalRequest.headers.set(
        'Authorization',
        `Bearer ${newAccessToken}`,
      );

      return axiosInstance(originalRequest);

    } catch (refreshError) {
      processQueue(refreshError, null);

      logoutUser();

      return Promise.reject(refreshError);

    } finally {
      isRefreshing = false;
    }
  },
);

export default axiosInstance;