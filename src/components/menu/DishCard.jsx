import { Plus, Star } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function DishCard({ item }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-brand-gray rounded-xl overflow-hidden border border-brand-border flex flex-col">
      <div className="relative h-40">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {item.badge && (
          <span className="absolute top-2 left-2 bg-brand-green text-brand-gold text-[9px] font-bold px-2 py-1 rounded-full border border-brand-gold/30 backdrop-blur-sm">
            {item.badge}
          </span>
        )}
      </div>
      <div className="p-3 flex flex-col flex-grow">
        <h3 className="text-sm font-serif font-bold text-white mb-1 leading-tight">{item.name}</h3>
        <div className="flex items-center gap-1 mb-2">
          <Star size={10} className="text-brand-gold" fill="currentColor" />
          <span className="text-[10px] text-gray-400">{item.rating} (100+)</span>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xs text-brand-gold font-medium italic">Consulte</span>
          <button 
            onClick={() => addToCart(item)}
            className="bg-brand-gold text-black p-1.5 rounded-full hover:bg-white transition-colors"
            aria-label="Adicionar ao carrinho"
          >
            <Plus size={16} strokeWidth={3} />
          </button>
        </div>
      </div>
    </div>
  );
}