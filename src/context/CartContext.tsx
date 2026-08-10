import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem } from '../types';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, size: string, color: string, quantity: number) => { success: boolean; message: string };
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, newQty: number) => void;
  clearCart: () => void;
  subtotal: number;
  totalItemsCount: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'vahn_cart_items_v1';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (e) {
      console.error('Error saving cart to localStorage:', e);
    }
  }, [cartItems]);

  const addToCart = (product: Product, size: string, color: string, quantity: number) => {
    if (!size || !color) {
      return { success: false, message: 'Por favor selecciona talla y color obligatoriamente.' };
    }

    const variantKey = `${size}_${color}`;
    const maxStock = product.variantStock[variantKey] ?? 0;

    if (maxStock <= 0) {
      return { success: false, message: `La combinación Talla ${size} - Color ${color} está agotada.` };
    }

    const itemId = `${product.id}_${size}_${color}`;
    const existingIndex = cartItems.findIndex(item => item.id === itemId);

    if (existingIndex > -1) {
      const currentQty = cartItems[existingIndex].quantity;
      const wantedQty = currentQty + quantity;

      if (wantedQty > maxStock) {
        return {
          success: false,
          message: `Stock máximo alcanzado (${maxStock} disponibles para ${size} / ${color}).`
        };
      }

      const updated = [...cartItems];
      updated[existingIndex].quantity = wantedQty;
      setCartItems(updated);
    } else {
      if (quantity > maxStock) {
        return {
          success: false,
          message: `Solo hay ${maxStock} unidades disponibles en talla ${size} / ${color}.`
        };
      }

      const newItem: CartItem = {
        id: itemId,
        productId: product.id,
        product,
        size,
        color,
        quantity,
        price: product.price
      };
      setCartItems(prev => [...prev, newItem]);
    }

    return { success: true, message: `¡${product.name} (${size} / ${color}) agregado al carrito!` };
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(id);
      return;
    }

    setCartItems(prev =>
      prev.map(item => {
        if (item.id === id) {
          const variantKey = `${item.size}_${item.color}`;
          const maxStock = item.product.variantStock[variantKey] ?? 999;
          const validQty = Math.min(newQty, maxStock);
          return { ...item, quantity: validQty };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        subtotal,
        totalItemsCount,
        isCartOpen,
        setIsCartOpen
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
