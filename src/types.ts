export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  category: string;
  brand: string;
  mainImage: string;
  additionalImages: string[];
  sizes: string[];
  colors: ColorOption[];
  variantStock: Record<string, number>; // Key e.g. "L_Negro" => count
  isFeatured?: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  createdAt: string;
}

export interface CartItem {
  id: string; // unique `${productId}_${size}_${color}`
  productId: string;
  product: Product;
  size: string;
  color: string;
  quantity: number;
  price: number;
}

export interface CustomerInfo {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  notes?: string;
}

export type ShippingMethodId = 'standard' | 'express' | 'pickup';

export interface ShippingMethod {
  id: ShippingMethodId;
  name: string;
  price: number;
  estimatedTime: string;
}

export type PaymentMethod = 'whatsapp_cod' | 'bank_transfer' | 'stripe';

export type OrderStatus = 'Pending' | 'Confirmed' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customer: CustomerInfo;
  items: CartItem[];
  shippingMethod: ShippingMethod;
  paymentMethod: PaymentMethod;
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
  status: OrderStatus;
  whatsappUrl?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
}

export interface FilterState {
  category: string;
  size: string;
  color: string;
  minPrice: number;
  maxPrice: number;
  brand: string;
  inStockOnly: boolean;
  onSaleOnly: boolean;
  searchQuery: string;
  sortBy: 'newest' | 'price-asc' | 'price-desc' | 'best-selling';
}

export interface StoreSettings {
  whatsappPhone: string;
  storeName: string;
  currency: string;
  freeShippingThreshold: number;
  bankTransferDetails: {
    bankName: string;
    accountNumber: string;
    cci: string;
    holderName: string;
  };
}
