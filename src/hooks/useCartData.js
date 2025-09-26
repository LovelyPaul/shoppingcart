import { useState, useEffect } from 'react';
import LocalStorageService from '../services/localStorageService';
import {
  calculateSelectedItemsTotal,
  calculateShippingFee,
  calculateFinalTotal
} from '../utils/cartUtils';

const CART_STORAGE_KEY = 'cartItems';

const dummyCartData = [
  {
    id: 1,
    name: '아이폰 15 Pro',
    price: 1500000,
    quantity: 1,
    isSelected: true,
    image: 'https://dummyimage.com/200x200/e0e0e0/666666.png&text=iPhone+15'
  },
  {
    id: 2,
    name: '갤럭시 S24',
    price: 1200000,
    quantity: 2,
    isSelected: false,
    image: 'https://dummyimage.com/200x200/d0d0d0/666666.png&text=Galaxy+S24'
  },
  {
    id: 3,
    name: 'AirPods Pro',
    price: 350000,
    quantity: 1,
    isSelected: true,
    image: 'https://dummyimage.com/200x200/c0c0c0/666666.png&text=AirPods+Pro'
  }
];

const useCartData = () => {
  const [cartItems, setCartItems] = useState([]);

  const loadCartItems = () => {
    try {
      const storedData = LocalStorageService.getItem(CART_STORAGE_KEY);

      if (storedData) {
        const parsedData = JSON.parse(storedData);
        setCartItems(parsedData);
      } else {
        setCartItems(dummyCartData);
        LocalStorageService.setItem(CART_STORAGE_KEY, JSON.stringify(dummyCartData));
      }
    } catch (error) {
      console.error('Error loading cart data:', error);
      setCartItems(dummyCartData);
      LocalStorageService.setItem(CART_STORAGE_KEY, JSON.stringify(dummyCartData));
    }
  };

  const saveCartItems = (items) => {
    LocalStorageService.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  };

  const updateItemQuantity = (itemId, change) => {
    setCartItems(prevItems => {
      const updatedItems = prevItems.map(item => {
        if (item.id === itemId) {
          const newQuantity = Math.max(1, item.quantity + change);
          return { ...item, quantity: newQuantity };
        }
        return item;
      });
      saveCartItems(updatedItems);
      return updatedItems;
    });
  };

  const toggleItemSelection = (itemId) => {
    setCartItems(prevItems => {
      const updatedItems = prevItems.map(item => {
        if (item.id === itemId) {
          return { ...item, isSelected: !item.isSelected };
        }
        return item;
      });
      saveCartItems(updatedItems);
      return updatedItems;
    });
  };

  const toggleAllItemsSelection = (selectAll) => {
    setCartItems(prevItems => {
      const updatedItems = prevItems.map(item => ({
        ...item,
        isSelected: selectAll
      }));
      saveCartItems(updatedItems);
      return updatedItems;
    });
  };

  const calculateTotalAmounts = () => {
    const selectedItemsTotal = calculateSelectedItemsTotal(cartItems);
    const shippingFee = calculateShippingFee(selectedItemsTotal);
    const finalTotal = calculateFinalTotal(selectedItemsTotal, shippingFee);

    return {
      selectedItemsTotal,
      shippingFee,
      finalTotal
    };
  };

  const isAllSelected = cartItems.length > 0 && cartItems.every(item => item.isSelected);
  const hasSelectedItems = cartItems.some(item => item.isSelected);

  useEffect(() => {
    loadCartItems();
  }, []);

  return {
    cartItems,
    updateItemQuantity,
    toggleItemSelection,
    toggleAllItemsSelection,
    calculateTotalAmounts,
    isAllSelected,
    hasSelectedItems
  };
};

export default useCartData;