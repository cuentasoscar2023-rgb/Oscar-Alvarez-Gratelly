import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import { X, Check, ShoppingBag, Truck, ShieldCheck, Tag, Minus, Plus, AlertCircle, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProductDetailModal: React.FC = () => {
  const { selectedProductForDetail, setSelectedProductForDetail, settings, showToast, setActiveView } = useStore();
  const { addToCart, setIsCartOpen } = useCart();

  const product = selectedProductForDetail;

  const [activeImage, setActiveImage] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [validationError, setValidationError] = useState<string>('');

  useEffect(() => {
    if (product) {
      setActiveImage(product.mainImage);
      // Reset choices when product changes
      setSelectedSize('');
      setSelectedColor('');
      setQuantity(1);
      setValidationError('');
    }
  }, [product]);

  if (!product) return null;

  // Calculate current variant key & stock
  const currentVariantKey = `${selectedSize}_${selectedColor}`;
  const variantStock = (selectedSize && selectedColor)
    ? (product.variantStock[currentVariantKey] ?? 0)
    : null;

  const isCurrentVariantOutOfStock = variantStock !== null && variantStock <= 0;

  const handleSizeSelect = (size: string) => {
    setSelectedSize(size);
    setValidationError('');
    setQuantity(1);
  };

  const handleColorSelect = (colorName: string) => {
    setSelectedColor(colorName);
    setValidationError('');
    setQuantity(1);
  };

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      setValidationError('⚠️ DEBES SELECCIONAR OBLIGATORIAMENTE UNA TALLA Y UN COLOR.');
      showToast('Por favor selecciona talla y color antes de agregar al carrito', 'error');
      return;
    }

    if (isCurrentVariantOutOfStock) {
      setValidationError('⚠️ La combinación seleccionada se encuentra Agotada.');
      showToast('Producto agotado en esa talla y color', 'error');
      return;
    }

    const res = addToCart(product, selectedSize, selectedColor, quantity);
    if (res.success) {
      showToast(res.message, 'success');
      setSelectedProductForDetail(null);
      setIsCartOpen(true);
    } else {
      setValidationError(res.message);
      showToast(res.message, 'error');
    }
  };

  const handleBuyNow = () => {
    if (!selectedSize || !selectedColor) {
      setValidationError('⚠️ DEBES SELECCIONAR OBLIGATORIAMENTE UNA TALLA Y UN COLOR.');
      showToast('Por favor selecciona talla y color', 'error');
      return;
    }

    const res = addToCart(product, selectedSize, selectedColor, quantity);
    if (res.success) {
      setSelectedProductForDetail(null);
      setActiveView('checkout');
    } else {
      setValidationError(res.message);
      showToast(res.message, 'error');
    }
  };

  const handleConsultWhatsApp = () => {
    const text = encodeURIComponent(
      `Hola *${settings.storeName}*, me interesa obtener más detalles sobre el producto:\n*${product.name}* (SKU: ${product.sku})\nPrecio: ${settings.currency}${product.price}`
    );
    window.open(`https://wa.me/${settings.whatsappPhone.replace(/[^0-9+]/g, '')}?text=${text}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden my-8"
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedProductForDetail(null)}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-zinc-950/80 text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Gallery Section */}
            <div className="p-6 bg-zinc-950 flex flex-col justify-between gap-4 border-b md:border-b-0 md:border-r border-zinc-800">
              <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800">
                <img
                  src={activeImage || product.mainImage || undefined}
                  alt={product.name}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />

                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="absolute top-3 left-3 bg-red-600 text-white font-bold text-xs px-3 py-1 rounded-md shadow-md">
                    -{product.discountPercentage || Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </span>
                )}
              </div>

              {/* Additional Image Thumbnails */}
              <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
                <button
                  onClick={() => setActiveImage(product.mainImage)}
                  className={`relative w-16 h-20 rounded-xl overflow-hidden border-2 transition ${
                    activeImage === product.mainImage ? 'border-amber-500 scale-105' : 'border-zinc-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={product.mainImage || undefined} alt="Main" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
                {product.additionalImages?.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`relative w-16 h-20 rounded-xl overflow-hidden border-2 transition ${
                      activeImage === img ? 'border-amber-500 scale-105' : 'border-zinc-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img || undefined} alt={`Thumb ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Configuration Details */}
            <div className="p-6 sm:p-8 flex flex-col justify-between gap-6 max-h-[85vh] overflow-y-auto">
              <div className="space-y-4">
                
                {/* Category & SKU */}
                <div className="flex items-center justify-between text-xs text-zinc-400 border-b border-zinc-800/80 pb-3">
                  <span className="font-semibold text-amber-400 uppercase tracking-wider">{product.brand}</span>
                  <span className="font-mono">SKU: {product.sku}</span>
                </div>

                <h2 className="text-2xl font-bold font-serif text-white">{product.name}</h2>

                {/* Price Display */}
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-black text-white font-mono">
                    {settings.currency}{product.price.toFixed(2)}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="text-base text-zinc-500 line-through font-mono">
                      {settings.currency}{product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                <p className="text-zinc-300 text-xs leading-relaxed">{product.description}</p>

                {/* Validation Error Alert */}
                {validationError && (
                  <div className="p-3 bg-red-950/80 border border-red-800/80 rounded-xl text-red-200 text-xs font-semibold flex items-center gap-2 animate-shake">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                    <span>{validationError}</span>
                  </div>
                )}

                {/* COLOR SELECTION (Mandatory) */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-zinc-200 uppercase tracking-wider flex items-center gap-1">
                      <span>Color Disponibles:</span>
                      {selectedColor && <span className="text-amber-400 font-semibold">({selectedColor})</span>}
                    </label>
                    {!selectedColor && (
                      <span className="text-[10px] text-amber-400/90 font-medium">*Requerido</span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {product.colors.map(col => {
                      const isSelected = selectedColor === col.name;
                      return (
                        <button
                          key={col.name}
                          type="button"
                          onClick={() => handleColorSelect(col.name)}
                          className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition ${
                            isSelected
                              ? 'bg-amber-500/10 border-amber-500 text-amber-300 ring-1 ring-amber-500'
                              : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                          }`}
                        >
                          <span
                            className="w-4 h-4 rounded-full border border-zinc-700 shrink-0 shadow-inner"
                            style={{ backgroundColor: col.hex }}
                          />
                          <span>{col.name}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-amber-400 ml-1" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* SIZE SELECTION (Mandatory) */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-zinc-200 uppercase tracking-wider flex items-center gap-1">
                      <span>Talla:</span>
                      {selectedSize && <span className="text-amber-400 font-semibold">({selectedSize})</span>}
                    </label>
                    {!selectedSize && (
                      <span className="text-[10px] text-amber-400/90 font-medium">*Requerido</span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map(size => {
                      const isSelected = selectedSize === size;
                      
                      // Check stock for this size if color is selected
                      const checkKey = selectedColor ? `${size}_${selectedColor}` : null;
                      const checkStock = checkKey ? (product.variantStock[checkKey] ?? 0) : null;
                      const isSizeOutOfStock = checkStock !== null && checkStock <= 0;

                      return (
                        <button
                          key={size}
                          type="button"
                          disabled={isSizeOutOfStock}
                          onClick={() => handleSizeSelect(size)}
                          className={`min-w-12 h-11 px-3 rounded-xl border text-xs font-bold font-mono transition flex flex-col items-center justify-center relative ${
                            isSizeOutOfStock
                              ? 'bg-zinc-950/50 border-zinc-800/50 text-zinc-600 cursor-not-allowed line-through'
                              : isSelected
                              ? 'bg-amber-500 text-zinc-950 border-amber-400 shadow-md scale-105'
                              : 'bg-zinc-950 border-zinc-800 text-zinc-200 hover:border-zinc-700'
                          }`}
                        >
                          <span>{size}</span>
                          {checkStock !== null && !isSizeOutOfStock && (
                            <span className={`text-[9px] font-normal ${isSelected ? 'text-zinc-900' : 'text-zinc-500'}`}>
                              {checkStock} unids
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Stock Indicator Status */}
                {selectedSize && selectedColor && (
                  <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 text-xs flex items-center justify-between">
                    <span className="text-zinc-400">Stock para {selectedSize} / {selectedColor}:</span>
                    {isCurrentVariantOutOfStock ? (
                      <span className="font-bold text-red-400 bg-red-950/60 px-2 py-0.5 rounded border border-red-800">
                        Agotado
                      </span>
                    ) : (
                      <span className="font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
                        {variantStock} Unidades disponibles
                      </span>
                    )}
                  </div>
                )}

                {/* Quantity Selector */}
                <div className="space-y-1.5 pt-2">
                  <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Cantidad:</label>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden p-1">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        disabled={quantity <= 1 || isCurrentVariantOutOfStock}
                        className="p-2 text-zinc-400 hover:text-white disabled:opacity-30 transition"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-12 text-center font-mono font-bold text-white text-sm">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(quantity + 1)}
                        disabled={isCurrentVariantOutOfStock || (variantStock !== null && quantity >= variantStock)}
                        className="p-2 text-zinc-400 hover:text-white disabled:opacity-30 transition"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <span className="text-xs text-zinc-400">
                      Subtotal: <strong className="text-white font-mono">{settings.currency}{(product.price * quantity).toFixed(2)}</strong>
                    </span>
                  </div>
                </div>

              </div>

              {/* ACTION BUTTONS */}
              <div className="space-y-2.5 pt-4 border-t border-zinc-800">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={handleAddToCart}
                    disabled={isCurrentVariantOutOfStock}
                    className="w-full bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 font-bold py-3.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg transition active:scale-95"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>AGREGAR AL CARRITO</span>
                  </button>

                  <button
                    onClick={handleBuyNow}
                    disabled={isCurrentVariantOutOfStock}
                    className="w-full bg-zinc-800 hover:bg-zinc-700 disabled:bg-zinc-900 border border-zinc-700 text-white font-bold py-3.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition active:scale-95"
                  >
                    <span>COMPRAR AHORA</span>
                  </button>
                </div>

                <button
                  onClick={handleConsultWhatsApp}
                  className="w-full bg-emerald-950/40 border border-emerald-800/60 hover:bg-emerald-900/60 text-emerald-300 font-semibold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition"
                >
                  <PhoneCall className="w-4 h-4 text-emerald-400" />
                  <span>Consultar Duda por WhatsApp</span>
                </button>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
