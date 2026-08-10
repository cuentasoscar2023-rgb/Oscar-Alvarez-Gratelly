import React from 'react';
import { useStore } from '../context/StoreContext';
import { ArrowUpRight } from 'lucide-react';

export const CategoryGrid: React.FC = () => {
  const { categories, setFilters, setActiveView } = useStore();

  const handleSelectCategory = (catName: string) => {
    setFilters(prev => ({ ...prev, category: catName }));
    setActiveView('shop');
    const catalogEl = document.getElementById('catalog-section');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 bg-zinc-950 border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">CATEGORÍAS DE PRENDAS</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif mt-1">
              Explora por Categoría
            </h2>
          </div>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-md">
            Encuentra exactamente la prenda que buscas para elevar tu estilo diario, formal o casual.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <div
              key={category.id}
              onClick={() => handleSelectCategory(category.name)}
              className="group relative h-48 rounded-2xl overflow-hidden cursor-pointer border border-zinc-800/80 bg-zinc-900 shadow-lg hover:border-amber-500/50 transition-all duration-300 transform hover:-translate-y-1"
            >
              <img
                src={category.image || undefined}
                alt={category.name}
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500 opacity-65 group-hover:opacity-85"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />

              <div className="absolute inset-0 p-3 flex flex-col justify-between z-10">
                <div className="self-end p-1.5 rounded-full bg-zinc-950/60 text-zinc-300 opacity-0 group-hover:opacity-100 group-hover:bg-amber-500 group-hover:text-zinc-950 transition-all">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>

                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-amber-400 transition-colors leading-tight font-serif">
                    {category.name}
                  </h3>
                  <p className="text-[10px] text-zinc-400 line-clamp-1 mt-0.5 font-sans">
                    {category.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
