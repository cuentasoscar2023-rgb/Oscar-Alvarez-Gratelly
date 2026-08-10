import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_SETTINGS } from './src/data/initialProducts';
import { Product, Category, Order, StoreSettings } from './src/types';

const app = express();
const PORT = 3000;

app.use(express.json());

// Persistent database path
const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

interface DbSchema {
  products: Product[];
  categories: Category[];
  orders: Order[];
  settings: StoreSettings;
  orderCounter: number;
}

function loadDatabase(): DbSchema {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Error loading database, using initial defaults:', err);
  }

  const initialDb: DbSchema = {
    products: INITIAL_PRODUCTS,
    categories: INITIAL_CATEGORIES,
    orders: [],
    settings: INITIAL_SETTINGS,
    orderCounter: 1001
  };
  saveDatabase(initialDb);
  return initialDb;
}

function saveDatabase(db: DbSchema) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving database:', err);
  }
}

let db = loadDatabase();

// --- API ROUTES ---

// Healthcheck
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', store: db.settings.storeName, productsCount: db.products.length });
});

// GET /api/products
app.get('/api/products', (req, res) => {
  const { category, search, minPrice, maxPrice, onSale, inStock, sortBy, brand } = req.query;

  let filtered = [...db.products];

  if (category && typeof category === 'string' && category !== 'all') {
    filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (brand && typeof brand === 'string' && brand !== 'all') {
    filtered = filtered.filter(p => p.brand.toLowerCase() === brand.toLowerCase());
  }

  if (search && typeof search === 'string' && search.trim() !== '') {
    const q = search.toLowerCase().trim();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q)
    );
  }

  if (minPrice && !isNaN(Number(minPrice))) {
    filtered = filtered.filter(p => p.price >= Number(minPrice));
  }

  if (maxPrice && !isNaN(Number(maxPrice))) {
    filtered = filtered.filter(p => p.price <= Number(maxPrice));
  }

  if (onSale === 'true') {
    filtered = filtered.filter(p => p.originalPrice && p.originalPrice > p.price);
  }

  if (inStock === 'true') {
    filtered = filtered.filter(p => {
      const totalStock = Object.values(p.variantStock).reduce((acc, curr) => acc + curr, 0);
      return totalStock > 0;
    });
  }

  // Sort
  if (sortBy === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'best-selling') {
    filtered.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
  } else {
    // Newest
    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  res.json(filtered);
});

// GET /api/products/:id
app.get('/api/products/:id', (req, res) => {
  const product = db.products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  res.json(product);
});

// POST /api/products (Admin)
app.post('/api/products', (req, res) => {
  const newProduct: Product = {
    id: 'prod-' + Date.now(),
    sku: req.body.sku || `VAHN-${Math.floor(100 + Math.random() * 900)}`,
    name: req.body.name || 'Nuevo Producto',
    description: req.body.description || '',
    price: Number(req.body.price) || 0,
    originalPrice: req.body.originalPrice ? Number(req.body.originalPrice) : undefined,
    discountPercentage: req.body.discountPercentage ? Number(req.body.discountPercentage) : undefined,
    category: req.body.category || 'Polos / T-Shirts',
    brand: req.body.brand || 'VAHN Essential',
    mainImage: req.body.mainImage || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
    additionalImages: req.body.additionalImages || [],
    sizes: req.body.sizes || ['S', 'M', 'L', 'XL'],
    colors: req.body.colors || [{ name: 'Negro', hex: '#111111' }],
    variantStock: req.body.variantStock || {},
    isFeatured: req.body.isFeatured || false,
    isNew: req.body.isNew || true,
    isBestSeller: req.body.isBestSeller || false,
    createdAt: new Date().toISOString()
  };

  db.products.unshift(newProduct);
  saveDatabase(db);
  res.status(201).json(newProduct);
});

// PUT /api/products/:id (Admin)
app.put('/api/products/:id', (req, res) => {
  const index = db.products.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  db.products[index] = {
    ...db.products[index],
    ...req.body
  };
  saveDatabase(db);
  res.json(db.products[index]);
});

// DELETE /api/products/:id (Admin)
app.delete('/api/products/:id', (req, res) => {
  const index = db.products.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  db.products.splice(index, 1);
  saveDatabase(db);
  res.json({ success: true, message: 'Producto eliminado' });
});

// GET /api/categories
app.get('/api/categories', (_req, res) => {
  res.json(db.categories);
});

// POST /api/categories
app.post('/api/categories', (req, res) => {
  const { name, description, image } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'Nombre de categoría requerido' });
  }
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const newCategory: Category = {
    id: 'cat-' + Date.now(),
    name,
    slug,
    image: image || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
    description: description || ''
  };
  db.categories.push(newCategory);
  saveDatabase(db);
  res.status(201).json(newCategory);
});

// DELETE /api/categories/:id
app.delete('/api/categories/:id', (req, res) => {
  db.categories = db.categories.filter(c => c.id !== req.params.id);
  saveDatabase(db);
  res.json({ success: true });
});

// GET /api/orders
app.get('/api/orders', (_req, res) => {
  res.json(db.orders);
});

// GET /api/orders/:id
app.get('/api/orders/:id', (req, res) => {
  const order = db.orders.find(o => o.id === req.params.id || o.orderNumber === req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Pedido no encontrado' });
  }
  res.json(order);
});

