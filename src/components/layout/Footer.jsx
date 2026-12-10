import { MapPin, Clock, Instagram, Facebook } from 'lucide-react';
import { RESTAURANT_INFO } from '../../lib/constants';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: '#050505', borderTop: '1px solid #2A2A2A', paddingBottom: '80px' }}>
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <Logo size={70} />
            <h3 className="text-white font-serif text-base font-bold mt-3 mb-1">+258 CORNER RESTAURANT</h3>
            <p className="text-gray-500 text-xs mb-4">
              Sabores especiais, momentos inesqueciveis.
            </p>
            <div className="flex space-x-4">
              <a href={RESTAURANT_INFO.socials.instagram} className="text-gray-500 hover:text-brand-gold transition-colors" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href={RESTAURANT_INFO.socials.facebook} className="text-gray-500 hover:text-brand-gold transition-colors" aria-label="Facebook">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div className="text-center md:text-left">
            <h4 className="text-white text-sm font-medium mb-3">Contactos e Horarios</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li className="flex items-start justify-center md:justify-start">
                <MapPin size={14} className="mr-2 text-brand-gold flex-shrink-0 mt-0.5" />
                <span>{RESTAURANT_INFO.address}</span>
              </li>
              <li className="flex items-start justify-center md:justify-start">
                <Clock size={14} className="mr-2 text-brand-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p>{RESTAURANT_INFO.hours.weekdays}</p>
                  <p>{RESTAURANT_INFO.hours.sunday}</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h4 className="text-white text-sm font-medium mb-3">Avaliacao</h4>
            <div className="flex items-center justify-center md:justify-start">
              <span className="text-xl font-bold text-brand-gold mr-2">{RESTAURANT_INFO.rating}</span>
              <span className="text-gray-500 text-xs">/ 5.0 Estrelas</span>
            </div>
            <p className="text-gray-600 text-[10px] mt-1">Baseado em avaliacoes de clientes.</p>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-brand-border text-center">
          <p className="text-gray-600 text-[10px]">
            &copy; {currentYear} {RESTAURANT_INFO.name}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}