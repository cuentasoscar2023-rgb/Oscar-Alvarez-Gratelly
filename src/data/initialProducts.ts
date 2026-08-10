import { Product, Category, StoreSettings } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'polos-tshirts',
    name: 'Polos / T-Shirts',
    slug: 'polos-tshirts',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
    description: 'Camisetas y polos esenciales en algodón Pima y Supima de corte fit perfecto.'
  },
  {
    id: 'camisas',
    name: 'Camisas',
    slug: 'camisas',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop',
    description: 'Camisas vestir y casuales de lino y algodón oxford para todo ocasión.'
  },
  {
    id: 'polos-tipo-polo',
    name: 'Polos tipo polo',
    slug: 'polos-tipo-polo',
    image: 'https://images.unsplash.com/photo-1625910513413-5fc28148b532?q=80&w=800&auto=format&fit=crop',
    description: 'Polos pique elegantes con cuello estructurado para estilo sofisticado.'
  },
  {
    id: 'pantalones',
    name: 'Pantalones',
    slug: 'pantalones',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=800&auto=format&fit=crop',
    description: 'Pantalones chinos, de vestir y tipo jogger con ajuste sartorial.'
  },
  {
    id: 'jeans',
    name: 'Jeans',
    slug: 'jeans',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop',
    description: 'Denim de primera calidad en cortes Slim, Regular y Tapered.'
  },
  {
    id: 'shorts',
    name: 'Shorts',
    slug: 'shorts',
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=800&auto=format&fit=crop',
    description: 'Bermudas y shorts urbanos ligeros para días de verano y confort.'
  },
  {
    id: 'casacas',
    name: 'Casacas',
    slug: 'casacas',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop',
    description: 'Casacas bomber, rompevientos y acolchadas de alta protección.'
  },
  {
    id: 'chaquetas',
    name: 'Chaquetas',
    slug: 'chaquetas',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop',
    description: 'Blazers, abrigos y sacos masculinos para presencia ejecutiva.'
  },
  {
    id: 'sudaderas-hoodies',
    name: 'Sudaderas / Hoodies',
    slug: 'sudaderas-hoodies',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop',
    description: 'Polerones y sudaderas de felpa suave y estilo streetwear minimalista.'
  },
  {
    id: 'zapatillas',
    name: 'Zapatillas',
    slug: 'zapatillas',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop',
    description: 'Calzado urbano en cuero legítimo y sneakers minimalistas.'
  },
  {
    id: 'accesorios',
    name: 'Accesorios',
    slug: 'accesorios',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop',
    description: 'Correas de cuero, relojes, gorras y billeteras de piel.'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  // 1. Polos / T-Shirts
  {
    id: 'prod-1',
    sku: 'BRACHO-TS-01',
    name: 'Polo Essential Pima Cotton Minimalist',
    description: 'Polo confeccionado en 100% Algodón Pima Peruano de tacto extra suave. Corte slim moderno que se amolda suavemente al cuerpo sin apretar. Ideal para uso diario elegante.',
    price: 34.90,
    originalPrice: 45.00,
    discountPercentage: 22,
    category: 'Polos / T-Shirts',
    brand: 'BRACHO Essential',
    mainImage: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Negro', hex: '#111111' },
      { name: 'Blanco', hex: '#FFFFFF' },
      { name: 'Gris Marengo', hex: '#3A3A3C' },
      { name: 'Azul Marino', hex: '#0B1E36' }
    ],
    variantStock: {
      'S_Negro': 5, 'M_Negro': 8, 'L_Negro': 4, 'XL_Negro': 2,
      'S_Blanco': 6, 'M_Blanco': 10, 'L_Blanco': 3, 'XL_Blanco': 0,
      'S_Gris Marengo': 2, 'M_Gris Marengo': 5, 'L_Gris Marengo': 6, 'XL_Gris Marengo': 1,
      'S_Azul Marino': 4, 'M_Azul Marino': 7, 'L_Azul Marino': 5, 'XL_Azul Marino': 3
    },
    isFeatured: true,
    isNew: true,
    isBestSeller: true,
    createdAt: '2026-08-01T10:00:00Z'
  },
  {
    id: 'prod-2',
    sku: 'BRACHO-TS-02',
    name: 'T-Shirt Heavyweight Oversized Heavy',
    description: 'Camiseta de estilo urbano de gramaje pesado 240g. Estructura cuadrada con hombros caídos y cuello reinforced de canalé.',
    price: 39.90,
    category: 'Polos / T-Shirts',
    brand: 'BRACHO Urban',
    mainImage: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Negro', hex: '#111111' },
      { name: 'Arena', hex: '#D2B48C' },
      { name: 'Verde Olivo', hex: '#4A5D4E' }
    ],
    variantStock: {
      'S_Negro': 3, 'M_Negro': 5, 'L_Negro': 8, 'XL_Negro': 4,
      'S_Arena': 4, 'M_Arena': 6, 'L_Arena': 2, 'XL_Arena': 1,
      'S_Verde Olivo': 2, 'M_Verde Olivo': 4, 'L_Verde Olivo': 3, 'XL_Verde Olivo': 0
    },
    isFeatured: false,
    isNew: true,
    isBestSeller: false,
    createdAt: '2026-08-05T10:00:00Z'
  },

  // 2. Camisas
  {
    id: 'prod-3',
    sku: 'BRACHO-CM-01',
    name: 'Camisa Oxford Slim Fit Premium',
    description: 'Camisa Oxford confeccionada en fino hilo de algodón. Botones de madreperla, cuello abotonado y puños ajustables.',
    price: 59.90,
    originalPrice: 75.00,
    discountPercentage: 20,
    category: 'Camisas',
    brand: 'BRACHO Signature',
    mainImage: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Blanco', hex: '#FFFFFF' },
      { name: 'Azul Celeste', hex: '#A4C8E0' },
      { name: 'Azul Marino', hex: '#0B1E36' }
    ],
    variantStock: {
      'S_Blanco': 4, 'M_Blanco': 6, 'L_Blanco': 8, 'XL_Blanco': 5, 'XXL_Blanco': 2,
      'S_Azul Celeste': 3, 'M_Azul Celeste': 7, 'L_Azul Celeste': 4, 'XL_Azul Celeste': 2, 'XXL_Azul Celeste': 1,
      'S_Azul Marino': 5, 'M_Azul Marino': 8, 'L_Azul Marino': 6, 'XL_Azul Marino': 3, 'XXL_Azul Marino': 0
    },
    isFeatured: true,
    isNew: false,
    isBestSeller: true,
    createdAt: '2026-07-20T10:00:00Z'
  },
  {
    id: 'prod-4',
    sku: 'BRACHO-CM-02',
    name: 'Camisa de Lino Verano Riviera',
    description: 'Camisa de 100% lino natural transpirable. Ideal para el clima cálido con elegancia relajada.',
    price: 64.90,
    category: 'Camisas',
    brand: 'BRACHO Signature',
    mainImage: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Blanco', hex: '#FFFFFF' },
      { name: 'Arena', hex: '#D2B48C' },
      { name: 'Verde Salvia', hex: '#879B87' }
    ],
    variantStock: {
      'S_Blanco': 2, 'M_Blanco': 5, 'L_Blanco': 4, 'XL_Blanco': 2,
      'S_Arena': 3, 'M_Arena': 6, 'L_Arena': 5, 'XL_Arena': 1,
      'S_Verde Salvia': 1, 'M_Verde Salvia': 4, 'L_Verde Salvia': 2, 'XL_Verde Salvia': 0
    },
    isFeatured: false,
    isNew: true,
    isBestSeller: false,
    createdAt: '2026-08-02T10:00:00Z'
  },

  // 3. Polos tipo polo
  {
    id: 'prod-5',
    sku: 'BRACHO-PL-01',
    name: 'Polo Piqué Classic Emblem',
    description: 'Polo en tejido Piqué de algodón con estructura respirable. Cuello acanalado y bordado discreto de la marca BRACHO.',
    price: 45.00,
    originalPrice: 55.00,
    discountPercentage: 18,
    category: 'Polos tipo polo',
    brand: 'BRACHO Essential',
    mainImage: 'https://images.unsplash.com/photo-1625910513413-5fc28148b532?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Negro', hex: '#111111' },
      { name: 'Azul Marino', hex: '#0B1E36' },
      { name: 'Vino', hex: '#58111A' },
      { name: 'Blanco', hex: '#FFFFFF' }
    ],
    variantStock: {
      'S_Negro': 4, 'M_Negro': 9, 'L_Negro': 7, 'XL_Negro': 3,
      'S_Azul Marino': 5, 'M_Azul Marino': 10, 'L_Azul Marino': 6, 'XL_Azul Marino': 4,
      'S_Vino': 2, 'M_Vino': 4, 'L_Vino': 3, 'XL_Vino': 1,
      'S_Blanco': 3, 'M_Blanco': 6, 'L_Blanco': 5, 'XL_Blanco': 2
    },
    isFeatured: true,
    isNew: false,
    isBestSeller: true,
    createdAt: '2026-07-15T10:00:00Z'
  },

  // 4. Pantalones
  {
    id: 'prod-6',
    sku: 'BRACHO-PT-01',
    name: 'Pantalón Chino Modern Stretch',
    description: 'Chino confeccionado en gabardina de algodón elastizado. Silueta slim afinada que brinda sofisticación y soltura de movimiento.',
    price: 69.90,
    originalPrice: 85.00,
    discountPercentage: 18,
    category: 'Pantalones',
    brand: 'BRACHO Essential',
    mainImage: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['30', '32', '34', '36'],
    colors: [
      { name: 'Beige Khaki', hex: '#C3B091' },
      { name: 'Azul Marino', hex: '#0B1E36' },
      { name: 'Negro', hex: '#111111' },
      { name: 'Verde Oliva', hex: '#556B2F' }
    ],
    variantStock: {
      '30_Beige Khaki': 4, '32_Beige Khaki': 8, '34_Beige Khaki': 6, '36_Beige Khaki': 2,
      '30_Azul Marino': 5, '32_Azul Marino': 9, '34_Azul Marino': 7, '36_Azul Marino': 3,
      '30_Negro': 6, '32_Negro': 10, '34_Negro': 8, '36_Negro': 4,
      '30_Verde Oliva': 2, '32_Verde Oliva': 4, '34_Verde Oliva': 3, '36_Verde Oliva': 1
    },
    isFeatured: true,
    isNew: false,
    isBestSeller: true,
    createdAt: '2026-07-28T10:00:00Z'
  },

  // 5. Jeans
  {
    id: 'prod-7',
    sku: 'BRACHO-JN-01',
    name: 'Jeans Slim Fit Raw Dark Indigo',
    description: 'Jeans de denim selvedge de 12.5 oz con lavado índigo profundo. Costuras reforzadas en bronce y remaches metálicos de alta durabilidad.',
    price: 79.90,
    originalPrice: 99.00,
    discountPercentage: 19,
    category: 'Jeans',
    brand: 'BRACHO Urban',
    mainImage: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1582552938357-32b906df40cb?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['30', '32', '34', '36'],
    colors: [
      { name: 'Azul Índigo', hex: '#1A2A40' },
      { name: 'Negro Washed', hex: '#222222' }
    ],
    variantStock: {
      '30_Azul Índigo': 5, '32_Azul Índigo': 8, '34_Azul Índigo': 6, '36_Azul Índigo': 3,
      '30_Negro Washed': 3, '32_Negro Washed': 7, '34_Negro Washed': 4, '36_Negro Washed': 2
    },
    isFeatured: true,
    isNew: true,
    isBestSeller: false,
    createdAt: '2026-08-03T10:00:00Z'
  },

  // 6. Shorts
  {
    id: 'prod-8',
    sku: 'BRACHO-SH-01',
    name: 'Short Bermudas Chino Tailored',
    description: 'Short chino confeccionado en algodón estirable. Largo por encima de la rodilla con presillas para correa y bolsillos posteriores.',
    price: 42.00,
    category: 'Shorts',
    brand: 'BRACHO Essential',
    mainImage: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Arena', hex: '#D2B48C' },
      { name: 'Azul Marino', hex: '#0B1E36' },
      { name: 'Gris Claro', hex: '#CCCCCC' }
    ],
    variantStock: {
      'S_Arena': 4, 'M_Arena': 6, 'L_Arena': 5, 'XL_Arena': 2,
      'S_Azul Marino': 3, 'M_Azul Marino': 8, 'L_Azul Marino': 4, 'XL_Azul Marino': 1,
      'S_Gris Claro': 2, 'M_Gris Claro': 4, 'L_Gris Claro': 3, 'XL_Gris Claro': 0
    },
    isFeatured: false,
    isNew: false,
    isBestSeller: false,
    createdAt: '2026-07-10T10:00:00Z'
  },

  // 7. Casacas
  {
    id: 'prod-9',
    sku: 'BRACHO-CS-01',
    name: 'Casaca Bomber Black Minimalist',
    description: 'Casaca estilo Bomber en tejido impermeable mate. Forro térmico satinado con bolsillo interior de seguridad y cierres ykk reforzados.',
    price: 119.00,
    originalPrice: 149.00,
    discountPercentage: 20,
    category: 'Casacas',
    brand: 'BRACHO Black Label',
    mainImage: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Negro Azabache', hex: '#111111' },
      { name: 'Verde Militar', hex: '#4B5320' }
    ],
    variantStock: {
      'S_Negro Azabache': 3, 'M_Negro Azabache': 6, 'L_Negro Azabache': 5, 'XL_Negro Azabache': 2,
      'S_Verde Militar': 2, 'M_Verde Militar': 4, 'L_Verde Militar': 3, 'XL_Verde Militar': 1
    },
    isFeatured: true,
    isNew: true,
    isBestSeller: true,
    createdAt: '2026-08-04T10:00:00Z'
  },

  // 8. Chaquetas
  {
    id: 'prod-10',
    sku: 'BRACHO-CH-01',
    name: 'Blazer Estructurado Wool Touch',
    description: 'Saco blazer de corte moderno con solapa de muesca. Estructura ligera parcialmente forrada para comodidad térmica en reuniones formales e informales.',
    price: 149.90,
    originalPrice: 180.00,
    discountPercentage: 16,
    category: 'Chaquetas',
    brand: 'BRACHO Signature',
    mainImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Azul Marino Deep', hex: '#0A192F' },
      { name: 'Gris Carbón', hex: '#2B2B2B' }
    ],
    variantStock: {
      'S_Azul Marino Deep': 2, 'M_Azul Marino Deep': 5, 'L_Azul Marino Deep': 4, 'XL_Azul Marino Deep': 1,
      'S_Gris Carbón': 1, 'M_Gris Carbón': 3, 'L_Gris Carbón': 3, 'XL_Gris Carbón': 1
    },
    isFeatured: true,
    isNew: false,
    isBestSeller: false,
    createdAt: '2026-07-05T10:00:00Z'
  },

  // 9. Sudaderas / Hoodies
  {
    id: 'prod-11',
    sku: 'BRACHO-HD-01',
    name: 'Hoodie French Terry Heavyweight',
    description: 'Polerón con capucha en frisa de 100% algodón denso. Capucha de doble capa con cordones de metal satinado y bolsillo canguro reforzado.',
    price: 64.90,
    originalPrice: 80.00,
    discountPercentage: 18,
    category: 'Sudaderas / Hoodies',
    brand: 'BRACHO Urban',
    mainImage: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Negro', hex: '#111111' },
      { name: 'Gris Melange', hex: '#888888' },
      { name: 'Crema Off-White', hex: '#F0EFEA' }
    ],
    variantStock: {
      'S_Negro': 5, 'M_Negro': 8, 'L_Negro': 6, 'XL_Negro': 3,
      'S_Gris Melange': 3, 'M_Gris Melange': 7, 'L_Gris Melange': 4, 'XL_Gris Melange': 2,
      'S_Crema Off-White': 2, 'M_Crema Off-White': 5, 'L_Crema Off-White': 3, 'XL_Crema Off-White': 1
    },
    isFeatured: false,
    isNew: true,
    isBestSeller: true,
    createdAt: '2026-08-06T10:00:00Z'
  },

  // 10. Zapatillas
  {
    id: 'prod-12',
    sku: 'BRACHO-ZP-01',
    name: 'Sneakers Minimalist Cuero Nappa White',
    description: 'Zapatillas urbanas confeccionadas en fino cuero Nappa de vacuno. Plantilla ergonómica acolchada y suela vulcanizada de alta durabilidad.',
    price: 99.00,
    originalPrice: 129.00,
    discountPercentage: 23,
    category: 'Zapatillas',
    brand: 'BRACHO Black Label',
    mainImage: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['40', '41', '42', '43', '44'],
    colors: [
      { name: 'Blanco Puro', hex: '#FFFFFF' },
      { name: 'Negro Monocromo', hex: '#111111' }
    ],
    variantStock: {
      '40_Blanco Puro': 3, '41_Blanco Puro': 6, '42_Blanco Puro': 8, '43_Blanco Puro': 5, '44_Blanco Puro': 2,
      '40_Negro Monocromo': 2, '41_Negro Monocromo': 4, '42_Negro Monocromo': 5, '43_Negro Monocromo': 3, '44_Negro Monocromo': 1
    },
    isFeatured: true,
    isNew: true,
    isBestSeller: true,
    createdAt: '2026-08-01T10:00:00Z'
  },

  // 11. Accesorios
  {
    id: 'prod-13',
    sku: 'BRACHO-AC-01',
    name: 'Correa Reversible Leather Belt',
    description: 'Correa de cuero legítimo reversible con hebilla metálica de acabado satinado. Color negro de un lado y café oscuro del otro.',
    price: 35.00,
    category: 'Accesorios',
    brand: 'BRACHO Signature',
    mainImage: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['S (30-32)', 'M (34-36)', 'L (38-40)'],
    colors: [
      { name: 'Negro / Café', hex: '#111111' }
    ],
    variantStock: {
      'S (30-32)_Negro / Café': 6,
      'M (34-36)_Negro / Café': 10,
      'L (38-40)_Negro / Café': 5
    },
    isFeatured: false,
    isNew: false,
    isBestSeller: true,
    createdAt: '2026-06-20T10:00:00Z'
  },
  {
    id: 'prod-14',
    sku: 'BRACHO-AC-02',
    name: 'Reloj Minimalist Quartz Sapphire Glass',
    description: 'Reloj de pulsera con caja de acero inoxidable cepillado, cristal de zafiro resistente a rayones y correa de cuero genuino.',
    price: 129.00,
    originalPrice: 160.00,
    discountPercentage: 19,
    category: 'Accesorios',
    brand: 'BRACHO Black Label',
    mainImage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop',
    additionalImages: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1000&auto=format&fit=crop'
    ],
    sizes: ['Única'],
    colors: [
      { name: 'Negro / Plata', hex: '#111111' },
      { name: 'Cuero Marrón', hex: '#654321' }
    ],
    variantStock: {
      'Única_Negro / Plata': 4,
      'Única_Cuero Marrón': 3
    },
    isFeatured: true,
    isNew: true,
    isBestSeller: false,
    createdAt: '2026-08-02T10:00:00Z'
  }
];

export const INITIAL_SETTINGS: StoreSettings = {
  whatsappPhone: '+51987654321',
  storeName: 'BRACHO MEN',
  currency: '$',
  freeShippingThreshold: 80.00,
  bankTransferDetails: {
    bankName: 'Banco BCP / Interbank',
    accountNumber: '191-98765432-0-88',
    cci: '002-191-0098765432088-51',
    holderName: 'BRACHO STORE S.A.C.'
  }
};
