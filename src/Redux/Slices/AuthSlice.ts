
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

import axiosInstance from '../../Services/axiosClient';
import {
  authDatas,
  RegisterPayload,
  LoginPayload,
} from '../../Models/AuthModal';
import { serviceUrls } from '../../Services/serviceUrls';

const initialState: authDatas = {
  userName: '',
  emailId: '',
  password: '',
  confrimPassword: '',
  userData: [],
  singupLoader: false,
  signinLoader: false,
  error: null,
  accessToken: null,
refreshToken: null,
isLoggedIn: false
};

// ================= REGISTER API =================

export const RegisterUSer = createAsyncThunk<
  any,
  RegisterPayload,
  { rejectValue: string }
>(
  'auth/RegisterUSer',
  async (payload, thunkAPI) => {
    try {
      const data = {
        email: payload.emailId,
        password: payload.password,
        full_name: payload.userName,
      };
      console.log("data==>", data);
      

      const response = await axiosInstance.post(
        serviceUrls.Auth.register,
        data,
      );

      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message ||
        error?.message ||
        'Registration failed',
      );
    }
  },
);

// ================= LOGIN API =================

export const LoginUser = createAsyncThunk<
  any,
  LoginPayload,
  { rejectValue: string }
>(
  'auth/LoginUser',
  async (payload, thunkAPI) => {
    try {
      const data = {
        email: payload.emailId,
        password: payload.password,
      };

      console.log('Signin Data ==>', data);

      console.log(
        'Base URL ==>',
        axiosInstance.defaults.baseURL,
      );

      console.log(
        'Login Endpoint ==>',
        serviceUrls.Auth.login,
      );

      console.log(
        'Complete API URL ==>',
        `${axiosInstance.defaults.baseURL}${serviceUrls.Auth.login}`,
      );

      const response = await axiosInstance.post(
        serviceUrls.Auth.login,
        data,
      );

      console.log('Login Response ==>', response.data);

      return response.data;

    } catch (error: any) {
      console.log('Login Error ==>', error?.response?.data || error);

      return thunkAPI.rejectWithValue(
        error?.response?.data?.message ||
        error?.message ||
        'Login failed',
      );
    }
  },
);

// ================= AUTH SLICE =================

const AuthSlice = createSlice({
  name: 'AuthSlice',
  initialState,

  reducers: {
    setUserName: (state, action: PayloadAction<string>) => {
      state.userName = action.payload;
    },

    setEmailId: (state, action: PayloadAction<string>) => {
      state.emailId = action.payload;
    },

    setPassword: (state, action: PayloadAction<string>) => {
      state.password = action.payload;
    },

    setConfirmPassword: (state, action: PayloadAction<string>) => {
      state.confrimPassword = action.payload;
    },
    setLogout: (state, action: PayloadAction<boolean>) => {
      state.isLoggedIn = action.payload;
    },

    resetAuthForm: () => initialState,

    clearAuthError: state => {
      state.error = null;
    },
    clearAuthFields: state => {
  state.userName = '';
  state.emailId = '';
  state.password = '';
  state.confrimPassword = '';
  state.error = null;
},
setAuthTokens: (
  state,
  action: PayloadAction<{
    accessToken: string;
    refreshToken: string;
  }>,
) => {
  state.accessToken = action.payload.accessToken;
  state.refreshToken = action.payload.refreshToken;
},

    logout: () => initialState,
  },

  extraReducers: builder => {

    // REGISTER PENDING
    builder.addCase(RegisterUSer.pending, state => {
      state.singupLoader = true;
      state.error = null;
    });

    // REGISTER SUCCESS
    builder.addCase(RegisterUSer.fulfilled, (state, action) => {
      state.singupLoader = false;
      state.userData = action.payload?.result || [];
    });

    // REGISTER FAILED
    builder.addCase(RegisterUSer.rejected, (state, action) => {
      state.singupLoader = false;
      state.error = action.payload || 'Registration failed';
    });

    // LOGIN PENDING
    builder.addCase(LoginUser.pending, state => {
      state.signinLoader = true;
      state.error = null;
    });

    // LOGIN SUCCESS
builder.addCase(LoginUser.fulfilled, (state, action) => {
  state.signinLoader = false;

  state.accessToken = action.payload?.access_token;
  state.refreshToken = action.payload?.refresh_token;

  state.userData = action.payload?.user || [];

  state.isLoggedIn = true;

  console.log(
    'Access Token Available ==>',
    !!state.accessToken,
  );

  console.log(
    'Refresh Token Available ==>',
    !!state.refreshToken,
  );
});

    // LOGIN FAILED
    builder.addCase(LoginUser.rejected, (state, action) => {
      state.signinLoader = false;
      state.error = action.payload || 'Login failed';
    });
  },
});

export const {
  setUserName,
  setEmailId,
  setPassword,
  setConfirmPassword,
  resetAuthForm,
  clearAuthError,
  logout,
  clearAuthFields,
  setAuthTokens,
  setLogout
} = AuthSlice.actions;

export default AuthSlice.reducer;
