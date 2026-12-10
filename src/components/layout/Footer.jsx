import { MapPin, Clock, Instagram, Facebook } from 'lucide-react';
import { RESTAURANT_INFO } from '../../lib/constants';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: '#000000', borderTop: '1px solid #333333', paddingBottom: '80px' }}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <Logo size={80} />
            <h3 className="text-white font-serif text-lg font-bold mt-4 mb-2">+258 CORNER RESTAURANT</h3>
            <p className="text-gray-400 text-sm mb-4">
              Sabores especiais, momentos inesqueciveis.
            </p>
            <div className="flex space-x-4">
              <a href={RESTAURANT_INFO.socials.instagram} className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href={RESTAURANT_INFO.socials.facebook} className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div className="text-center md:text-left">
            <h4 className="text-white font-medium mb-4">Contactos e Horarios</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start justify-center md:justify-start">
                <MapPin size={18} className="mr-2 text-white flex-shrink-0 mt-0.5" />
                <span>{RESTAURANT_INFO.address}</span>
              </li>
              <li className="flex items-start justify-center md:justify-start">
                <Clock size={18} className="mr-2 text-white flex-shrink-0 mt-0.5" />
                <div>
                  <p>{RESTAURANT_INFO.hours.weekdays}</p>
                  <p>{RESTAURANT_INFO.hours.sunday}</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h4 className="text-white font-medium mb-4">Avaliacao</h4>
            <div className="flex items-center justify-center md:justify-start">
              <span className="text-2xl font-bold text-white mr-2">{RESTAURANT_INFO.rating}</span>
              <span className="text-gray-400 text-sm">/ 5.0 Estrelas</span>
            </div>
            <p className="text-gray-500 text-xs mt-2">Baseado em avaliacoes de clientes.</p>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-xs">
            &copy; {currentYear} {RESTAURANT_INFO.name}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}