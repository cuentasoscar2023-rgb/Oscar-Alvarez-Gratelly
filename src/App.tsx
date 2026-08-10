import React, { useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { CategoryGrid } from './components/CategoryGrid';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { FilterSidebar } from './components/FilterSidebar';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutView } from './components/CheckoutView';
import { OrderConfirmationView } from './components/OrderConfirmationView';
import { AdminPanel } from './components/AdminPanel';
import { ToastNotification } from './components/ToastNotification';
import { Footer } from './components/Footer';
import { Filter, SlidersHorizontal, PackageX, Sparkles } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { products, activeView, filters, setFilters, isLoadingProducts } = useStore();
  const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-amber-500 selection:text-zinc-950">
      
      {/* Navbar */}
      <Navbar onToggleFilters={() => setIsFilterSidebarOpen(true)} />

      {/* Main Content Router */}
      <main className="flex-1">
        {activeView === 'shop' && (
          <div>
            {/* Hero Banner */}
            <HeroBanner />

            {/* Category Grid Section */}
            <CategoryGrid />

            {/* Product Catalog Section */}
            <section id="catalog-section" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              
              {/* Catalog Bar Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4 border-b border-zinc-800 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">CATÁLOGO COMPLETO</span>
                    {filters.category !== 'all' && (
                      <span className="bg-amber-500/20 text-amber-400 font-bold text-[10px] px-2.5 py-0.5 rounded-full border border-amber-500/30">
                        {filters.category}
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl font-extrabold text-white font-serif mt-1">
                    {filters.category === 'all' ? 'Colección Masculina BRACHO MEN' : filters.category}
                  </h2>
                </div>

                {/* Filter and Sort controls */}
                <div className="flex items-center gap-3">
                  <span className="text-xs text-zinc-400 font-mono hidden sm:inline">
                    {products.length} prendas encontradas
                  </span>

                  <button
                    onClick={() => setIsFilterSidebarOpen(true)}
                    className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 px-4 py-2.5 rounded-xl text-xs font-semibold shadow-md transition"
                  >
                    <SlidersHorizontal className="w-4 h-4 text-amber-500" />
                    <span>Filtros y Orden</span>
                  </button>
                </div>
              </div>

              {/* Active Filters Bar */}
              {(filters.category !== 'all' || filters.searchQuery || filters.onSaleOnly || filters.inStockOnly) && (
                <div className="flex flex-wrap items-center gap-2 mb-6 text-xs">
                  <span className="text-zinc-400 text-[11px] font-semibold">Filtros Activos:</span>
                  
                  {filters.category !== 'all' && (
                    <span className="bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded-full text-zinc-200 flex items-center gap-1">
                      Categoría: {filters.category}
                      <button onClick={() => setFilters(prev => ({ ...prev, category: 'all' }))} className="text-zinc-500 hover:text-white ml-1">×</button>
                    </span>
                  )}

                  {filters.searchQuery && (
                    <span className="bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded-full text-zinc-200 flex items-center gap-1">
                      Búsqueda: "{filters.searchQuery}"
                      <button onClick={() => setFilters(prev => ({ ...prev, searchQuery: '' }))} className="text-zinc-500 hover:text-white ml-1">×</button>
                    </span>
                  )}

                  {filters.onSaleOnly && (
                    <span className="bg-red-950/80 border border-red-800 px-2.5 py-1 rounded-full text-red-300">
                      Solo Ofertas
                    </span>
                  )}

                  <button
                    onClick={() => setFilters({
                      category: 'all', size: 'all', color: 'all', minPrice: 0, maxPrice: 300,
                      brand: 'all', inStockOnly: false, onSaleOnly: false, searchQuery: '', sortBy: 'newest'
                    })}
                    className="text-amber-400 hover:underline text-[11px] font-bold ml-2"
                  >
                    Limpiar todos
                  </button>
                </div>
              )}

              {/* Products Grid */}
              {isLoadingProducts ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="bg-zinc-900 rounded-2xl h-80 animate-pulse border border-zinc-800" />
                  ))}
                </div>
              ) : products.length === 0 ? (
                <div className="py-20 text-center bg-zinc-900/50 border border-zinc-800/80 rounded-3xl p-8 space-y-4 max-w-md mx-auto">
                  <div className="p-4 rounded-full bg-zinc-800/80 text-zinc-500 inline-block">
                    <PackageX className="w-10 h-10" />
                  </div>
                  <h3 className="text-lg font-bold text-white font-serif">No se encontraron productos</h3>
                  <p className="text-xs text-zinc-400">
                    No hay prendas que coincidan con los filtros o el término de búsqueda actual.
                  </p>
                  <button
                    onClick={() => setFilters({
                      category: 'all', size: 'all', color: 'all', minPrice: 0, maxPrice: 300,
                      brand: 'all', inStockOnly: false, onSaleOnly: false, searchQuery: '', sortBy: 'newest'
                    })}
                    className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold py-2.5 px-6 rounded-xl text-xs transition"
                  >
                    Restablecer Filtros
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}

            </section>
          </div>
        )}

        {activeView === 'checkout' && <CheckoutView />}
        {activeView === 'order-confirmation' && <OrderConfirmationView />}
        {activeView === 'admin' && <AdminPanel />}
      </main>

      {/* Global Modals & Drawers */}
      <ProductDetailModal />
      <FilterSidebar isOpen={isFilterSidebarOpen} onClose={() => setIsFilterSidebarOpen(false)} />
      <CartDrawer />
      <ToastNotification />

      {/* Global Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <CartProvider>
        <MainAppContent />
      </CartProvider>
    </StoreProvider>
  );
}
