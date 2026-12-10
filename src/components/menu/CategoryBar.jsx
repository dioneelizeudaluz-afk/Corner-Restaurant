import { MENU_CATEGORIES } from '../../lib/constants';
import { UtensilsCrossed, Beef, Flame, Fish, Salad, Sandwich, Coffee } from 'lucide-react';

const IconMap = {
  UtensilsCrossed: UtensilsCrossed,
  Beef: Beef,
  Flame: Flame,
  Fish: Fish,
  Salad: Salad,
  Sandwich: Sandwich,
  Coffee: Coffee
};

export default function CategoryBar({ activeCategory, setActiveCategory }) {
  return (
    <div className="flex overflow-x-auto no-scrollbar gap-4 py-4 px-4">
      {MENU_CATEGORIES.map((cat) => {
        const Icon = IconMap[cat.icon] || UtensilsCrossed;
        const isActive = activeCategory === cat.id;
        
        return (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex flex-col items-center flex-shrink-0 gap-2 transition-all duration-200`}
          >
            <div 
              className={`w-14 h-14 rounded-full flex items-center justify-center border transition-colors ${
                isActive 
                  ? 'bg-brand-gold border-brand-gold text-black' 
                  : 'bg-brand-gray border-brand-border text-gray-400 hover:text-white'
              }`}
            >
              <Icon size={24} />
            </div>
            <span className={`text-xs font-medium ${isActive ? 'text-brand-gold' : 'text-gray-400'}`}>
              {cat.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}