import { useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../lib/constants.js';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredItems = activeCategory === 'Todos'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">O Nosso Menu</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Uma selecao cuidadosa de pratos preparados com ingredientes frescos e paixao pela gastronomia.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {MENU_CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
              activeCategory === category
                ? 'bg-brand-gold text-brand-dark'
                : 'bg-brand-gray text-gray-300 hover:text-white hover:bg-white/10'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item) => (
          <div key={item.id} className="bg-brand-gray rounded-lg overflow-hidden border border-white/5 group">
            <div className="h-64 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-serif font-bold text-white">{item.name}</h3>
              </div>
              <p className="text-sm text-brand-gold mb-3">{item.category}</p>
              <p className="text-gray-400 text-sm line-clamp-3">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}