import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import axiosInstance from '../../Services/axiosClient';
import { serviceUrls } from '../../Services/serviceUrls';
import { HomeStockData } from '../../Models/InventoryModel';


const initialState: HomeStockData = {
      id: 0,
  TopImage: '',
  Title: "",
  AvailableQty: 0,
  homeStockLoader: false,
  homeStockData: []
};

export const getAllInventoryList = createAsyncThunk<
  any,
  any,
  {rejectValue: string}
>(
  'getAllInventoryList/fetch',
  async (params, thunkAPI) => {
    try {
      console.log(
        'Base URL ==>',
        axiosInstance.defaults.baseURL,
      );

      console.log(
        'Dashboard Endpoint ==>',
        serviceUrls.Home.getAllInventoryList,
      );

      console.log(
        'Complete API URL ==>',
        `${axiosInstance.defaults.baseURL}${serviceUrls.Home.getAllInventoryList}`,
      );

      const response = await axiosInstance.get(
        serviceUrls.Home.getAllInventoryList,
        {
          params: params,
        },
      );

      console.log('All Inventory Response ==>', response.data);

      return response.data;

    } catch (error: any) {
      console.log(
        'Inventory API Error ==>',
        error?.response?.data || error,
      );

      return thunkAPI.rejectWithValue(
        error?.response?.data?.message ||
        error?.response?.data?.detail ||
        error?.message ||
        'Failed to fetch inventory',
      );
    }
  },
);

const HomeSlice = createSlice({
  name: 'HomeSlice',
  initialState,
  reducers: {
    // setCompanyIdDebt: (state, action: PayloadAction<number>) => {
    //   state.companyIdDebt = action.payload;
    // },
    logout: () => initialState,
  },
  extraReducers: builder => {
    // <=====Pending========>
    builder.addCase(getAllInventoryList.pending, state => {
      state.homeStockLoader = true;
    });
    // <=====Fulfilled========>
    builder.addCase(getAllInventoryList.fulfilled, (state, action) => {
      state.homeStockData = action.payload;
      console.log('homeStockDataFullData==', state.homeStockData);
      state.homeStockLoader = false;
    });

    // <=====Reject========>
    builder.addCase(getAllInventoryList.rejected, state => {
      state.homeStockLoader = true;
    });
  },
});

export const {
} = HomeSlice.actions;

export default HomeSlice.reducer;
