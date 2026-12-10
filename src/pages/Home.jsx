import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import CategoryBar from '../components/menu/CategoryBar';
import DishCard from '../components/menu/DishCard';
import { MENU_ITEMS } from '../lib/constants';
import { useState } from 'react';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('all');

  const popularItems = activeCategory === 'all' 
    ? MENU_ITEMS.slice(0, 3) 
    : MENU_ITEMS.filter(i => i.category === activeCategory).slice(0, 3);

  return (
    <div className="w-full pb-8">
      {/* Hero Banner */}
      <section className="px-4 pt-4">
        <div className="relative rounded-2xl overflow-hidden h-64 sm:h-80 flex items-center bg-brand-green">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1000&auto=format&fit=crop"
              alt="Prato em destaque"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-green via-brand-green/80 to-transparent"></div>
          </div>
          
          <div className="relative z-10 px-6 sm:px-10 max-w-[60%] sm:max-w-sm">
            <p className="text-brand-gold font-serif italic text-sm sm:text-base mb-1">Boa Comida</p>
            <h1 className="text-2xl sm:text-4xl font-serif font-bold text-white leading-tight mb-2">
              BOA COMIDA.<br/>BOM AMBIENTE.<br/>
              <span className="text-brand-gold">OTIMAS MEMORIAS.</span>
            </h1>
            <p className="text-gray-300 text-xs sm:text-sm mb-4 hidden sm:block">
              Ingredientes frescos, sabores unicos e experiencias inesqueciveis.
            </p>
            <Link
              to="/agendar"
              className="inline-flex items-center gap-2 bg-brand-gold text-black px-5 py-2 rounded-full text-xs sm:text-sm font-bold"
            >
              RESERVAR MESA
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto mt-4">
        <CategoryBar activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      </section>

      {/* Popular Dishes */}
      <section className="px-4 max-w-7xl mx-auto mt-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-serif font-bold text-white">Pratos Populares</h2>
          <Link to="/menu" className="text-xs text-brand-gold flex items-center hover:underline">
            Ver Tudo <ArrowRight size={12} className="ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {popularItems.map(item => (
            <DishCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="px-4 mt-8 max-w-7xl mx-auto">
        <div className="relative rounded-2xl overflow-hidden flex items-center bg-brand-green border border-brand-border h-40">
           <div className="absolute right-0 top-0 bottom-0 w-1/2 sm:w-2/3">
             <img src="https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=800&auto=format&fit=crop" alt="Sobremesa" className="w-full h-full object-cover opacity-70 mask-image" />
             <div className="absolute inset-0 bg-gradient-to-r from-brand-green via-brand-green/80 to-transparent"></div>
           </div>
           <div className="relative z-10 px-6 max-w-[60%]">
             <p className="text-brand-gold text-[10px] font-bold tracking-widest uppercase mb-1">Especial de Fim de Semana</p>
             <h3 className="text-xl sm:text-2xl font-serif text-white mb-3">APROVEITE 20% OFF<br/>EM TODOS OS PEDIDOS</h3>
             <Link to="/menu" className="inline-block bg-brand-gold text-black px-4 py-1.5 rounded-full text-xs font-bold">
               PEDIR AGORA
             </Link>
           </div>
        </div>
      </section>
    </div>
  );
}