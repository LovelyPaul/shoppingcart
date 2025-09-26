export const calculateSelectedItemsTotal = (cartItems) => {
  if (!Array.isArray(cartItems)) {
    return 0;
  }

  return cartItems
    .filter(item => item.isSelected)
    .reduce((total, item) => total + (item.price * item.quantity), 0);
};

export const calculateShippingFee = (totalAmount) => {
  const FREE_SHIPPING_THRESHOLD = 50000;
  const SHIPPING_FEE = 3000;

  return totalAmount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
};

export const calculateFinalTotal = (selectedItemsTotal, shippingFee) => {
  return selectedItemsTotal + shippingFee;
};

export const formatPrice = (price) => {
  return new Intl.NumberFormat('ko-KR').format(price);
};