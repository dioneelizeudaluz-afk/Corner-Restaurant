import { useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../lib/constants.js';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredItems = activeCategory === 'Todos'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="py-12 px-4 max-w-7xl mx-auto min-h-screen">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-white mb-2">O Nosso Menu</h1>
        <p className="text-gray-400 text-sm max-w-xl mx-auto">
          Uma selecao cuidadosa de pratos preparados com ingredientes frescos.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {MENU_CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-colors duration-200 border ${
              activeCategory === category
                ? 'bg-white text-black border-white'
                : 'bg-transparent text-gray-300 border-gray-600 hover:border-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div key={item.id} className="rounded-lg overflow-hidden border border-gray-800">
            <div className="h-56 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-4" style={{ backgroundColor: '#1A1A1A' }}>
              <h3 className="text-lg font-serif font-bold text-white mb-1">{item.name}</h3>
              <p className="text-xs text-gray-400 mb-2 uppercase tracking-wide">{item.category}</p>
              <p className="text-gray-400 text-sm line-clamp-2">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}