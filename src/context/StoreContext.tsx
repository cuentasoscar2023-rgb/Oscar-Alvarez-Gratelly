import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Product, Category, StoreSettings, FilterState, Order } from '../types';
import * as api from '../services/api';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_SETTINGS } from '../data/initialProducts';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface StoreContextType {
  products: Product[];
  categories: Category[];
  settings: StoreSettings;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  selectedProductForDetail: Product | null;
  setSelectedProductForDetail: (p: Product | null) => void;
  activeView: 'shop' | 'checkout' | 'order-confirmation' | 'admin';
  setActiveView: (view: 'shop' | 'checkout' | 'order-confirmation' | 'admin') => void;
  currentOrder: Order | null;
  setCurrentOrder: (o: Order | null) => void;
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  isLoadingProducts: boolean;
  refreshProducts: () => Promise<void>;
  refreshCategories: () => Promise<void>;
  refreshSettings: () => Promise<void>;
  orders: Order[];
  refreshOrders: () => Promise<void>;
}

const defaultFilters: FilterState = {
  category: 'all',
  size: 'all',
  color: 'all',
  minPrice: 0,
  maxPrice: 300,
  brand: 'all',
  inStockOnly: false,
  onSaleOnly: false,
  searchQuery: '',
  sortBy: 'newest'
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [settings, setSettings] = useState<StoreSettings>(INITIAL_SETTINGS);
  const [orders, setOrders] = useState<Order[]>([]);

  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [selectedProductForDetail, setSelectedProductForDetail] = useState<Product | null>(null);
  const [activeView, setActiveView] = useState<'shop' | 'checkout' | 'order-confirmation' | 'admin'>('shop');
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState<boolean>(false);

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  const refreshProducts = useCallback(async () => {
    setIsLoadingProducts(true);
    try {
      const data = await api.fetchProducts(filters);
      setProducts(data);
    } catch (err) {
      console.error('Error fetching products from API, using cached state:', err);
    } finally {
      setIsLoadingProducts(false);
    }
  }, [filters]);

  const refreshCategories = useCallback(async () => {
    try {
      const data = await api.fetchCategories();
      setCategories(data);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  }, []);

  const refreshSettings = useCallback(async () => {
    try {
      const data = await api.fetchSettings();
      setSettings(data);
    } catch (err) {
      console.error('Error fetching settings:', err);
    }
  }, []);

  const refreshOrders = useCallback(async () => {
    try {
      const data = await api.fetchOrders();
      setOrders(data);
    } catch (err) {
      console.error('Error fetching orders:', err);
    }
  }, []);

  // Initial load
  useEffect(() => {
    refreshProducts();
    refreshCategories();
    refreshSettings();
    refreshOrders();
  }, [refreshProducts, refreshCategories, refreshSettings, refreshOrders]);

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        settings,
        filters,
        setFilters,
        selectedProductForDetail,
        setSelectedProductForDetail,
        activeView,
        setActiveView,
        currentOrder,
        setCurrentOrder,
        toasts,
        showToast,
        isLoadingProducts,
        refreshProducts,
        refreshCategories,
        refreshSettings,
        orders,
        refreshOrders
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
};
