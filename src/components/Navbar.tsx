import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { ShoppingBag, Search, ShieldCheck, Menu, X, Filter, Sparkles, PhoneCall } from 'lucide-react';

interface NavbarProps {
  onToggleFilters?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleFilters }) => {
  const { totalItemsCount, setIsCartOpen } = useCart();
  const { filters, setFilters, activeView, setActiveView, categories, settings } = useStore();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters(prev => ({ ...prev, searchQuery: e.target.value }));
  };

  const handleCategorySelect = (catName: string) => {
    setFilters(prev => ({ ...prev, category: catName }));
    if (activeView !== 'shop') setActiveView('shop');
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800 text-zinc-100 transition-all">
      {/* Top Banner Announcement */}
      <div className="bg-amber-500/10 text-amber-300 text-xs py-1.5 px-4 text-center border-b border-amber-500/20 flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5" />
        <span>ENVÍO GRATUITO EN COMPRAS MAYORES A {settings.currency}{settings.freeShippingThreshold.toFixed(2)} | ASESORÍA POR WHATSAPP</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Mobile menu trigger & Filters */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
              aria-label="Abrir menú"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {onToggleFilters && (
              <button
                onClick={onToggleFilters}
                className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition flex items-center gap-1 text-xs font-medium"
              >
                <Filter className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Logo Brand */}
          <div
            onClick={() => setActiveView('shop')}
            className="cursor-pointer flex flex-col items-start group select-none"
          >
            <span className="text-2xl sm:text-3xl font-black tracking-widest text-white font-serif group-hover:text-amber-400 transition-colors">
              BRACHO
            </span>
            <span className="text-[10px] tracking-[0.25em] text-zinc-400 uppercase font-sans font-semibold">
              MEN
            </span>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-6 relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              placeholder="Buscar polo, camisa, pantalones, SKU..."
              value={filters.searchQuery}
              onChange={handleSearchChange}
              className="w-full pl-10 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-full text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500/80 transition-all shadow-inner"
            />
            {filters.searchQuery && (
              <button
                onClick={() => setFilters(prev => ({ ...prev, searchQuery: '' }))}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white text-xs"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Actions & Utilities */}
          <div className="flex items-center gap-3">
            {/* Mobile Search Toggle */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="md:hidden p-2 text-zinc-300 hover:text-white rounded-lg hover:bg-zinc-800"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Direct WhatsApp Quick Contact */}
            <a
              href={`https://wa.me/${settings.whatsappPhone.replace(/[^0-9+]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-800/50 hover:bg-emerald-900/50 px-3 py-1.5 rounded-full transition"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span className="font-medium">WhatsApp</span>
            </a>

            {/* Admin Panel Link */}
            <button
              onClick={() => setActiveView(activeView === 'admin' ? 'shop' : 'admin')}
              className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition ${
                activeView === 'admin'
                  ? 'bg-amber-500 text-zinc-950 border-amber-400 shadow-md'
                  : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:text-white hover:border-zinc-700'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span className="hidden sm:inline">{activeView === 'admin' ? 'Ver Tienda' : 'Panel Admin'}</span>
            </button>

            {/* Cart Icon Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-200 hover:text-white hover:border-amber-500/50 transition shadow-md group"
              aria-label="Abrir Carrito"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-105 transition-transform" />
              {totalItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-zinc-950 font-bold text-[11px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-zinc-950 shadow-sm animate-pulse">
                  {totalItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Expandable Search Bar */}
        {isSearchOpen && (
          <div className="md:hidden py-3 border-t border-zinc-800">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                placeholder="Buscar prendas..."
                value={filters.searchQuery}
                onChange={handleSearchChange}
                className="w-full pl-10 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>
        )}

        {/* Category Navigation Bar (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 py-2 overflow-x-auto border-t border-zinc-900 scrollbar-none">
          <button
            onClick={() => handleCategorySelect('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-full whitespace-nowrap transition ${
              filters.category === 'all'
                ? 'bg-amber-500 text-zinc-950 font-bold'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
            }`}
          >
            Todos los Productos
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => handleCategorySelect(cat.name)}
              className={`px-3 py-1.5 text-xs font-medium rounded-full whitespace-nowrap transition ${
                filters.category === cat.name
                  ? 'bg-amber-500 text-zinc-950 font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-zinc-800 bg-zinc-950 px-4 py-6 space-y-4 animate-fadeIn">
          <div className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Categorías</div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleCategorySelect('all')}
              className={`text-left px-3 py-2 rounded-lg text-xs font-medium transition ${
                filters.category === 'all' ? 'bg-amber-500 text-zinc-950 font-bold' : 'text-zinc-300 hover:bg-zinc-900'
              }`}
            >
              Ver Todo
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => handleCategorySelect(cat.name)}
                className={`text-left px-3 py-2 rounded-lg text-xs font-medium transition ${
                  filters.category === cat.name ? 'bg-amber-500 text-zinc-950 font-bold' : 'text-zinc-300 hover:bg-zinc-900'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
