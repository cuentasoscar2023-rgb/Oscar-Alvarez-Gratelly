import React from 'react';
import { useStore } from '../context/StoreContext';
import { PhoneCall, ShieldCheck, Truck, RefreshCw, Lock, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { categories, setFilters, setActiveView, settings } = useStore();

  const handleCategoryClick = (catName: string) => {
    setFilters(prev => ({ ...prev, category: catName }));
    setActiveView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 text-zinc-400 text-xs font-sans">
      
      {/* Top Banner Benefits */}
      <div className="border-b border-zinc-900 py-8 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="space-y-1">
            <div className="text-amber-400 font-bold text-sm flex items-center justify-center gap-1.5">
              <Truck className="w-4 h-4" />
              <span>ENVÍOS A TODO EL PAÍS</span>
            </div>
            <p className="text-[11px] text-zinc-500">Despachos rápidos y seguros a domicilio</p>
          </div>

          <div className="space-y-1">
            <div className="text-amber-400 font-bold text-sm flex items-center justify-center gap-1.5">
              <RefreshCw className="w-4 h-4" />
              <span>GARANTÍA DE TALLA</span>
            </div>
            <p className="text-[11px] text-zinc-500">¿No te quedó bien? Te lo cambiamos sin trabas</p>
          </div>

          <div className="space-y-1">
            <div className="text-amber-400 font-bold text-sm flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>CALIDAD PREMIUM</span>
            </div>
            <p className="text-[11px] text-zinc-500">100% Algodón Pima y Confección Superior</p>
          </div>

          <div className="space-y-1">
            <div className="text-amber-400 font-bold text-sm flex items-center justify-center gap-1.5">
              <Lock className="w-4 h-4" />
              <span>PAGO 100% SEGURO</span>
            </div>
            <p className="text-[11px] text-zinc-500">Contra Entrega, Tarjetas o Transferencia</p>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand info */}
        <div className="space-y-3 md:col-span-1">
          <span className="text-2xl font-black tracking-widest text-white font-serif">BRACHO MEN</span>
          <p className="text-zinc-400 text-xs leading-relaxed">
            Tienda virtual de ropa para hombre orientada a ofrecer el ajuste perfecto, siluetas atemporales y la máxima calidad textil.
          </p>

          <a
            href={`https://wa.me/${settings.whatsappPhone.replace(/[^0-9+]/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-950 text-emerald-300 border border-emerald-800/80 px-4 py-2 rounded-xl text-xs font-semibold hover:bg-emerald-900 transition"
          >
            <PhoneCall className="w-4 h-4 text-emerald-400" />
            <span>Atención WhatsApp</span>
          </a>
        </div>

        {/* Categories column */}
        <div className="space-y-2">
          <h4 className="text-white font-bold text-xs uppercase tracking-wider font-serif">Categorías Destacadas</h4>
          <ul className="space-y-1.5 text-zinc-400">
            {categories.slice(0, 6).map(cat => (
              <li key={cat.id}>
                <button
                  onClick={() => handleCategoryClick(cat.name)}
                  className="hover:text-amber-400 transition"
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Support Links */}
        <div className="space-y-2">
          <h4 className="text-white font-bold text-xs uppercase tracking-wider font-serif">Atención al Cliente</h4>
          <ul className="space-y-1.5 text-zinc-400">
            <li>Guía de Tallas y Medidas</li>
            <li>Preguntas Frecuentes (FAQ)</li>
            <li>Políticas de Envío</li>
            <li>Cambios y Devoluciones</li>
            <li>Términos y Condiciones</li>
          </ul>
        </div>

        {/* Payment badges */}
        <div className="space-y-3">
          <h4 className="text-white font-bold text-xs uppercase tracking-wider font-serif">Métodos de Pago Aceptados</h4>
          <p className="text-zinc-400 text-[11px]">
            Aceptamos pago contra entrega en efectivo/Yape, transferencias bancarias y tarjetas mediante pasarela Stripe SSL.
          </p>

          <div className="flex flex-wrap gap-2 text-[10px] font-mono text-zinc-300">
            <span className="bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded">VISA</span>
            <span className="bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded">Mastercard</span>
            <span className="bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded">Stripe</span>
            <span className="bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded">Yape / Plin</span>
            <span className="bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded">Efectivo</span>
          </div>
        </div>

      </div>

      {/* Copyright Bottom */}
      <div className="bg-zinc-950 border-t border-zinc-900 py-6 text-center text-[11px] text-zinc-600">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>&copy; 2026 BRACHO MEN. Todos los derechos reservados.</span>
          <span className="flex items-center gap-1 text-zinc-500">
            Diseño e Ingeniería por BRACHO Studio
          </span>
        </div>
      </div>

    </footer>
  );
};
