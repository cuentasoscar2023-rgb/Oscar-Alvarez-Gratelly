import { Product, Category, Order, StoreSettings, FilterState } from '../types';

export async function fetchProducts(filters?: Partial<FilterState>): Promise<Product[]> {
  try {
    const query = new URLSearchParams();
    if (filters?.category && filters.category !== 'all') query.append('category', filters.category);
    if (filters?.brand && filters.brand !== 'all') query.append('brand', filters.brand);
    if (filters?.searchQuery) query.append('search', filters.searchQuery);
    if (filters?.minPrice !== undefined) query.append('minPrice', String(filters.minPrice));
    if (filters?.maxPrice !== undefined) query.append('maxPrice', String(filters.maxPrice));
    if (filters?.inStockOnly) query.append('inStock', 'true');
    if (filters?.onSaleOnly) query.append('onSale', 'true');
    if (filters?.sortBy) query.append('sortBy', filters.sortBy);

    const res = await fetch(`/api/products?${query.toString()}`);
    if (!res.ok) throw new Error('Error al obtener productos');
    return await res.json();
  } catch (err) {
    console.error('Fetch products error:', err);
    throw err;
  }
}

export async function fetchProductById(id: string): Promise<Product> {
  const res = await fetch(`/api/products/${id}`);
  if (!res.ok) throw new Error('Producto no encontrado');
  return await res.json();
}

export async function createProduct(productData: Partial<Product>): Promise<Product> {
  const res = await fetch('/api/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData)
  });
  if (!res.ok) throw new Error('Error al crear producto');
  return await res.json();
}

export async function updateProduct(id: string, productData: Partial<Product>): Promise<Product> {
  const res = await fetch(`/api/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData)
  });
  if (!res.ok) throw new Error('Error al actualizar producto');
  return await res.json();
}

export async function deleteProduct(id: string): Promise<{ success: boolean }> {
  const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Error al eliminar producto');
  return await res.json();
}

export async function fetchCategories(): Promise<Category[]> {
  const res = await fetch('/api/categories');
  if (!res.ok) throw new Error('Error al obtener categorías');
  return await res.json();
}

export async function createCategory(catData: { name: string; description?: string; image?: string }): Promise<Category> {
  const res = await fetch('/api/categories', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(catData)
  });
  if (!res.ok) throw new Error('Error al crear categoría');
  return await res.json();
}

export async function deleteCategory(id: string): Promise<{ success: boolean }> {
  const res = await fetch(`/api/categories/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Error al eliminar categoría');
  return await res.json();
}

export async function createOrder(orderPayload: any): Promise<Order> {
  const res = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderPayload)
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.error || 'Error al procesar el pedido');
  }
  return await res.json();
}

export async function fetchOrders(): Promise<Order[]> {
  const res = await fetch('/api/orders');
  if (!res.ok) throw new Error('Error al obtener pedidos');
  return await res.json();
}

export async function fetchOrderById(id: string): Promise<Order> {
  const res = await fetch(`/api/orders/${id}`);
  if (!res.ok) throw new Error('Pedido no encontrado');
  return await res.json();
}

export async function updateOrderStatus(id: string, status: string): Promise<Order> {
  const res = await fetch(`/api/orders/${id}/status`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
  if (!res.ok) throw new Error('Error al actualizar estado');
  return await res.json();
}

export async function fetchSettings(): Promise<StoreSettings> {
  const res = await fetch('/api/settings');
  if (!res.ok) throw new Error('Error al obtener configuración');
  return await res.json();
}

export async function updateSettings(settings: Partial<StoreSettings>): Promise<StoreSettings> {
  const res = await fetch('/api/settings', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(settings)
  });
  if (!res.ok) throw new Error('Error al actualizar configuración');
  return await res.json();
}
