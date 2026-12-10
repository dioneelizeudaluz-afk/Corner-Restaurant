import { useState } from 'react';
import { MENU_ITEMS } from '../lib/constants.js';
import CategoryBar from '../components/menu/CategoryBar';
import DishCard from '../components/menu/DishCard';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredItems = activeCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="pb-12 min-h-screen">
      <div className="pt-6 pb-2 text-center">
        <h1 className="text-2xl font-serif font-bold text-white">Explorar Menu</h1>
      </div>

      <div className="max-w-7xl mx-auto">
        <CategoryBar activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      </div>

      <div className="px-4 max-w-7xl mx-auto mt-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filteredItems.map((item) => (
            <DishCard key={item.id} item={item} />
          ))}
        </div>
        {filteredItems.length === 0 && (
          <p className="text-center text-gray-500 mt-10">Nenhum prato encontrado nesta categoria.</p>
        )}
      </div>
    </div>
  );
}