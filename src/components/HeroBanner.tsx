import React from 'react';
import { Truck, RefreshCw, ShieldCheck, ArrowRight, MessageSquare } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const HeroBanner: React.FC = () => {
  const { setFilters, setActiveView } = useStore();

  const handleExplore = () => {
    setFilters(prev => ({ ...prev, category: 'all', onSaleOnly: false }));
    setActiveView('shop');
    const catalogEl = document.getElementById('catalog-section');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOffers = () => {
    setFilters(prev => ({ ...prev, onSaleOnly: true }));
    setActiveView('shop');
    const catalogEl = document.getElementById('catalog-section');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative bg-zinc-950 text-white border-b border-zinc-800 overflow-hidden">
      {/* Background Hero Image with Dark Gradient Overlay */}
      <div className="absolute inset-0 z-0 opacity-40">
        <img
          src="https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?q=80&w=2000&auto=format&fit=crop"
          alt="BRACHO MEN"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
            <span>Colección 2026 • Moda Masculina Premium</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-serif tracking-tight text-white leading-none">
            CORTES PERFECTOS. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500">
              ESTILO ATEMPORAL.
            </span>
          </h1>

          <p className="text-zinc-300 text-sm sm:text-base max-w-xl leading-relaxed font-sans">
            Descubre nuestra línea exclusiva de ropa para hombre. Algodón Pima de alta densidad, lino natural, denim selvedge y confección de precisión para el hombre moderno.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={handleExplore}
              className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold px-7 py-3.5 rounded-xl shadow-lg hover:shadow-amber-500/20 transition-all text-sm group"
            >
              <span>Explorar Colección</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={handleOffers}
              className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 font-semibold px-6 py-3.5 rounded-xl transition-all text-sm"
            >
              <span>Ver Ofertas Destacadas</span>
            </button>
          </div>
        </div>
      </div>

      {/* Feature Value Badges Bar */}
      <div className="relative z-10 bg-zinc-900/90 border-t border-zinc-800 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Envío Rápido y Seguro</h4>
                <p className="text-[11px] text-zinc-400">Gratis en compras &gt; $80</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 shrink-0">
                <RefreshCw className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Garantía de Talla</h4>
                <p className="text-[11px] text-zinc-400">Cambio directo sin trabas</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Pedido por WhatsApp</h4>
                <p className="text-[11px] text-zinc-400">Confirmación inmediata</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Pagos Garantizados</h4>
                <p className="text-[11px] text-zinc-400">Contra entrega o tarjeta</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
