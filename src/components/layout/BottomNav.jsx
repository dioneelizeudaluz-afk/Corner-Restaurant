import { Link, useLocation } from 'react-router-dom';
import { Home, UtensilsCrossed, Calendar, Phone } from 'lucide-react';

export default function BottomNav() {
  const location = useLocation();

  const links = [
    { path: '/', label: 'Inicio', icon: Home },
    { path: '/menu', label: 'Menu', icon: UtensilsCrossed },
    { path: '/agendar', label: 'Agendar', icon: Calendar },
    { path: '/contactar', label: 'Contactar', icon: Phone },
  ];

  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 z-50"
      style={{ 
        backgroundColor: '#1A1A1A', 
        borderTop: '1px solid #333333',
        paddingBottom: 'env(safe-area-inset-bottom)'
      }}
    >
      <div className="max-w-3xl mx-auto flex justify-around items-center">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          
          return (
            <Link
              key={link.path}
              to={link.path}
              className="flex flex-col items-center justify-center py-3 px-2 flex-1 transition-colors duration-200"
              style={{ color: isActive ? '#FFFFFF' : '#888888' }}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 1.5} />
              <span className="text-xs mt-1 font-medium">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}