import { RESTAURANT_INFO } from '../lib/constants.js';
import { MapPin, Clock, Star, MessageCircle, Phone } from 'lucide-react';

export default function Contact() {
  const whatsappEnabled = !!RESTAURANT_INFO.contact.whatsapp;

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Contactar</h1>
        <p className="text-gray-400">Estamos aqui para si. Venha nos visitar ou entre em contacto.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="bg-brand-gray p-6 rounded-lg border border-white/5">
            <h2 className="text-2xl font-serif text-white mb-6">{RESTAURANT_INFO.name}</h2>
            
            <div className="flex items-center mb-6">
              <div className="flex text-brand-gold">
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} className="opacity-50" fill="currentColor" />
              </div>
              <span className="ml-2 text-gray-300 font-medium">{RESTAURANT_INFO.rating} Estrelas</span>
            </div>

            <div className="space-y-4 text-gray-300">
              <div className="flex items-start">
                <Clock className="mr-3 text-brand-gold flex-shrink-0" size={20} />
                <div>
                  <p className="font-medium text-white">Horario</p>
                  <p>{RESTAURANT_INFO.hours.weekdays}</p>
                  <p>{RESTAURANT_INFO.hours.sunday}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <MapPin className="mr-3 text-brand-gold flex-shrink-0" size={20} />
                <div>
                  <p className="font-medium text-white">Endereco</p>
                  <p>{RESTAURANT_INFO.address}</p>
                  <a href={RESTAURANT_INFO.mapLink} target="_blank" rel="noopener noreferrer" className="text-brand-gold hover:underline text-sm mt-1 inline-block">
                    Abrir no Google Maps
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="mr-3 text-brand-gold flex-shrink-0" size={20} />
                <div>
                  <p className="font-medium text-white">Telefone</p>
                  <p className="text-gray-400 italic">A informar brevemente</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              disabled={!whatsappEnabled}
              className={`flex items-center justify-center w-full py-4 rounded font-medium transition-colors duration-300 ${
                whatsappEnabled
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-brand-gray text-gray-500 cursor-not-allowed border border-white/10'
              }`}
            >
              <MessageCircle className="mr-2" size={20} />
              {whatsappEnabled ? 'Contactar via WhatsApp' : 'WhatsApp (Em breve)'}
            </button>
          </div>
        </div>

        <div className="h-80 lg:h-auto min-h-[400px] bg-brand-gray rounded-lg overflow-hidden border border-white/5">
          <iframe
            title="Localizacao +258 Corner Restaurant"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3588.646739527239!2d32.59754731507776!3d-25.96819668355831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDU4JzA1LjUiUyAzMsKwMzUnNTkuMSJF!5e0!3m2!1spt-PT!2smz!4v1616000000000!5m2!1spt-PT!2smz"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: '400px' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
          ></iframe>
        </div>
      </div>
    </div>
  );
}