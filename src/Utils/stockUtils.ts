
export const getStockStatus = (
  currentStock: number,
  minimumStock: number,
): string => {
  if (currentStock === 0) {
    return "Out Stock";
  }

  if (currentStock <= minimumStock) {
    return "Low Stock";
  }

  return "In Stock";
};
