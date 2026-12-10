import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="w-full">
      <section className="relative flex items-center justify-center" style={{ height: '70vh', minHeight: '500px' }}>
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1920&auto=format&fit=crop"
            alt="Ambiente do restaurante"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(10,10,10,0.75)' }}></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto mt-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
            Sabores especiais, momentos inesqueciveis.
          </h1>
          <p className="text-base md:text-lg text-gray-300 mb-8 max-w-xl mx-auto">
            Descubra uma experiencia gastronomica unica no coracao da Polana. Ingredientes frescos, cortes premium e um ambiente acolhedor.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/menu"
              className="px-8 py-3 rounded-full font-bold transition-colors duration-300"
              style={{ backgroundColor: '#FAFAFA', color: '#0A0A0A' }}
            >
              Explorar Menu
            </Link>
            <Link
              to="/agendar"
              className="px-8 py-3 rounded-full font-bold transition-colors duration-300 border-2 border-white text-white hover:bg-white hover:text-black"
            >
              Agendar Visita
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4">O Nosso Ambiente</h2>
          <div className="w-16 h-1 mx-auto" style={{ backgroundColor: '#FAFAFA' }}></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="h-64 rounded-lg overflow-hidden md:col-span-2">
            <img src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=800&auto=format&fit=crop" alt="Interior" className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
            <div className="h-30 md:h-[7.5rem] rounded-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=400&auto=format&fit=crop" alt="Detalhe" className="w-full h-full object-cover" />
            </div>
            <div className="h-30 md:h-[7.5rem] rounded-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=400&auto=format&fit=crop" alt="Mesa" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}