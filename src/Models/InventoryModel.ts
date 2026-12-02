import { ImageSourcePropType } from "react-native";

export type AdjustmentType = 'ADD' | 'REMOVE';

export interface InventoryAdjustment {
  id: string;
  productId: string;
  type: AdjustmentType;
  quantity: number;
  previousStock: number;
  resultingStock: number;
  reason: string;
  createdAt: string;
}

export interface InventoryAdjustmentRequest {
  type: AdjustmentType;
  quantity: number;
  reason: string;
}
export interface HomeStockData {
  id: number,
  TopImage: any;
  Title: string;
  AvailableQty: number;
  homeStockLoader: boolean;
  homeStockData: any
}
export interface RecntViewStockData {
  mainImage: ImageSourcePropType;
  Title: string;    
  SKU: string;
  status: string,
  id: number
}
export interface ProductViewStockData {
  id: number;
  mainImage: ImageSourcePropType;
  Title: string;
  SKU: string;
  status: string;
  price: number;
  category: string;
  description: string;
  currentStock: number;
  minimumStock: number;
  productDatas: any;
  ProductListLoader: boolean;
  productDetailsdata: any;
  productDetailsLoader: boolean;
  productHistoryData: any;
  productHistoryLoader: boolean
  updateProductLoader: boolean,
  addProductLoader: boolean,
}
export interface StockHistoryData {
  id: number;
  productId: number;
  status: 'StockAdded' | 'StockRemoved' | 'StockAdjusted';
  updatedQty: number;
  prevQty: number;
  currentQty: number;
  date: string;
  time: string;
  remarks?: string;
}
export interface UpdateProductPayload {
  product_id: number;
  data: {
    name: string;
    sku: string;
    description: string;
    category: string;
    price: number;
    image_url: string;
    stock: number;
    min_stock: number;
  };
}
export interface CreateProductPayload {
  product_id: number;
  data: {
    name: string;
    sku: string;
    description: string;
    category: string;
    price: number;
    image_url: string;
    stock: number;
    min_stock: number;
  };
}
