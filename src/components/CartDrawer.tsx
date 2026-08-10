import React from 'react';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CartDrawer: React.FC = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    subtotal,
    totalItemsCount,
    isCartOpen,
    setIsCartOpen
  } = useCart();

  const { settings, setActiveView } = useStore();

  if (!isCartOpen) return null;

  const freeShippingNeeded = Math.max(0, settings.freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / settings.freeShippingThreshold) * 100);

  const handleGoToCheckout = () => {
    setIsCartOpen(false);
    setActiveView('checkout');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end bg-zinc-950/80 backdrop-blur-sm">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-full max-w-md bg-zinc-900 border-l border-zinc-800 h-full flex flex-col shadow-2xl"
        >
          {/* Header */}
          <div className="p-5 border-b border-zinc-800 flex items-center justify-between bg-zinc-950">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-bold text-white font-serif">Tu Carrito de Compras</h2>
              <span className="text-xs bg-amber-500/20 text-amber-400 font-mono font-bold px-2 py-0.5 rounded-full">
                {totalItemsCount}
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="bg-zinc-950/80 px-5 py-3 border-b border-zinc-800 text-xs">
            {freeShippingNeeded === 0 ? (
              <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                <Truck className="w-4 h-4 text-emerald-400" />
                <span>¡Felicidades! Tienes **ENVÍO GRATUITO** garantizado.</span>
              </div>
            ) : (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-zinc-300">
                  <span>Agrega **{settings.currency}{freeShippingNeeded.toFixed(2)}** para Envío Gratis</span>
                  <span className="font-mono text-[10px] text-amber-400 font-bold">{freeShippingProgress.toFixed(0)}%</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500 transition-all duration-300"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="p-4 rounded-full bg-zinc-800/80 text-zinc-500">
                  <ShoppingBag className="w-12 h-12" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-white font-serif">Tu carrito está vacío</h3>
                  <p className="text-xs text-zinc-400">
                    Aún no has agregado ninguna prenda a tu pedido.
                  </p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold py-2.5 px-6 rounded-xl text-xs transition"
                >
                  Explorar Tienda
                </button>
              </div>
            ) : (
              cartItems.map((item) => {
                const variantKey = `${item.size}_${item.color}`;
                const maxStock = item.product.variantStock[variantKey] ?? 99;

                return (
                  <div
                    key={item.id}
                    className="flex gap-3 p-3 bg-zinc-950 border border-zinc-800 rounded-2xl relative group"
                  >
                    {/* Item Thumbnail */}
                    <img
                      src={item.product.mainImage || undefined}
                      alt={item.product.name}
                      className="w-20 h-24 object-cover object-center rounded-xl bg-zinc-900 shrink-0"
                      referrerPolicy="no-referrer"
                    />

                    {/* Item Info */}
                    <div className="flex-1 flex flex-col justify-between py-0.5">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="text-xs font-bold text-white font-serif line-clamp-1">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-zinc-500 hover:text-red-400 transition"
                            title="Eliminar del carrito"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Badges for Size & Color */}
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] font-mono font-bold bg-zinc-800 text-amber-300 px-2 py-0.5 rounded border border-zinc-700">
                            Talla: {item.size}
                          </span>
                          <span className="text-[10px] bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded border border-zinc-700">
                            Color: {item.color}
                          </span>
                        </div>
                      </div>

                      {/* Quantity & Item Subtotal */}
                      <div className="flex items-end justify-between mt-2 pt-2 border-t border-zinc-900">
                        <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-zinc-400 hover:text-white"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center font-mono font-bold text-xs text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={item.quantity >= maxStock}
                            className="p-1 text-zinc-400 hover:text-white disabled:opacity-30"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-xs font-mono font-bold text-white">
                          {settings.currency}{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Cart Footer */}
          {cartItems.length > 0 && (
            <div className="p-5 border-t border-zinc-800 bg-zinc-950 space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal:</span>
                  <span className="font-mono text-white">{settings.currency}{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Envío:</span>
                  <span className="font-mono text-white">
                    {subtotal >= settings.freeShippingThreshold ? (
                      <span className="text-emerald-400 font-bold uppercase">Gratis</span>
                    ) : (
                      `${settings.currency}5.00`
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-zinc-800">
                  <span>Total Estimado:</span>
                  <span className="font-mono text-amber-400 text-lg">
                    {settings.currency}
                    {(subtotal + (subtotal >= settings.freeShippingThreshold ? 0 : 5)).toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={handleGoToCheckout}
                className="w-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold py-3.5 px-4 rounded-xl text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition active:scale-95"
              >
                <span>PROCEDER AL CHECKOUT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
