import React, { useState } from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import { Eye, ShoppingBag, Tag, Check, AlertTriangle } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { setSelectedProductForDetail, settings } = useStore();
  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);

  // Calculate total stock across all variants
  const totalStock = (Object.values(product.variantStock || {}) as number[]).reduce((acc: number, curr: number) => acc + Number(curr), 0);
  const isOutOfStock = totalStock <= 0;

  // Has discount
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  const handleQuickDetail = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedProductForDetail(product);
  };

  return (
    <div
      onClick={handleQuickDetail}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-zinc-900 border border-zinc-800/80 rounded-2xl overflow-hidden shadow-lg hover:border-amber-500/50 transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full bg-zinc-950 overflow-hidden">
        <img
          src={(isHovered && product.additionalImages?.[0]) ? product.additionalImages[0] : (product.mainImage || undefined)}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {hasDiscount && (
            <span className="bg-red-600 text-white font-black text-[10px] px-2.5 py-1 rounded-md uppercase tracking-wider shadow-md flex items-center gap-1">
              <Tag className="w-3 h-3" />
              -{product.discountPercentage || Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)}%
            </span>
          )}
          {product.isNew && (
            <span className="bg-amber-500 text-zinc-950 font-bold text-[10px] px-2.5 py-1 rounded-md uppercase tracking-wider shadow-md">
              NUEVO
            </span>
          )}
          {product.isBestSeller && !product.isNew && (
            <span className="bg-zinc-800 text-amber-300 border border-amber-500/40 font-bold text-[10px] px-2.5 py-1 rounded-md uppercase tracking-wider">
              MÁS VENDIDO
            </span>
          )}
        </div>

        {/* Stock Status Badge */}
        <div className="absolute top-3 right-3 z-10">
          {isOutOfStock ? (
            <span className="bg-red-950/90 text-red-300 border border-red-800 text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
              <AlertTriangle className="w-3 h-3 text-red-400" />
              Agotado
            </span>
          ) : totalStock <= 5 ? (
            <span className="bg-amber-950/90 text-amber-300 border border-amber-800 text-[10px] font-semibold px-2 py-0.5 rounded-full">
              ¡Últimas {totalStock} unids!
            </span>
          ) : (
            <span className="bg-emerald-950/90 text-emerald-300 border border-emerald-800 text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
              <Check className="w-3 h-3 text-emerald-400" />
              En Stock
            </span>
          )}
        </div>

        {/* Quick View Hover Button */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
          <button
            onClick={handleQuickDetail}
            className="w-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-lg transition-transform active:scale-95"
          >
            <Eye className="w-4 h-4" />
            <span>Ver Opciones (Talla / Color)</span>
          </button>
        </div>
      </div>

      {/* Details Footer */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="flex items-center justify-between text-[11px] text-zinc-400 mb-1">
            <span className="font-semibold text-amber-400">{product.brand}</span>
            <span className="font-mono text-zinc-500">{product.sku}</span>
          </div>

          <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-2 font-serif">
            {product.name}
          </h3>
          <p className="text-[11px] text-zinc-400 mt-1">{product.category}</p>
        </div>

        {/* Price & Sizes Preview */}
        <div className="pt-2 border-t border-zinc-800/80 flex items-end justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-black text-white font-mono">
                {settings.currency}{product.price.toFixed(2)}
              </span>
              {hasDiscount && (
                <span className="text-xs text-zinc-500 line-through font-mono">
                  {settings.currency}{product.originalPrice?.toFixed(2)}
                </span>
              )}
            </div>
            
            {/* Available Sizes Pills */}
            <div className="flex items-center gap-1 mt-1">
              {product.sizes.slice(0, 4).map(s => (
                <span key={s} className="text-[9px] font-mono text-zinc-400 bg-zinc-800 px-1.5 py-0.5 rounded">
                  {s}
                </span>
              ))}
              {product.sizes.length > 4 && (
                <span className="text-[9px] font-mono text-zinc-500">+{product.sizes.length - 4}</span>
              )}
            </div>
          </div>

          {/* Action icon button */}
          <button
            onClick={handleQuickDetail}
            className="p-2 rounded-xl bg-zinc-800 hover:bg-amber-500 hover:text-zinc-950 text-zinc-200 transition-colors shrink-0"
            title="Seleccionar talla y color"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
