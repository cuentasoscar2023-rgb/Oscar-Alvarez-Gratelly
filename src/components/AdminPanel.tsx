import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product, Order, OrderStatus, ColorOption } from '../types';
import * as api from '../services/api';
import {
  ShieldCheck, Package, ShoppingBag, DollarSign, AlertTriangle, Plus, Trash2, Edit, Check, Search, Filter, Phone, RefreshCw, Settings, Layers, MessageSquare
} from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const {
    products,
    categories,
    orders,
    settings,
    refreshProducts,
    refreshCategories,
    refreshOrders,
    refreshSettings,
    showToast,
    setActiveView
  } = useStore();

  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'categories' | 'orders' | 'settings'>('dashboard');

  // Search & Filter for Orders
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');

  // Search & Filter for Products
  const [productSearch, setProductSearch] = useState('');

  // Modals state
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State for Product Add/Edit
  const [productForm, setProductForm] = useState({
    name: '',
    sku: '',
    description: '',
    price: 0,
    originalPrice: 0,
    category: 'Polos / T-Shirts',
    brand: 'BRACHO Essential',
    mainImage: '',
    additionalImagesStr: '',
    sizesStr: 'S, M, L, XL',
    colorsStr: 'Negro:#111111, Blanco:#FFFFFF, Azul Marino:#0B1E36',
    isFeatured: false,
    isNew: true,
    isBestSeller: false
  });

  const [variantStockMatrix, setVariantStockMatrix] = useState<Record<string, number>>({});

  // Category Modal
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [newCatImage, setNewCatImage] = useState('');

  // Settings State
  const [settingsForm, setSettingsForm] = useState(settings);

  // Stats Calculations
  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);
  const totalOrdersCount = orders.length;
  const totalProductsCount = products.length;

  const lowStockVariants = products.flatMap(p =>
    Object.entries(p.variantStock || {})
      .filter(([_, stock]) => Number(stock) <= 2)
      .map(([vKey, stock]) => ({
        productName: p.name,
        sku: p.sku,
        variantKey: vKey,
        stock: Number(stock)
      }))
  );

  // Filtered Orders
  const filteredOrders = orders.filter(o => {
    const matchesSearch =
      o.orderNumber.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customer.fullName.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customer.phone.includes(orderSearch);

    const matchesStatus = orderStatusFilter === 'all' || o.status === orderStatusFilter;

    return matchesSearch && matchesStatus;
  });

  // Filtered Products
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.sku.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  // Open Add Product
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    const defaultForm = {
      name: '',
      sku: `BRACHO-${Math.floor(1000 + Math.random() * 9000)}`,
      description: '',
      price: 49.90,
      originalPrice: 0,
      category: categories[0]?.name || 'Polos / T-Shirts',
      brand: 'BRACHO Essential',
      mainImage: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
      additionalImagesStr: '',
      sizesStr: 'S, M, L, XL',
      colorsStr: 'Negro:#111111, Blanco:#FFFFFF, Azul Marino:#0B1E36',
      isFeatured: false,
      isNew: true,
      isBestSeller: false
    };
    setProductForm(defaultForm);

    // Build default matrix
    const sizes = ['S', 'M', 'L', 'XL'];
    const colors = ['Negro', 'Blanco', 'Azul Marino'];
    const initialMatrix: Record<string, number> = {};
    sizes.forEach(s => {
      colors.forEach(c => {
        initialMatrix[`${s}_${c}`] = 5;
      });
    });
    setVariantStockMatrix(initialMatrix);
    setIsProductModalOpen(true);
  };

  // Open Edit Product
  const handleOpenEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setProductForm({
      name: prod.name,
      sku: prod.sku,
      description: prod.description,
      price: prod.price,
      originalPrice: prod.originalPrice || 0,
      category: prod.category,
      brand: prod.brand,
      mainImage: prod.mainImage,
      additionalImagesStr: prod.additionalImages?.join(', ') || '',
      sizesStr: prod.sizes.join(', '),
      colorsStr: prod.colors.map(c => `${c.name}:${c.hex}`).join(', '),
      isFeatured: prod.isFeatured || false,
      isNew: prod.isNew || false,
      isBestSeller: prod.isBestSeller || false
    });
    setVariantStockMatrix(prod.variantStock || {});
    setIsProductModalOpen(true);
  };

  // Save Product
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const parsedSizes = productForm.sizesStr.split(',').map(s => s.trim()).filter(Boolean);
      const parsedColors: ColorOption[] = productForm.colorsStr.split(',').map(cStr => {
        const [name, hex] = cStr.split(':');
        return { name: name?.trim() || 'Negro', hex: hex?.trim() || '#111111' };
      }).filter(Boolean);

      const addImgs = productForm.additionalImagesStr.split(',').map(i => i.trim()).filter(Boolean);

      const productData = {
        name: productForm.name,
        sku: productForm.sku,
        description: productForm.description,
        price: Number(productForm.price),
        originalPrice: Number(productForm.originalPrice) > 0 ? Number(productForm.originalPrice) : undefined,
        discountPercentage: Number(productForm.originalPrice) > Number(productForm.price)
          ? Math.round(((Number(productForm.originalPrice) - Number(productForm.price)) / Number(productForm.originalPrice)) * 100)
          : undefined,
        category: productForm.category,
        brand: productForm.brand,
        mainImage: productForm.mainImage,
        additionalImages: addImgs,
        sizes: parsedSizes,
        colors: parsedColors,
        variantStock: variantStockMatrix,
        isFeatured: productForm.isFeatured,
        isNew: productForm.isNew,
        isBestSeller: productForm.isBestSeller
      };

      if (editingProduct) {
        await api.updateProduct(editingProduct.id, productData);
        showToast('Producto actualizado correctamente', 'success');
      } else {
        await api.createProduct(productData);
        showToast('Nuevo producto creado exitosamente', 'success');
      }

      setIsProductModalOpen(false);
      await refreshProducts();
    } catch (err: any) {
      console.error(err);
      showToast(err.message || 'Error al guardar producto', 'error');
    }
  };

  // Delete Product
  const handleDeleteProduct = async (id: string, name: string) => {
    if (window.confirm(`¿Estás seguro de eliminar el producto "${name}"?`)) {
      try {
        await api.deleteProduct(id);
        showToast('Producto eliminado', 'info');
        await refreshProducts();
      } catch (err) {
        showToast('Error al eliminar producto', 'error');
      }
    }
  };

  // Add Category
  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    try {
      await api.createCategory({ name: newCatName, description: newCatDesc, image: newCatImage });
      showToast('Categoría creada exitosamente', 'success');
      setNewCatName('');
      setNewCatDesc('');
      setNewCatImage('');
      setIsCategoryModalOpen(false);
      await refreshCategories();
    } catch (err) {
      showToast('Error al crear categoría', 'error');
    }
  };

  // Update Order Status
  const handleUpdateOrderStatus = async (orderId: string, status: OrderStatus) => {
    try {
      await api.updateOrderStatus(orderId, status);
      showToast(`Estado del pedido actualizado a: ${status}`, 'success');
      await refreshOrders();
    } catch (err) {
      showToast('Error al cambiar estado del pedido', 'error');
    }
  };

  // Save Settings
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.updateSettings(settingsForm);
      showToast('Configuración guardada correctamente', 'success');
      await refreshSettings();
    } catch (err) {
      showToast('Error al guardar configuración', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-amber-500 text-zinc-950 font-black shadow-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white font-serif">Panel de Administración</h1>
              <p className="text-xs text-zinc-400">Gestión integral de catálogo, variantes de stock, pedidos y configuración.</p>
            </div>
          </div>

          <button
            onClick={() => setActiveView('shop')}
            className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 transition"
          >
            <ShoppingBag className="w-4 h-4 text-amber-400" />
            <span>Volver a la Tienda</span>
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-zinc-800 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'dashboard' ? 'bg-amber-500 text-zinc-950 shadow-md' : 'bg-zinc-900 text-zinc-400 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Resumen Dashboard</span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'products' ? 'bg-amber-500 text-zinc-950 shadow-md' : 'bg-zinc-900 text-zinc-400 hover:text-white'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Productos ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'orders' ? 'bg-amber-500 text-zinc-950 shadow-md' : 'bg-zinc-900 text-zinc-400 hover:text-white'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Pedidos ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('categories')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'categories' ? 'bg-amber-500 text-zinc-950 shadow-md' : 'bg-zinc-900 text-zinc-400 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Categorías ({categories.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'settings' ? 'bg-amber-500 text-zinc-950 shadow-md' : 'bg-zinc-900 text-zinc-400 hover:text-white'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Ajustes Tienda</span>
          </button>
        </div>

        {/* TAB 1: DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-2 shadow-lg">
                <div className="flex items-center justify-between text-zinc-400 text-xs font-bold">
                  <span>Ventas Totales</span>
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-black font-mono text-white">
                  {settings.currency}{totalRevenue.toFixed(2)}
                </div>
                <div className="text-[10px] text-zinc-500">De {totalOrdersCount} pedidos registrados</div>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-2 shadow-lg">
                <div className="flex items-center justify-between text-zinc-400 text-xs font-bold">
                  <span>Pedidos Totales</span>
                  <ShoppingBag className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-black font-mono text-white">{totalOrdersCount}</div>
                <div className="text-[10px] text-zinc-500">
                  {orders.filter(o => o.status === 'Pending').length} pendientes de envío
                </div>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-2 shadow-lg">
                <div className="flex items-center justify-between text-zinc-400 text-xs font-bold">
                  <span>Productos Activos</span>
                  <Package className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-2xl font-black font-mono text-white">{totalProductsCount}</div>
                <div className="text-[10px] text-zinc-500">{categories.length} categorías</div>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-2 shadow-lg">
                <div className="flex items-center justify-between text-zinc-400 text-xs font-bold">
                  <span>Alertas Stock Bajo</span>
                  <AlertTriangle className="w-4 h-4 text-red-400" />
                </div>
                <div className="text-2xl font-black font-mono text-red-400">{lowStockVariants.length}</div>
                <div className="text-[10px] text-zinc-500">Variantes con ≤ 2 unids</div>
              </div>
            </div>

            {/* Low Stock Alert Table */}
            {lowStockVariants.length > 0 && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4 shadow-xl">
                <div className="flex items-center gap-2 text-red-400 font-bold text-sm">
                  <AlertTriangle className="w-5 h-5" />
                  <span>Alerta de Inventario Crítico (Variantes Agotadas / Bajo Stock)</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-zinc-300">
                    <thead className="bg-zinc-950 text-zinc-500 font-mono uppercase text-[10px]">
                      <tr>
                        <th className="p-3">SKU</th>
                        <th className="p-3">Producto</th>
                        <th className="p-3">Talla y Color</th>
                        <th className="p-3">Stock Restante</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/60 font-mono">
                      {lowStockVariants.map((item, idx) => (
                        <tr key={idx} className="hover:bg-zinc-800/40">
                          <td className="p-3 font-bold text-amber-400">{item.sku}</td>
                          <td className="p-3 font-sans font-medium text-white">{item.productName}</td>
                          <td className="p-3 text-zinc-300">{item.variantKey.replace('_', ' / ')}</td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded font-bold ${item.stock === 0 ? 'bg-red-950 text-red-400 border border-red-800' : 'bg-amber-950 text-amber-400'}`}>
                              {item.stock} unidades
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PRODUCTS */}
        {activeTab === 'products' && (
          <div className="space-y-6 animate-fadeIn">
            
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-zinc-900 p-4 rounded-2xl border border-zinc-800">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Buscar por nombre, SKU o categoría..."
                  value={productSearch}
                  onChange={e => setProductSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                onClick={handleOpenAddProduct}
                className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg transition"
              >
                <Plus className="w-4 h-4" />
                <span>Agregar Nuevo Producto</span>
              </button>
            </div>

            {/* Product Table */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-zinc-300">
                  <thead className="bg-zinc-950 text-zinc-500 font-mono uppercase text-[10px] border-b border-zinc-800">
                    <tr>
                      <th className="p-4">Imagen</th>
                      <th className="p-4">SKU / Marca</th>
                      <th className="p-4">Nombre / Categoría</th>
                      <th className="p-4">Precio</th>
                      <th className="p-4">Stock Variantes</th>
                      <th className="p-4 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60">
                    {filteredProducts.map(prod => {
                      const totalStock = (Object.values(prod.variantStock || {}) as number[]).reduce((a: number, b: number) => a + Number(b), 0);

                      return (
                        <tr key={prod.id} className="hover:bg-zinc-800/30 transition">
                          <td className="p-4">
                            <img
                              src={prod.mainImage || undefined}
                              alt={prod.name}
                              className="w-12 h-14 object-cover rounded-xl bg-zinc-950 border border-zinc-800"
                              referrerPolicy="no-referrer"
                            />
                          </td>
                          <td className="p-4">
                            <div className="font-mono font-bold text-amber-400">{prod.sku}</div>
                            <div className="text-[10px] text-zinc-500">{prod.brand}</div>
                          </td>
                          <td className="p-4">
                            <div className="font-bold text-white font-serif">{prod.name}</div>
                            <div className="text-[11px] text-zinc-400">{prod.category}</div>
                          </td>
                          <td className="p-4 font-mono font-bold text-white">
                            {settings.currency}{prod.price.toFixed(2)}
                            {prod.originalPrice && (
                              <div className="text-[10px] text-zinc-500 line-through">
                                {settings.currency}{prod.originalPrice.toFixed(2)}
                              </div>
                            )}
                          </td>
                          <td className="p-4">
                            <span className={`px-2.5 py-1 rounded-full font-mono text-[10px] font-bold ${
                              totalStock <= 0 ? 'bg-red-950 text-red-300 border border-red-800' : 'bg-zinc-800 text-zinc-200'
                            }`}>
                              Total: {totalStock} unids
                            </span>
                          </td>
                          <td className="p-4 text-right space-x-2">
                            <button
                              onClick={() => handleOpenEditProduct(prod)}
                              className="p-2 bg-zinc-800 hover:bg-amber-500 hover:text-zinc-950 text-zinc-300 rounded-lg transition"
                              title="Editar producto y stock"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(prod.id, prod.name)}
                              className="p-2 bg-zinc-800 hover:bg-red-600 text-zinc-300 hover:text-white rounded-lg transition"
                              title="Eliminar producto"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: ORDERS */}
        {activeTab === 'orders' && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Filter orders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-zinc-900 p-4 rounded-2xl border border-zinc-800">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Buscar por N° Orden, Nombre o Teléfono..."
                  value={orderSearch}
                  onChange={e => setOrderSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <select
                value={orderStatusFilter}
                onChange={e => setOrderStatusFilter(e.target.value)}
                className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="all">Todos los Estados</option>
                <option value="Pending">Pendiente (Pending)</option>
                <option value="Confirmed">Confirmado (Confirmed)</option>
                <option value="Processing">En Proceso (Processing)</option>
                <option value="Shipped">Enviado (Shipped)</option>
                <option value="Delivered">Entregado (Delivered)</option>
                <option value="Cancelled">Cancelado (Cancelled)</option>
              </select>
            </div>

            {/* Orders Table */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-zinc-300">
                  <thead className="bg-zinc-950 text-zinc-500 font-mono uppercase text-[10px] border-b border-zinc-800">
                    <tr>
                      <th className="p-4">Orden #</th>
                      <th className="p-4">Fecha</th>
                      <th className="p-4">Cliente</th>
                      <th className="p-4">Prendas y Detalles</th>
                      <th className="p-4">Total</th>
                      <th className="p-4">Estado</th>
                      <th className="p-4 text-right">Acción WhatsApp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60">
                    {filteredOrders.map(order => (
                      <tr key={order.id} className="hover:bg-zinc-800/30 transition">
                        <td className="p-4 font-mono font-bold text-amber-400">#{order.orderNumber}</td>
                        <td className="p-4 font-mono text-[11px] text-zinc-400">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </td>
                        <td className="p-4">
                          <div className="font-bold text-white">{order.customer.fullName}</div>
                          <div className="text-[11px] text-zinc-400">{order.customer.phone}</div>
                          <div className="text-[10px] text-zinc-500">{order.customer.city}</div>
                        </td>
                        <td className="p-4">
                          <div className="space-y-1">
                            {order.items.map((it, idx) => (
                              <div key={idx} className="text-[11px]">
                                • {it.product?.name} <strong className="text-amber-400 font-mono">({it.size}/{it.color})</strong> x{it.quantity}
                              </div>
                            ))}
                          </div>
                        </td>
                        <td className="p-4 font-mono font-bold text-white text-sm">
                          {settings.currency}{order.total.toFixed(2)}
                        </td>
                        <td className="p-4">
                          <select
                            value={order.status}
                            onChange={e => handleUpdateOrderStatus(order.id, e.target.value as OrderStatus)}
                            className="bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1 text-xs font-bold text-amber-300 focus:outline-none"
                          >
                            <option value="Pending">Pending (Pendiente)</option>
                            <option value="Confirmed">Confirmed (Confirmado)</option>
                            <option value="Processing">Processing (En Proceso)</option>
                            <option value="Shipped">Shipped (Enviado)</option>
                            <option value="Delivered">Delivered (Entregado)</option>
                            <option value="Cancelled">Cancelled (Cancelado)</option>
                          </select>
                        </td>
                        <td className="p-4 text-right">
                          <a
                            href={`https://wa.me/${order.customer.phone.replace(/[^0-9+]/g, '')}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 bg-emerald-950 text-emerald-300 border border-emerald-800 hover:bg-emerald-900 px-3 py-1.5 rounded-lg text-xs transition"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span>Contactar</span>
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: CATEGORIES */}
        {activeTab === 'categories' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center bg-zinc-900 p-4 rounded-2xl border border-zinc-800">
              <h2 className="text-sm font-bold text-white font-serif">Lista de Categorías de Ropa</h2>
              <button
                onClick={() => setIsCategoryModalOpen(true)}
                className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Nueva Categoría</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {categories.map(cat => (
                <div key={cat.id} className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center gap-3">
                  <img src={cat.image || undefined} alt={cat.name} className="w-14 h-16 object-cover rounded-xl bg-zinc-950" referrerPolicy="no-referrer" />
                  <div className="flex-1">
                    <h4 className="text-xs font-bold text-white font-serif">{cat.name}</h4>
                    <p className="text-[10px] text-zinc-400 line-clamp-1">{cat.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: SETTINGS */}
        {activeTab === 'settings' && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6 max-w-2xl shadow-xl animate-fadeIn">
            <h2 className="text-base font-bold text-white font-serif border-b border-zinc-800 pb-3">Ajustes Generales de la Tienda</h2>

            <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
              <div>
                <label className="block text-zinc-300 font-medium mb-1">Nombre de la Tienda</label>
                <input
                  type="text"
                  value={settingsForm.storeName}
                  onChange={e => setSettingsForm({ ...settingsForm, storeName: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-medium mb-1">Teléfono de WhatsApp de la Tienda (Format: +51...)</label>
                <input
                  type="text"
                  value={settingsForm.whatsappPhone}
                  onChange={e => setSettingsForm({ ...settingsForm, whatsappPhone: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-300 font-medium mb-1">Símbolo de Moneda</label>
                  <input
                    type="text"
                    value={settingsForm.currency}
                    onChange={e => setSettingsForm({ ...settingsForm, currency: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 font-medium mb-1">Monto Mínimo para Envío Gratis</label>
                  <input
                    type="number"
                    value={settingsForm.freeShippingThreshold}
                    onChange={e => setSettingsForm({ ...settingsForm, freeShippingThreshold: Number(e.target.value) })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-wider"
              >
                Guardar Cambios
              </button>
            </form>
          </div>
        )}

      </div>

      {/* MODAL: ADD/EDIT PRODUCT */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 max-w-2xl w-full my-8 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-white font-serif border-b border-zinc-800 pb-3">
              {editingProduct ? 'Editar Producto & Inventario' : 'Crear Nuevo Producto'}
            </h3>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-300 mb-1">Nombre del Producto *</label>
                  <input
                    type="text"
                    required
                    value={productForm.name}
                    onChange={e => setProductForm({ ...productForm, name: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 mb-1">SKU *</label>
                  <input
                    type="text"
                    required
                    value={productForm.sku}
                    onChange={e => setProductForm({ ...productForm, sku: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 mb-1">Categoría *</label>
                  <select
                    value={productForm.category}
                    onChange={e => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                  >
                    {categories.map(c => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-zinc-300 mb-1">Marca / Colección</label>
                  <input
                    type="text"
                    value={productForm.brand}
                    onChange={e => setProductForm({ ...productForm, brand: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 mb-1">Precio Actual ({settings.currency}) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={productForm.price}
                    onChange={e => setProductForm({ ...productForm, price: Number(e.target.value) })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 mb-1">Precio Anterior (Opcional)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={productForm.originalPrice}
                    onChange={e => setProductForm({ ...productForm, originalPrice: Number(e.target.value) })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-300 mb-1">Descripción de la prenda</label>
                <textarea
                  rows={2}
                  value={productForm.description}
                  onChange={e => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-300 mb-1">URL Imagen Principal</label>
                <input
                  type="text"
                  value={productForm.mainImage}
                  onChange={e => setProductForm({ ...productForm, mainImage: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-300 mb-1">Tallas Disponibles (Separadas por coma)</label>
                <input
                  type="text"
                  value={productForm.sizesStr}
                  onChange={e => setProductForm({ ...productForm, sizesStr: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                />
              </div>

              <div>
                <label className="block text-zinc-300 mb-1">Colores (Formato: Nombre:#Hex, Nombre2:#Hex2)</label>
                <input
                  type="text"
                  value={productForm.colorsStr}
                  onChange={e => setProductForm({ ...productForm, colorsStr: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                />
              </div>

              {/* MATRIX STOCK EDITOR */}
              <div className="p-4 bg-zinc-950 rounded-2xl border border-zinc-800 space-y-3">
                <label className="block font-bold text-amber-400">
                  Inventario Independiente por Variante (Talla_Color)
                </label>
                <p className="text-[10px] text-zinc-400">
                  Ajusta la cantidad de stock disponible para cada combinación.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {productForm.sizesStr.split(',').flatMap(s =>
                    productForm.colorsStr.split(',').map(c => {
                      const sizeName = s.trim();
                      const colorName = c.split(':')[0]?.trim();
                      if (!sizeName || !colorName) return null;
                      const vKey = `${sizeName}_${colorName}`;
                      return (
                        <div key={vKey} className="bg-zinc-900 p-2 rounded-xl border border-zinc-800 flex items-center justify-between">
                          <span className="text-[10px] font-mono text-zinc-300">{vKey}</span>
                          <input
                            type="number"
                            min="0"
                            value={variantStockMatrix[vKey] ?? 0}
                            onChange={e => {
                              const val = Number(e.target.value);
                              setVariantStockMatrix(prev => ({ ...prev, [vKey]: val }));
                            }}
                            className="w-14 bg-zinc-950 border border-zinc-700 rounded px-1 py-0.5 text-center font-mono font-bold text-amber-400 text-xs"
                          />
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2 bg-zinc-800 text-zinc-300 rounded-xl text-xs font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-amber-500 text-zinc-950 font-bold rounded-xl text-xs uppercase"
                >
                  Guardar Producto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD CATEGORY */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl text-xs">
            <h3 className="text-base font-bold text-white font-serif">Crear Nueva Categoría</h3>
            <form onSubmit={handleAddCategory} className="space-y-3">
              <div>
                <label className="block text-zinc-300 mb-1">Nombre Categoría</label>
                <input
                  type="text"
                  required
                  value={newCatName}
                  onChange={e => setNewCatName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                />
              </div>
              <div>
                <label className="block text-zinc-300 mb-1">Descripción</label>
                <input
                  type="text"
                  value={newCatDesc}
                  onChange={e => setNewCatDesc(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCategoryModalOpen(false)}
                  className="px-4 py-2 bg-zinc-800 text-zinc-300 rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-500 text-zinc-950 font-bold rounded-xl"
                >
                  Guardar Categoría
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
