-- ============================================================
-- BASE DE DATOS Y ESQUEMA INICIAL DE TABLAS - BRACHO MEN
-- Compatible con PostgreSQL y MySQL
-- ============================================================

-- 1. TABLA DE CATEGORÍAS
CREATE TABLE IF NOT EXISTS categories (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. TABLA DE PRODUCTOS
CREATE TABLE IF NOT EXISTS products (
    id VARCHAR(50) PRIMARY KEY,
    sku VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    original_price DECIMAL(10, 2),
    discount_percentage INT,
    category_id VARCHAR(50) REFERENCES categories(id) ON DELETE SET NULL,
    category_name VARCHAR(100) NOT NULL,
    brand VARCHAR(100) DEFAULT 'BRACHO Essential',
    main_image VARCHAR(500) NOT NULL,
    additional_images TEXT, -- Formato JSON o URLs separadas por coma
    is_featured BOOLEAN DEFAULT FALSE,
    is_new BOOLEAN DEFAULT TRUE,
    is_bestseller BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. TABLA DE VARIANTES DE PRODUCTO (TALLA / COLOR / STOCK)
CREATE TABLE IF NOT EXISTS product_variants (
    id VARCHAR(50) PRIMARY KEY,
    product_id VARCHAR(50) NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    size VARCHAR(20) NOT NULL,
    color_name VARCHAR(50) NOT NULL,
    color_hex VARCHAR(20) NOT NULL,
    stock_quantity INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_product_size_color UNIQUE (product_id, size, color_name)
);

-- 4. TABLA DE CLIENTES
CREATE TABLE IF NOT EXISTS customers (
    id VARCHAR(50) PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    email VARCHAR(150) NOT NULL,
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    postal_code VARCHAR(20) DEFAULT '15001',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. TABLA DE PEDIDOS / ORDENES
CREATE TABLE IF NOT EXISTS orders (
    id VARCHAR(50) PRIMARY KEY,
    order_number VARCHAR(50) NOT NULL UNIQUE,
    customer_id VARCHAR(50) NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    shipping_method VARCHAR(100) NOT NULL,
    shipping_cost DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    payment_method VARCHAR(50) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    discount DECIMAL(10, 2) DEFAULT 0.00,
    total DECIMAL(10, 2) NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'Pending', -- Pending, Confirmed, Processing, Shipped, Delivered, Cancelled
    whatsapp_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. TABLA DE DETALLE DE PEDIDOS (ITEMS)
CREATE TABLE IF NOT EXISTS order_items (
    id VARCHAR(50) PRIMARY KEY,
    order_id VARCHAR(50) NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id VARCHAR(50) REFERENCES products(id) ON DELETE SET NULL,
    product_name VARCHAR(200) NOT NULL,
    size VARCHAR(20) NOT NULL,
    color VARCHAR(50) NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    quantity INT NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL
);

-- 7. TABLA DE CONFIGURACIÓN GENERAL DE LA TIENDA
CREATE TABLE IF NOT EXISTS store_settings (
    id INT PRIMARY KEY DEFAULT 1,
    store_name VARCHAR(100) NOT NULL DEFAULT 'BRACHO MEN',
    whatsapp_phone VARCHAR(30) NOT NULL DEFAULT '+51987654321',
    currency VARCHAR(10) NOT NULL DEFAULT '$',
    free_shipping_threshold DECIMAL(10, 2) NOT NULL DEFAULT 80.00,
    bank_name VARCHAR(100) DEFAULT 'BCP',
    bank_account_number VARCHAR(50) DEFAULT '191-98765432-0-88',
    bank_cci VARCHAR(50) DEFAULT '002-191-0098765432088-51',
    bank_holder_name VARCHAR(100) DEFAULT 'BRACHO STORE S.A.C.',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- INSERT DE DATOS INICIALES DE EJEMPLO PARA BRACHO MEN
-- ============================================================

-- Insertar Configuración
INSERT INTO store_settings (id, store_name, whatsapp_phone, currency, free_shipping_threshold, bank_name, bank_account_number, bank_cci, bank_holder_name)
VALUES (1, 'BRACHO MEN', '+51987654321', '$', 80.00, 'BCP', '191-98765432-0-88', '002-191-0098765432088-51', 'BRACHO STORE S.A.C.')
ON CONFLICT (id) DO NOTHING;

-- Insertar Categorías Principales
INSERT INTO categories (id, name, description, image_url) VALUES
('cat-1', 'Polos / T-Shirts', 'Polos pima y camisetas de estilo minimalista', 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop'),
('cat-2', 'Camisas', 'Camisas de vestir Oxford y lino veraniego', 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop'),
('cat-3', 'Pantalones', 'Chinos, gabardina y pantalones elegantes', 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=800&auto=format&fit=crop'),
('cat-4', 'Jeans', 'Denim selvedge de alto gramaje y corte perfecto', 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop'),
('cat-5', 'Casacas & Chaquetas', 'Bombers, blazers estructurados y abrigos', 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop')
ON CONFLICT (id) DO NOTHING;

-- Insertar Producto de Ejemplo
INSERT INTO products (id, sku, name, description, price, original_price, discount_percentage, category_id, category_name, brand, main_image, is_featured, is_new, is_bestseller) VALUES
('prod-1', 'BRACHO-TS-01', 'Polo Essential Pima Cotton Minimalist', 'Polo confeccionado en 100% Algodón Pima Peruano de tacto extra suave. Corte slim moderno.', 34.90, 45.00, 22, 'cat-1', 'Polos / T-Shirts', 'BRACHO Essential', 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop', TRUE, TRUE, TRUE)
ON CONFLICT (id) DO NOTHING;

-- Insertar Variantes de Inventario para el Producto
INSERT INTO product_variants (id, product_id, size, color_name, color_hex, stock_quantity) VALUES
('var-1-S-negro', 'prod-1', 'S', 'Negro', '#111111', 10),
('var-1-M-negro', 'prod-1', 'M', 'Negro', '#111111', 8),
('var-1-L-negro', 'prod-1', 'L', 'Negro', '#111111', 5),
('var-1-S-blanco', 'prod-1', 'S', 'Blanco', '#FFFFFF', 12),
('var-1-M-blanco', 'prod-1', 'M', 'Blanco', '#FFFFFF', 7)
ON CONFLICT (id) DO NOTHING;
