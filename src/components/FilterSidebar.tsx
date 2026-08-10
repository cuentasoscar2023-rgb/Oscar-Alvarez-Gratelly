import React from 'react';
import { useStore } from '../context/StoreContext';
import { X, RotateCcw, Filter, Check } from 'lucide-react';

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({ isOpen, onClose }) => {
  const { filters, setFilters, categories, settings } = useStore();

  const handleResetFilters = () => {
    setFilters({
      category: 'all',
      size: 'all',
      color: 'all',
      minPrice: 0,
      maxPrice: 300,
      brand: 'all',
      inStockOnly: false,
      onSaleOnly: false,
      searchQuery: '',
      sortBy: 'newest'
    });
  };

  if (!isOpen) return null;

  const brands = ['BRACHO Essential', 'BRACHO Signature', 'BRACHO Urban', 'BRACHO Black Label'];
  const sizes = ['S', 'M', 'L', 'XL', 'XXL', '30', '32', '34', '36', '40', '41', '42', '43', '44'];
  const colors = [
    { name: 'Negro', hex: '#111111' },
    { name: 'Blanco', hex: '#FFFFFF' },
    { name: 'Azul Marino', hex: '#0B1E36' },
    { name: 'Arena', hex: '#D2B48C' },
    { name: 'Gris Marengo', hex: '#3A3A3C' },
    { name: 'Verde Olivo', hex: '#4A5D4E' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-zinc-950/80 backdrop-blur-sm">
      <div className="w-full max-w-xs sm:max-w-md bg-zinc-900 border-l border-zinc-800 h-full flex flex-col shadow-2xl animate-slideLeft">
        
        {/* Header */}
        <div className="p-5 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-bold text-white font-serif">Filtros & Ordenamiento</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleResetFilters}
              className="p-2 text-xs text-zinc-400 hover:text-amber-400 flex items-center gap-1 transition"
              title="Reiniciar filtros"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Limpiar</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* SORT ORDER */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Ordenar Por:</label>
            <select
              value={filters.sortBy}
              onChange={e => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-white focus:border-amber-500 focus:outline-none"
            >
              <option value="newest">Más recientes</option>
              <option value="price-asc">Precio: Menor a Mayor</option>
              <option value="price-desc">Precio: Mayor a Menor</option>
              <option value="best-selling">Más vendidos</option>
            </select>
          </div>

          {/* CATEGORIES */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Categoría:</label>
            <div className="space-y-1 max-h-48 overflow-y-auto pr-1 scrollbar-none">
              <button
                onClick={() => setFilters(prev => ({ ...prev, category: 'all' }))}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs transition flex items-center justify-between ${
                  filters.category === 'all'
                    ? 'bg-amber-500 text-zinc-950 font-bold'
                    : 'text-zinc-300 hover:bg-zinc-800'
                }`}
              >
                <span>Todas las categorías</span>
                {filters.category === 'all' && <Check className="w-4 h-4" />}
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setFilters(prev => ({ ...prev, category: cat.name }))}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs transition flex items-center justify-between ${
                    filters.category === cat.name
                      ? 'bg-amber-500 text-zinc-950 font-bold'
                      : 'text-zinc-300 hover:bg-zinc-800'
                  }`}
                >
                  <span>{cat.name}</span>
                  {filters.category === cat.name && <Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>

          {/* BRAND */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Marca / Colección:</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setFilters(prev => ({ ...prev, brand: 'all' }))}
                className={`px-3 py-2 rounded-lg text-xs text-center border transition ${
                  filters.brand === 'all'
                    ? 'bg-amber-500 text-zinc-950 border-amber-400 font-bold'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                }`}
              >
                Todas
              </button>
              {brands.map(b => (
                <button
                  key={b}
                  onClick={() => setFilters(prev => ({ ...prev, brand: b }))}
                  className={`px-3 py-2 rounded-lg text-xs text-center border transition ${
                    filters.brand === b
                      ? 'bg-amber-500 text-zinc-950 border-amber-400 font-bold'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                  }`}
                >
                  {b.replace('BRACHO ', '')}
                </button>
              ))}
            </div>
          </div>

          {/* PRICE RANGE */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Precio Máximo:</label>
              <span className="text-xs font-mono font-bold text-amber-400">
                {settings.currency}{filters.maxPrice}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="300"
              step="5"
              value={filters.maxPrice}
              onChange={e => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
              className="w-full accent-amber-500"
            />
            <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
              <span>{settings.currency}0</span>
              <span>{settings.currency}300</span>
            </div>
          </div>

          {/* AVAILABILITY & OFFERS */}
          <div className="space-y-3 pt-2 border-t border-zinc-800">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.inStockOnly}
                onChange={e => setFilters(prev => ({ ...prev, inStockOnly: e.target.checked }))}
                className="w-4 h-4 rounded bg-zinc-950 border-zinc-700 text-amber-500 focus:ring-0"
              />
              <span className="text-xs text-zinc-200">Solo Productos en Stock</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.onSaleOnly}
                onChange={e => setFilters(prev => ({ ...prev, onSaleOnly: e.target.checked }))}
                className="w-4 h-4 rounded bg-zinc-950 border-zinc-700 text-amber-500 focus:ring-0"
              />
              <span className="text-xs text-zinc-200">Solo Ofertas y Descuentos</span>
            </label>
          </div>

        </div>

        {/* Footer Apply Button */}
        <div className="p-4 border-t border-zinc-800 bg-zinc-950">
          <button
            onClick={onClose}
            className="w-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold py-3 rounded-xl text-xs uppercase tracking-wider shadow-lg transition"
          >
            Aplicar Filtros
          </button>
        </div>

      </div>
    </div>
  );
};