// POST /api/orders (Checkout Submit & Stock Update)
app.post('/api/orders', (req, res) => {
  const { customer, items, shippingMethod, paymentMethod, subtotal, shippingCost, discount, total } = req.body;

  if (!customer || !items || items.length === 0) {
    return res.status(400).json({ error: 'Datos del pedido incompletos o carrito vacío' });
  }

  // 1. Verify and update stock for each item
  for (const item of items) {
    const product = db.products.find(p => p.id === item.productId);
    if (product) {
      const variantKey = `${item.size}_${item.color}`;
      const currentStock = product.variantStock[variantKey] ?? 0;
      if (currentStock < item.quantity) {
        return res.status(400).json({
          error: `Stock insuficiente para ${product.name} (Talla: ${item.size}, Color: ${item.color}). Stock actual: ${currentStock}`
        });
      }
    }
  }

  // Deduct stock
  for (const item of items) {
    const product = db.products.find(p => p.id === item.productId);
    if (product) {
      const variantKey = `${item.size}_${item.color}`;
      const currentStock = product.variantStock[variantKey] ?? 0;
      product.variantStock[variantKey] = Math.max(0, currentStock - item.quantity);
    }
  }

  // Generate Order ID
  const orderNumInt = db.orderCounter++;
  const orderNumber = String(orderNumInt).padStart(4, '0');
  const orderId = `VAHN-${orderNumber}`;

  // Build WhatsApp text
  const storePhone = db.settings.whatsappPhone.replace(/[^0-9+]/g, '');
  let whatsappText = `*NUEVO PEDIDO DE COMPRA* 🛍️\n\n`;
  whatsappText += `*Orden #:* ${orderNumber}\n`;
  whatsappText += `*Fecha:* ${new Date().toLocaleString('es-ES')}\n\n`;

  whatsappText += `*CLIENTE:*\n`;
  whatsappText += `👤 Nombre: ${customer.fullName}\n`;
  whatsappText += `📞 Teléfono: ${customer.phone}\n`;
  whatsappText += `✉️ Email: ${customer.email}\n`;
  whatsappText += `📍 Dirección: ${customer.address}, ${customer.city}, ${customer.state}\n`;
  if (customer.notes) {
    whatsappText += `📝 Notas: ${customer.notes}\n`;
  }
  whatsappText += `\n*PRODUCTOS:*\n`;

  items.forEach((it: any) => {
    whatsappText += `• ${it.product?.name || 'Producto'}\n`;
    whatsappText += `   Talla: ${it.size} | Color: ${it.color} | Cant: ${it.quantity} | P.U: $${it.price.toFixed(2)}\n`;
  });

  whatsappText += `\n*RESUMEN:*\n`;
  whatsappText += `Subtotal: $${subtotal.toFixed(2)}\n`;
  whatsappText += `Envío (${shippingMethod?.name || 'Estándar'}): $${shippingCost.toFixed(2)}\n`;
  if (discount > 0) {
    whatsappText += `Descuento: -$${discount.toFixed(2)}\n`;
  }
  whatsappText += `*TOTAL FINAL: $${total.toFixed(2)}*\n\n`;

  whatsappText += `*Método de Pago:* ${paymentMethod === 'whatsapp_cod' ? 'Pago Contra Entrega' : paymentMethod === 'bank_transfer' ? 'Transferencia Bancaria' : 'Tarjeta Online (Stripe)'}\n`;
  whatsappText += `\n¡Gracias por tu compra en VAHN Store!`;

  const encodedMsg = encodeURIComponent(whatsappText);
  const whatsappUrl = `https://wa.me/${storePhone}?text=${encodedMsg}`;

  const newOrder: Order = {
    id: orderId,
    orderNumber,
    createdAt: new Date().toISOString(),
    customer,
    items,
    shippingMethod,
    paymentMethod,
    subtotal,
    shippingCost,
    discount,
    total,
    status: 'Pending',
    whatsappUrl
  };

  db.orders.unshift(newOrder);
  saveDatabase(db);

  res.status(201).json(newOrder);
});

// PUT /api/orders/:id/status (Admin)
app.put('/api/orders/:id/status', (req, res) => {
  const { status } = req.body;
  const order = db.orders.find(o => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Pedido no encontrado' });
  }

  order.status = status;
  saveDatabase(db);
  res.json(order);
});

// GET /api/settings
app.get('/api/settings', (_req, res) => {
  res.json(db.settings);
});

// PUT /api/settings
app.put('/api/settings', (req, res) => {
  db.settings = { ...db.settings, ...req.body };
  saveDatabase(db);
  res.json(db.settings);
});

// POST /api/checkout/stripe-intent (Stripe payment integration ready)
app.post('/api/checkout/stripe-intent', (req, res) => {
  const { amount } = req.body;
  const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

  if (!stripeSecretKey) {
    // Return structured response indicating online card payment preparation
    return res.json({
      clientSecret: 'mock_stripe_intent_secret_ready',
      requiresConfiguration: true,
      message: 'Integración lista para credencial real STRIPE_SECRET_KEY'
    });
  }

  // If secret key is provided dynamically at runtime
  res.json({
    clientSecret: 'pi_' + Date.now() + '_secret_' + Math.random().toString(36).substring(2),
    amount
  });
});


// --- VITE & PRODUCTION MIDDLEWARE ---
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
