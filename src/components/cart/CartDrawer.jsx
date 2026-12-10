import { X, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';

export default function CartDrawer() {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, clearCart, totalItems } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm" 
        onClick={() => setIsCartOpen(false)}
      ></div>
      <div className="relative w-full max-w-sm bg-brand-dark h-full border-l border-brand-border flex flex-col shadow-2xl animate-slide-in">
        <div className="flex items-center justify-between p-4 border-b border-brand-border">
          <h2 className="text-lg font-serif text-white flex items-center">
            <ShoppingBag className="mr-2 text-brand-gold" size={20} />
            O Seu Pedido
          </h2>
          <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-white p-1">
            <X size={24} />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag size={48} className="text-gray-600 mb-4" />
              <p className="text-gray-400 text-sm">O seu carrinho esta vazio.</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="mt-4 text-brand-gold text-sm underline"
              >
                Explorar o Menu
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {cartItems.map((item) => (
                <li key={item.id} className="flex gap-3 bg-brand-gray p-3 rounded-lg border border-brand-border">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">{item.name}</h4>
                      <p className="text-xs text-gray-400">Qtd: {item.quantity}</p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 text-xs flex items-center hover:text-red-400 w-max"
                    >
                      <Trash2 size={12} className="mr-1" /> Remover
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-4 border-t border-brand-border bg-brand-dark">
            <div className="flex justify-between text-sm text-gray-300 mb-4">
              <span>Total de Itens:</span>
              <span className="font-bold text-white">{totalItems}</span>
            </div>
            <Link
              to="/agendar"
              onClick={() => setIsCartOpen(false)}
              className="block w-full bg-brand-gold text-black text-center font-bold py-3 rounded-lg hover:bg-yellow-600 transition-colors"
            >
              Agendar com estes itens
            </Link>
            <button 
              onClick={clearCart}
              className="w-full text-center text-xs text-gray-500 hover:text-red-500 mt-3"
            >
              Limpar carrinho
            </button>
          </div>
        )}
      </div>
    </div>
  );
}