
export interface Product {
  id: string;
  name: string;
  sku: string;
  description: string;
  category: string;
  sellingPrice: number;
  currentStock: number;
  minimumStock: number;
  createdAt: string;
  updatedAt: string;
  
}

export type StockStatus =
  | 'IN_STOCK'
  | 'LOW_STOCK'
  | 'OUT_OF_STOCK';

export type ProductFormData = Omit<
  Product,
  'id' | 'createdAt' | 'updatedAt'
>;
