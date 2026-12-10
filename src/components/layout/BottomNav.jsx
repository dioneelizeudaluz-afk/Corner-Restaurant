import { Link, useLocation } from 'react-router-dom';
import { Home, UtensilsCrossed, ShoppingBag, Calendar, MoreHorizontal } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function BottomNav() {
  const location = useLocation();
  const { setIsCartOpen } = useCart();

  const links = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/menu', label: 'Menu', icon: UtensilsCrossed },
    { action: 'cart', label: 'Order Online', icon: ShoppingBag },
    { path: '/agendar', label: 'Reservations', icon: Calendar },
    { path: '/contactar', label: 'More', icon: MoreHorizontal },
  ];

  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 z-50"
      style={{ 
        backgroundColor: '#1A1A1A', 
        borderTop: '1px solid #2A2A2A',
        paddingBottom: 'env(safe-area-inset-bottom)'
      }}
    >
      <div className="max-w-3xl mx-auto flex justify-around items-center h-16">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = link.path ? location.pathname === link.path : false;
          
          if (link.action === 'cart') {
            return (
              <button
                key={link.label}
                onClick={() => setIsCartOpen(true)}
                className="flex flex-col items-center justify-center -mt-6 bg-brand-gold rounded-full h-14 w-14 shadow-lg shadow-brand-gold/20"
                aria-label="Abrir carrinho"
              >
                <Icon size={24} className="text-black" />
                <span className="text-[9px] text-black font-bold mt-0.5">{link.label}</span>
              </button>
            );
          }

          return (
            <Link
              key={link.path}
              to={link.path}
              className="flex flex-col items-center justify-center py-2 px-2 flex-1 transition-colors duration-200"
              style={{ color: isActive ? '#C5A059' : '#888888' }}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 1.5} />
              <span className="text-[10px] mt-1 font-medium">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}