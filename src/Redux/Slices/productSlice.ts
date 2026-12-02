import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import axiosInstance from '../../Services/axiosClient';
import { serviceUrls } from '../../Services/serviceUrls';
import { CreateProductPayload, ProductViewStockData, UpdateProductPayload } from '../../Models/InventoryModel';


const initialState: ProductViewStockData = {
  id: 0,
  mainImage: 0,
  Title: '',
  SKU: '',
  status: '',
  price: 0,
  category: '',
  description: '',
  currentStock: 0,
  minimumStock: 0,
  productDatas: [],
  ProductListLoader: false,
  productDetailsdata: [],
  productDetailsLoader: false,
  productHistoryData: [],
  productHistoryLoader: false,
  updateProductLoader: false,
  addProductLoader: false
};

export const getAllProductList = createAsyncThunk<
  any,
  any,
  {rejectValue: string}
>(
  'getAllProductList/fetch',
  async (params, thunkAPI) => {
    try {
      console.log(
        'Base URL ==>',
        axiosInstance.defaults.baseURL,
      );

      console.log(
        'Dashboard Endpoint ==>',
        serviceUrls.Product.getAllProductList,
      );

      console.log(
        'Complete API URL ==>',
        `${axiosInstance.defaults.baseURL}${serviceUrls.Product.getAllProductList}`,
      );

      const response = await axiosInstance.get(
        serviceUrls.Product.getAllProductList,
        {
          params: params,
        },
      );

      console.log('All Products Response ==>', response.data);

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
export const getProductDetails = createAsyncThunk<
  any,
  {product_id: number},
  {rejectValue: string}
>(
  'getProductDetails/fetch',
  async (params, thunkAPI) => {
    try {
      const response = await axiosInstance.get(
        serviceUrls.Product.getProductDetails,
        {
          params: params,
        },
      );

      console.log('Product Details Response ==>', response.data);

      return response.data;
    } catch (error: any) {
      console.log(
        'Product Details API Error ==>',
        error?.response?.data || error,
      );

      return thunkAPI.rejectWithValue(
        error?.response?.data?.message ||
          error?.response?.data?.detail ||
          error?.message ||
          'Failed to fetch product details',
      );
    }
  },
);
export const getProductHistory = createAsyncThunk<
  any,
  {
    product_id: number;
    skip?: number;
    limit?: number;
  },
  {rejectValue: string}
>(
  'getProductHistory/fetch',
  async ({product_id, skip = 0, limit = 100}, thunkAPI) => {
    try {
      const response = await axiosInstance.get(
        `${serviceUrls.Product.getProductHistory}/${product_id}/adjustments`,
        {
          params: {
            skip,
            limit,
          },
        },
      );

      console.log('ProductHistory Response ==>', response.data);

      return response.data;
    } catch (error: any) {
      console.log(
        'ProductHistory API Error ==>',
        error?.response?.data || error,
      );

      return thunkAPI.rejectWithValue(
        error?.response?.data?.message ||
          error?.response?.data?.detail ||
          error?.message ||
          'Failed to fetch product history',
      );
    }
  },
);
export const deleteProduct = createAsyncThunk<
  any,
  {product_id: number},
  {rejectValue: string}
>(
  'deleteProduct/fetch',
  async ({product_id}, thunkAPI) => {
    try {
      const response = await axiosInstance.delete(
        `${serviceUrls.Product.deleteProduct}/${product_id}`,
      );

      console.log('Delete Product Response ==>', response.data);

      return response.data;
    } catch (error: any) {
      console.log(
        'Delete Product API Error ==>',
        error?.response?.data || error,
      );

      return thunkAPI.rejectWithValue(
        error?.response?.data?.message ||
          error?.response?.data?.detail ||
          error?.message ||
          'Failed to delete product',
      );
    }
  },
);


export const updateProduct = createAsyncThunk<
  any,
  UpdateProductPayload,
  { rejectValue: string }
>(
  'product/updateProduct',
  async ({ product_id, data }, thunkAPI) => {
    try {
      const response = await axiosInstance.put(
         `${serviceUrls.Product.deleteProduct}/${product_id}`,
        data,
      );

      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error?.response?.data?.detail ||
        error?.response?.data?.message ||
        error?.message ||
        'Failed to update product',
      );
    }
  },
);

export const addProduct = createAsyncThunk<
  any,
  CreateProductPayload,
  { rejectValue: string }
>(
  'product/addProduct',
  async (data, thunkAPI) => {
    try {
      const response = await axiosInstance.post(
        serviceUrls.Product.addProduct,
        data,
      );

      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error?.response?.data?.detail ||
          error?.response?.data?.message ||
          error?.message ||
          'Failed to create product',
      );
    }
  },
);


const productSlice = createSlice({
  name: 'productSlice',
  initialState,
  reducers: {
    // setCompanyIdDebt: (state, action: PayloadAction<number>) => {
    //   state.companyIdDebt = action.payload;
    // },
    logout: () => initialState,
  },
extraReducers: builder => {
  // Pending
  builder.addCase(getAllProductList.pending, state => {
    state.ProductListLoader = true;
  });

  builder.addCase(getProductDetails.pending, state => {
    state.productDetailsLoader = true;
    state.productDetailsdata = null;
  });

  builder.addCase(getProductHistory.pending, state => {
    state.productHistoryLoader = true;
  });

  builder.addCase(updateProduct.pending, state => {
    state.updateProductLoader = true;
  });
  builder.addCase(addProduct.pending, state => {
  state.addProductLoader = true;
});

  // Fulfilled
  builder.addCase(getAllProductList.fulfilled, (state, action) => {
    state.ProductListLoader = false;
    state.productDatas = action.payload?.items ?? [];
  });

  builder.addCase(getProductDetails.fulfilled, (state, action) => {
    state.productDetailsLoader = false;

    state.productDetailsdata =
      action.payload?.items?.find(
        (item: any) => item.id === action.meta.arg.product_id,
      ) ?? null;

    state.currentStock = state.productDetailsdata?.stock ?? 0;
  });

  builder.addCase(getProductHistory.fulfilled, (state, action) => {
    state.productHistoryLoader = false;
    state.productHistoryData = action.payload ?? [];

    // Do not update currentStock from history data.
  });

  builder.addCase(updateProduct.fulfilled, (state, action) => {
    state.updateProductLoader = false;

    const { product_id, data } = action.meta.arg;

    const updatedProduct = {
      ...(state.productDetailsdata ?? {}),
      ...data,
      id: product_id,
    };

    state.productDetailsdata = updatedProduct;

    state.productDatas = state.productDatas.map((item: any) =>
      item.id === product_id
        ? { ...item, ...updatedProduct }
        : item,
    );

    state.currentStock = data.stock;
  });

  builder.addCase(addProduct.fulfilled, state => {
  state.addProductLoader = false;
});

  // Rejected
  builder.addCase(getAllProductList.rejected, state => {
    state.ProductListLoader = false;
  });

  builder.addCase(getProductDetails.rejected, state => {
    state.productDetailsLoader = false;
  });

  builder.addCase(getProductHistory.rejected, state => {
    state.productHistoryLoader = false;
  });

  builder.addCase(updateProduct.rejected, state => {
    state.updateProductLoader = false;
  });
  builder.addCase(addProduct.rejected, state => {
  state.addProductLoader = false;
});
},
});

export const {
} = productSlice.actions;

export default productSlice.reducer;
