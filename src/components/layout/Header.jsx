import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Header() {
  return (
    <header 
      className="fixed top-0 left-0 right-0 z-40"
      style={{ 
        backgroundColor: 'rgba(10,10,10,0.95)', 
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid #333333',
        height: '70px'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-center">
        <Link to="/" className="flex items-center gap-3">
          <Logo size={45} />
          <span className="font-serif text-lg font-bold tracking-wide text-white">
            +258 CORNER RESTAURANT
          </span>
        </Link>
      </div>
    </header>
  );
}