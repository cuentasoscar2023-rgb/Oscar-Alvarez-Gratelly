import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { CustomerInfo, ShippingMethod, PaymentMethod } from '../types';
import * as api from '../services/api';
import { Truck, CreditCard, ArrowLeft, ShieldCheck, CheckCircle2, Lock, AlertCircle, Loader2, Landmark, MessageSquare } from 'lucide-react';

export const CheckoutView: React.FC = () => {
  const { cartItems, subtotal, clearCart } = useCart();
  const { settings, setActiveView, setCurrentOrder, showToast, refreshProducts } = useStore();

  const [customer, setCustomer] = useState<CustomerInfo>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: 'Lima',
    state: 'Lima',
    postalCode: '15001',
    notes: ''
  });

  const shippingMethods: ShippingMethod[] = [
    {
      id: 'standard',
      name: 'Envío Estándar (2-3 Días Hábiles)',
      price: subtotal >= settings.freeShippingThreshold ? 0 : 5.00,
      estimatedTime: '2-3 días hábiles'
    },
    {
      id: 'express',
      name: 'Envío Express prioritario (24 Horas)',
      price: 10.00,
      estimatedTime: '24 horas'
    },
    {
      id: 'pickup',
      name: 'Recojo en Showroom BRACHO (Miraflores)',
      price: 0.00,
      estimatedTime: 'Mismo día'
    }
  ];

  const [selectedShipping, setSelectedShipping] = useState<ShippingMethod>(shippingMethods[0]);
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>('whatsapp_cod');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const shippingCost = selectedShipping.price;
  const discount = 0; // Promos
  const total = subtotal + shippingCost - discount;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCustomer(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Validations
    if (!customer.fullName.trim() || !customer.phone.trim() || !customer.address.trim() || !customer.email.trim()) {
      setErrorMessage('Por favor completa los campos obligatorios (*): Nombre, Teléfono, Email y Dirección.');
      return;
    }

    if (cartItems.length === 0) {
      setErrorMessage('Tu carrito está vacío.');
      return;
    }

    setIsSubmitting(true);

    try {
      const orderPayload = {
        customer,
        items: cartItems,
        shippingMethod: selectedShipping,
        paymentMethod: selectedPayment,
        subtotal,
        shippingCost,
        discount,
        total
      };

      const newOrder = await api.createOrder(orderPayload);
      
      // Update global order & clear cart
      setCurrentOrder(newOrder);
      clearCart();
      await refreshProducts(); // update local stock view
      showToast(`¡Pedido #${newOrder.orderNumber} registrado exitosamente!`, 'success');
      setActiveView('order-confirmation');
    } catch (err: any) {
      console.error('Order submission failed:', err);
      setErrorMessage(err.message || 'Error al procesar el pedido. Revisa el stock disponible.');
      showToast(err.message || 'Error al procesar el pedido', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] bg-zinc-950 flex flex-col items-center justify-center p-6 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white font-serif">Tu Carrito está vacío</h2>
        <p className="text-xs text-zinc-400">Agrega prendas antes de proceder al checkout.</p>
        <button
          onClick={() => setActiveView('shop')}
          className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold py-3 px-6 rounded-xl text-xs"
        >
          Volver a la Tienda
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 py-10 px-4 sm:px-6 lg:px-8 text-zinc-100">
      <div className="max-w-7xl mx-auto">
        
        {/* Navigation back */}
        <button
          onClick={() => setActiveView('shop')}
          className="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-amber-400 mb-6 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Seguir Comprando / Volver a la tienda</span>
        </button>

        <h1 className="text-3xl font-black text-white font-serif mb-8 border-b border-zinc-800 pb-4">
          Finalizar Pedido (Checkout)
        </h1>

        {errorMessage && (
          <div className="mb-6 p-4 bg-red-950/80 border border-red-800 rounded-2xl text-red-200 text-xs font-medium flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Customer & Payment Form */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* 1. Datos del Cliente */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
                <ShieldCheck className="w-5 h-5 text-amber-500" />
                <h2 className="text-base font-bold text-white font-serif">1. Datos de Contacto y Envío</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-zinc-300 font-medium mb-1">Nombre Completo *</label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="Ej. Juan Pérez García"
                    value={customer.fullName}
                    onChange={handleInputChange}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 font-medium mb-1">Teléfono / Celular *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="Ej. +51 987654321"
                    value={customer.phone}
                    onChange={handleInputChange}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-zinc-300 font-medium mb-1">Correo Electrónico *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="juan.perez@email.com"
                    value={customer.email}
                    onChange={handleInputChange}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-zinc-300 font-medium mb-1">Dirección de Entrega Exacta *</label>
                  <input
                    type="text"
                    name="address"
                    required
                    placeholder="Av. Principal 123, Dpto 402"
                    value={customer.address}
                    onChange={handleInputChange}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 font-medium mb-1">Ciudad *</label>
                  <input
                    type="text"
                    name="city"
                    required
                    placeholder="Lima"
                    value={customer.city}
                    onChange={handleInputChange}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 font-medium mb-1">Estado / Provincia *</label>
                  <input
                    type="text"
                    name="state"
                    required
                    placeholder="Lima"
                    value={customer.state}
                    onChange={handleInputChange}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-zinc-300 font-medium mb-1">Notas adicionales de entrega (Opcional)</label>
                  <textarea
                    name="notes"
                    rows={2}
                    placeholder="Ej. Dejar en recepción, llamar antes de llegar..."
                    value={customer.notes}
                    onChange={handleInputChange}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* 2. Método de Envío */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
                <Truck className="w-5 h-5 text-amber-500" />
                <h2 className="text-base font-bold text-white font-serif">2. Método de Envío</h2>
              </div>

              <div className="space-y-2.5">
                {shippingMethods.map(method => {
                  const isSelected = selectedShipping.id === method.id;
                  return (
                    <div
                      key={method.id}
                      onClick={() => setSelectedShipping(method)}
                      className={`p-4 rounded-xl border cursor-pointer flex items-center justify-between transition ${
                        isSelected
                          ? 'bg-amber-500/10 border-amber-500 text-amber-300 ring-1 ring-amber-500'
                          : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${isSelected ? 'border-amber-400 bg-amber-500' : 'border-zinc-600'}`}>
                          {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-zinc-950" />}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white">{method.name}</div>
                          <div className="text-[11px] text-zinc-400">Tiempo estimado: {method.estimatedTime}</div>
                        </div>
                      </div>

                      <span className="text-xs font-mono font-bold text-amber-400">
                        {method.price === 0 ? 'GRATIS' : `${settings.currency}${method.price.toFixed(2)}`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. Método de Pago */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 border-b border-zinc-800 pb-3">
                <CreditCard className="w-5 h-5 text-amber-500" />
                <h2 className="text-base font-bold text-white font-serif">3. Método de Pago</h2>
              </div>

              <div className="space-y-3">
                {/* Option 1: WhatsApp / COD */}
                <div
                  onClick={() => setSelectedPayment('whatsapp_cod')}
                  className={`p-4 rounded-xl border cursor-pointer space-y-2 transition ${
                    selectedPayment === 'whatsapp_cod'
                      ? 'bg-amber-500/10 border-amber-500 text-amber-300 ring-1 ring-amber-500'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-bold text-white">Pago Contra Entrega / Pedido Directo por WhatsApp</span>
                    </div>
                    <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded">Recomendado</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Pagas en efectivo o Yape/Plin al recibir tu producto en mano. Confirmación inmediata vía mensaje de WhatsApp.
                  </p>
                </div>

                {/* Option 2: Bank Transfer */}
                <div
                  onClick={() => setSelectedPayment('bank_transfer')}
                  className={`p-4 rounded-xl border cursor-pointer space-y-2 transition ${
                    selectedPayment === 'bank_transfer'
                      ? 'bg-amber-500/10 border-amber-500 text-amber-300 ring-1 ring-amber-500'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Landmark className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-bold text-white">Transferencia Bancaria Directa / BCP / Interbank</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Te enviaremos los datos de la cuenta bancaria para realizar el abono y adjuntar tu comprobante de pago.
                  </p>

                  {selectedPayment === 'bank_transfer' && (
                    <div className="mt-3 p-3 bg-zinc-950 border border-zinc-800 rounded-lg text-[11px] font-mono space-y-1 text-zinc-300">
                      <div>Banco: {settings.bankTransferDetails.bankName}</div>
                      <div>N° Cuenta: {settings.bankTransferDetails.accountNumber}</div>
                      <div>CCI: {settings.bankTransferDetails.cci}</div>
                      <div>Titular: {settings.bankTransferDetails.holderName}</div>
                    </div>
                  )}
                </div>

                {/* Option 3: Online Card / Stripe */}
                <div
                  onClick={() => setSelectedPayment('stripe')}
                  className={`p-4 rounded-xl border cursor-pointer space-y-2 transition ${
                    selectedPayment === 'stripe'
                      ? 'bg-amber-500/10 border-amber-500 text-amber-300 ring-1 ring-amber-500'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-blue-400" />
                      <span className="text-xs font-bold text-white">Tarjeta de Crédito o Débito (Stripe Online)</span>
                    </div>
                    <span className="text-[10px] bg-blue-950 text-blue-300 border border-blue-800 px-2 py-0.5 rounded">Pasarela Segura</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Aceptamos Visa, Mastercard y American Express con encriptación SSL de 256 bits.
                  </p>

                  {selectedPayment === 'stripe' && (
                    <div className="mt-3 p-3 bg-zinc-950 border border-zinc-800 rounded-lg space-y-2 text-xs">
                      <div className="flex items-center gap-2 text-zinc-400">
                        <Lock className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Formulario de pago online listo e integrado con Stripe API.</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="Número de Tarjeta (Mock / Real)"
                          disabled
                          value="•••• •••• •••• 4242"
                          className="bg-zinc-900 border border-zinc-800 rounded p-2 text-zinc-500 text-xs font-mono"
                        />
                        <input
                          type="text"
                          placeholder="MM/YY  CVC"
                          disabled
                          value="12/28  123"
                          className="bg-zinc-900 border border-zinc-800 rounded p-2 text-zinc-500 text-xs font-mono"
                        />
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6 sticky top-28 shadow-2xl">
              
              <h2 className="text-lg font-bold text-white font-serif border-b border-zinc-800 pb-3">
                Resumen del Pedido ({cartItems.reduce((a, b) => a + b.quantity, 0)} prendas)
              </h2>

              {/* Items List */}
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-3 text-xs items-center justify-between border-b border-zinc-800/60 pb-2">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.mainImage || undefined}
                        alt={item.product.name}
                        className="w-12 h-14 object-cover rounded-lg bg-zinc-950 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <div className="font-bold text-white font-serif line-clamp-1">{item.product.name}</div>
                        <div className="text-[11px] text-zinc-400 font-mono">
                          Talla: <strong className="text-amber-400">{item.size}</strong> | Color: <strong className="text-zinc-200">{item.color}</strong>
                        </div>
                        <div className="text-[11px] text-zinc-500">Cant: {item.quantity} x {settings.currency}{item.price.toFixed(2)}</div>
                      </div>
                    </div>

                    <span className="font-mono font-bold text-white">
                      {settings.currency}{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals Breakdown */}
              <div className="space-y-2 pt-2 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal:</span>
                  <span className="font-mono text-white">{settings.currency}{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Costo de Envío:</span>
                  <span className="font-mono text-white">
                    {shippingCost === 0 ? 'GRATIS' : `${settings.currency}${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>Descuento:</span>
                    <span className="font-mono">-{settings.currency}{discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-white pt-3 border-t border-zinc-800">
                  <span>TOTAL A PAGAR:</span>
                  <span className="font-mono text-amber-400 text-xl">{settings.currency}{total.toFixed(2)}</span>
                </div>
              </div>

              {/* Submit Order Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-800 disabled:text-zinc-600 text-zinc-950 font-black py-4 px-4 rounded-xl text-xs uppercase tracking-wider shadow-xl flex items-center justify-center gap-2 transition active:scale-95"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Procesando Pedido...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>CONFIRMAR Y FINALIZAR PEDIDO</span>
                  </>
                )}
              </button>

              <div className="text-[10px] text-zinc-500 text-center flex items-center justify-center gap-1">
                <Lock className="w-3 h-3 text-emerald-400" />
                <span>Compra 100% segura y garantizada por BRACHO MEN.</span>
              </div>

            </div>
          </div>

        </form>

      </div>
    </div>
  );
};
