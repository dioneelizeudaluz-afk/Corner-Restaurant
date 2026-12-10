import { Link } from 'react-router-dom';
import { MapPin, Clock, Instagram, Facebook } from 'lucide-react';
import { RESTAURANT_INFO } from '../../lib/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-brand-gold font-serif text-xl font-bold mb-4">+258 CORNER RESTAURANT</h3>
            <p className="text-gray-400 text-sm mb-4">
              Sabores especiais, momentos inesqueciveis. A sua experiencia gastronomica premium em Maputo.
            </p>
            <div className="flex space-x-4">
              <a href={RESTAURANT_INFO.socials.instagram} className="text-gray-400 hover:text-brand-gold transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href={RESTAURANT_INFO.socials.facebook} className="text-gray-400 hover:text-brand-gold transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-4">Navegacao</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-brand-gold transition-colors">Inicio</Link></li>
              <li><Link to="/menu" className="hover:text-brand-gold transition-colors">Menu</Link></li>
              <li><Link to="/agendar" className="hover:text-brand-gold transition-colors">Agendar</Link></li>
              <li><Link to="/contactar" className="hover:text-brand-gold transition-colors">Contactar</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4">Contactos e Horarios</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start">
                <MapPin size={18} className="mr-2 text-brand-gold flex-shrink-0 mt-0.5" />
                <span>{RESTAURANT_INFO.address}</span>
              </li>
              <li className="flex items-start">
                <Clock size={18} className="mr-2 text-brand-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p>{RESTAURANT_INFO.hours.weekdays}</p>
                  <p>{RESTAURANT_INFO.hours.sunday}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} {RESTAURANT_INFO.name}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}