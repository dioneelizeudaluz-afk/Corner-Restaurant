import { RESTAURANT_INFO } from '../lib/constants.js';
import { MapPin, Clock, Star, MessageCircle, Phone } from 'lucide-react';

export default function Contact() {
  const whatsappEnabled = !!RESTAURANT_INFO.contact.whatsapp;

  return (
    <div className="py-8 px-4 max-w-md mx-auto min-h-screen">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-serif font-bold text-white mb-1">Contactar</h1>
        <p className="text-gray-400 text-xs">Estamos aqui para si. Venha nos visitar.</p>
      </div>

      <div className="space-y-4">
        <div className="p-5 rounded-xl border border-brand-border bg-brand-gray">
          <h2 className="text-lg font-serif text-white mb-3">{RESTAURANT_INFO.name}</h2>
          
          <div className="flex items-center mb-4">
            <div className="flex text-brand-gold">
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} className="opacity-40" fill="currentColor" />
            </div>
            <span className="ml-2 text-gray-300 text-xs font-medium">{RESTAURANT_INFO.rating} Estrelas</span>
          </div>

          <div className="space-y-4 text-xs text-gray-300">
            <div className="flex items-start">
              <Clock className="mr-3 text-brand-gold flex-shrink-0" size={16} />
              <div>
                <p className="font-medium text-white mb-0.5">Horario</p>
                <p>{RESTAURANT_INFO.hours.weekdays}</p>
                <p>{RESTAURANT_INFO.hours.sunday}</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <MapPin className="mr-3 text-brand-gold flex-shrink-0" size={16} />
              <div>
                <p className="font-medium text-white mb-0.5">Endereco</p>
                <p>{RESTAURANT_INFO.address}</p>
                <a href={RESTAURANT_INFO.mapLink} target="_blank" rel="noopener noreferrer" className="text-brand-gold hover:underline text-[10px] mt-1 inline-block">
                  Abrir no Google Maps
                </a>
              </div>
            </div>

            <div className="flex items-start">
              <Phone className="mr-3 text-brand-gold flex-shrink-0" size={16} />
              <div>
                <p className="font-medium text-white mb-0.5">Telefone</p>
                <p className="text-gray-500 italic">A informar brevemente</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <button
            disabled={!whatsappEnabled}
            className={`flex items-center justify-center w-full py-3 rounded-lg text-sm font-medium transition-colors duration-300 ${
              whatsappEnabled
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'text-gray-500 cursor-not-allowed border border-brand-border bg-brand-gray'
            }`}
          >
            <MessageCircle className="mr-2" size={18} />
            {whatsappEnabled ? 'Contactar via WhatsApp' : 'WhatsApp (Em breve)'}
          </button>
        </div>

        <div className="h-64 rounded-xl overflow-hidden border border-brand-border">
          <iframe
            title="Localizacao +258 Corner Restaurant"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3588.646739527239!2d32.59754731507776!3d-25.96819668355831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDU4JzA1LjUiUyAzMsKwMzUnNTkuMSJF!5e0!3m2!1spt-PT!2smz!4v1616000000000!5m2!1spt-PT!2smz"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: '256px', filter: 'grayscale(100%)' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
}