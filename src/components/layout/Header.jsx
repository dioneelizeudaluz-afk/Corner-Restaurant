import { Link } from 'react-router-dom';
import { Menu, User, ShoppingCart, Search, SlidersHorizontal } from 'lucide-react';
import Logo from './Logo';
import { useCart } from '../../context/CartContext';

export default function Header() {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <header className="bg-brand-dark sticky top-0 z-40 border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top Row */}
        <div className="flex items-center justify-between py-3">
          <button className="text-white p-1" aria-label="Menu lateral">
            <Menu size={24} />
          </button>
          
          <Link to="/" className="flex flex-col items-center text-center">
            <Logo size={55} />
            <span className="font-serif text-sm font-bold tracking-widest text-white mt-1.5">
              +258 CORNER
            </span>
            <span className="text-[8px] tracking-[0.3em] text-brand-gold uppercase">
              Restaurant
            </span>
          </Link>
          
          <div className="flex items-center gap-4">
            <button className="text-white p-1" aria-label="Perfil">
              <User size={22} />
            </button>
            <button onClick={() => setIsCartOpen(true)} className="text-white p-1 relative" aria-label="Carrinho">
              <ShoppingCart size={22} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-gold text-black text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Search Row */}
        <div className="pb-3 flex gap-2">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search for dishes, cuisines..."
              className="w-full bg-brand-gray text-white text-sm rounded-full py-3 pl-10 pr-4 border border-brand-border focus:outline-none focus:border-brand-gold"
            />
          </div>
          <button className="bg-brand-gold text-black p-3 rounded-full flex-shrink-0" aria-label="Filtros">
            <SlidersHorizontal size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}