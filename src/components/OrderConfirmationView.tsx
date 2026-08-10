import React from 'react';
import { useStore } from '../context/StoreContext';
import { CheckCircle2, MessageSquare, ArrowRight, Package, Calendar, MapPin, User, Phone, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

export const OrderConfirmationView: React.FC = () => {
  const { currentOrder, settings, setActiveView } = useStore();

  if (!currentOrder) {
    return (
      <div className="min-h-[70vh] bg-zinc-950 flex flex-col items-center justify-center p-6 text-center space-y-4">
        <h2 className="text-xl font-bold text-white font-serif">No hay ningún pedido reciente.</h2>
        <button
          onClick={() => setActiveView('shop')}
          className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold py-2.5 px-6 rounded-xl text-xs"
        >
          Ir a la Tienda
        </button>
      </div>
    );
  }

  const handleOpenWhatsApp = () => {
    if (currentOrder.whatsappUrl) {
      window.open(currentOrder.whatsappUrl, '_blank');
    } else {
      const storePhone = settings.whatsappPhone.replace(/[^0-9+]/g, '');
      const text = encodeURIComponent(
        `NEW ORDER 🛍️\n\nOrder #: ${currentOrder.orderNumber}\nCustomer: ${currentOrder.customer.fullName}\nTotal: ${settings.currency}${currentOrder.total.toFixed(2)}`
      );
      window.open(`https://wa.me/${storePhone}?text=${text}`, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 py-12 px-4 sm:px-6 lg:px-8 text-zinc-100">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Animated Checkmark Header */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 text-center space-y-4 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl" />

          <div className="inline-flex p-4 rounded-full bg-emerald-950/80 border border-emerald-800 text-emerald-400 mb-2 shadow-inner">
            <CheckCircle2 className="w-12 h-12" />
          </div>

          <div className="space-y-1">
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">¡PEDIDO CONFIRMADO CON ÉXITO!</span>
            <h1 className="text-3xl font-black text-white font-serif">
              ¡Gracias por tu compra, {currentOrder.customer.fullName.split(' ')[0]}!
            </h1>
            <p className="text-xs text-zinc-400 max-w-md mx-auto">
              Hemos recibido tu orden correctamente. Tu inventario de stock ha sido actualizado.
            </p>
          </div>

          <div className="inline-block bg-zinc-950 border border-zinc-800 rounded-2xl px-6 py-3 font-mono">
            <span className="text-xs text-zinc-500 block">Número de Pedido:</span>
            <span className="text-xl font-bold text-amber-400">#{currentOrder.orderNumber}</span>
          </div>

          {/* WHATSAPP AUTOMATIC CTA BUTTON */}
          <div className="pt-4">
            <button
              onClick={handleOpenWhatsApp}
              className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black py-4 px-8 rounded-2xl text-xs uppercase tracking-wider shadow-xl flex items-center justify-center gap-3 transition-transform hover:scale-105 active:scale-95 mx-auto"
            >
              <MessageSquare className="w-5 h-5" />
              <span>ENVIAR PEDIDO AHORA POR WHATSAPP</span>
            </button>
            <p className="text-[11px] text-zinc-500 mt-2">
              Haz clic aquí para enviar el resumen del pedido a nuestro equipo por WhatsApp y coordinar el envío.
            </p>
          </div>
        </motion.div>

        {/* Order Details Breakdown */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-800 pb-4 gap-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm font-serif">
              <Package className="w-4 h-4" />
              <span>Resumen de la Orden</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-mono">
              <Calendar className="w-3.5 h-3.5" />
              <span>{new Date(currentOrder.createdAt).toLocaleString('es-ES')}</span>
            </div>
          </div>

          {/* Items Purchased */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Productos Comprados</h3>
            <div className="space-y-2.5">
              {currentOrder.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-zinc-950 rounded-2xl border border-zinc-800 text-xs">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.product?.mainImage || item.product?.additionalImages?.[0] || undefined}
                      alt={item.product?.name}
                      className="w-12 h-14 object-cover rounded-xl bg-zinc-900 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="font-bold text-white font-serif">{item.product?.name}</div>
                      <div className="text-[11px] text-zinc-400 font-mono">
                        Talla: <span className="text-amber-400 font-bold">{item.size}</span> | Color: <span className="text-zinc-200">{item.color}</span>
                      </div>
                      <div className="text-[11px] text-zinc-500">Cantidad: {item.quantity} unidades</div>
                    </div>
                  </div>

                  <span className="font-mono font-bold text-white">
                    {settings.currency}{(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Customer & Address Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-zinc-800 text-xs">
            <div className="space-y-2 p-4 bg-zinc-950 rounded-2xl border border-zinc-800">
              <div className="font-bold text-amber-400 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                <span>Datos del Cliente</span>
              </div>
              <div className="text-zinc-300 font-medium">{currentOrder.customer.fullName}</div>
              <div className="text-zinc-400 flex items-center gap-1">
                <Phone className="w-3 h-3" />
                <span>{currentOrder.customer.phone}</span>
              </div>
              <div className="text-zinc-400">{currentOrder.customer.email}</div>
            </div>

            <div className="space-y-2 p-4 bg-zinc-950 rounded-2xl border border-zinc-800">
              <div className="font-bold text-amber-400 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>Dirección de Envío</span>
              </div>
              <div className="text-zinc-300 font-medium">{currentOrder.customer.address}</div>
              <div className="text-zinc-400">{currentOrder.customer.city}, {currentOrder.customer.state}</div>
              <div className="text-zinc-400">Método: {currentOrder.shippingMethod.name}</div>
            </div>
          </div>

          {/* Financial Totals */}
          <div className="p-4 bg-zinc-950 rounded-2xl border border-zinc-800 space-y-1.5 text-xs font-mono">
            <div className="flex justify-between text-zinc-400">
              <span>Subtotal:</span>
              <span className="text-white">{settings.currency}{currentOrder.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-zinc-400">
              <span>Costo de Envío:</span>
              <span className="text-white">
                {currentOrder.shippingCost === 0 ? 'GRATIS' : `${settings.currency}${currentOrder.shippingCost.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-zinc-800 font-serif">
              <span>TOTAL REGISTRADO:</span>
              <span className="text-amber-400 text-lg font-mono">{settings.currency}{currentOrder.total.toFixed(2)}</span>
            </div>
          </div>

        </div>

        {/* Back to Shop */}
        <div className="text-center pt-4">
          <button
            onClick={() => setActiveView('shop')}
            className="inline-flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 font-bold py-3 px-6 rounded-xl text-xs transition"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Volver a la Tienda</span>
          </button>
        </div>

      </div>
    </div>
  );
};
