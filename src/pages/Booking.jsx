import { useState } from 'react';
import { MENU_ITEMS } from '../lib/constants.js';
import { useCart } from '../context/CartContext';

export default function Booking() {
  const { cartItems } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    meals: cartItems.map(i => i.name),
    notes: ''
  });
  const [errors, setErrors] = useState({});
  const [showSummary, setShowSummary] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        meals: checked
          ? [...prev.meals, value]
          : prev.meals.filter(meal => meal !== value)
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Nome e obrigatorio';
    if (!formData.phone.trim()) newErrors.phone = 'Telefone e obrigatorio';
    if (!formData.date) newErrors.date = 'Data e obrigatoria';
    else if (formData.date < today) newErrors.date = 'Data nao pode ser no passado';
    if (!formData.time) newErrors.time = 'Hora e obrigatoria';
    if (!formData.guests || formData.guests < 1) newErrors.guests = 'Numero de pessoas invalido';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setShowSummary(true);
    }
  };

  const handleConfirm = () => {
    setShowSummary(false);
    setFormData({ name: '', phone: '', date: '', time: '', guests: '2', meals: [], notes: '' });
  };

  if (showSummary) {
    return (
      <div className="py-8 px-4 max-w-md mx-auto min-h-screen">
        <div className="p-6 rounded-xl border border-brand-border bg-brand-gray">
          <h2 className="text-2xl font-serif text-white mb-6 text-center">Resumo do Agendamento</h2>
          <div className="space-y-3 text-gray-300 text-sm">
            <p><strong className="text-brand-gold">Nome:</strong> {formData.name}</p>
            <p><strong className="text-brand-gold">Telefone:</strong> {formData.phone}</p>
            <p><strong className="text-brand-gold">Data:</strong> {formData.date} as {formData.time}</p>
            <p><strong className="text-brand-gold">Pessoas:</strong> {formData.guests}</p>
            {formData.meals.length > 0 && (
              <div>
                <strong className="text-brand-gold block mb-1">Refeicoes:</strong>
                <ul className="list-disc list-inside">
                  {formData.meals.map(m => <li key={m}>{m}</li>)}
                </ul>
              </div>
            )}
            {formData.notes && <p><strong className="text-brand-gold">Notas:</strong> {formData.notes}</p>}
          </div>
          <div className="mt-6 flex flex-col gap-3">
            <button onClick={() => setShowSummary(false)} className="py-3 border border-brand-border text-white rounded-lg hover:bg-white/5 transition text-sm">Voltar</button>
            <button onClick={handleConfirm} className="py-3 bg-brand-gold text-black font-bold rounded-lg hover:bg-yellow-600 transition text-sm">Solicitar Agendamento</button>
          </div>
          <p className="text-[10px] text-center text-gray-500 mt-4">Nota: Esta e uma solicitacao. A reserva sera confirmada apos contacto.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8 px-4 max-w-md mx-auto min-h-screen">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-serif font-bold text-white mb-1">Agendar Visita</h1>
        <p className="text-gray-400 text-xs">Preencha os dados abaixo para solicitar a sua reserva.</p>
      </div>

      <form onSubmit={handleSubmit} className="p-5 rounded-xl border border-brand-border space-y-4 bg-brand-gray">
        <div>
          <label className="block text-xs font-medium text-gray-300 mb-1">Nome Completo *</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-brand-dark border border-brand-border rounded-lg p-3 text-white focus:outline-none focus:border-brand-gold text-sm" />
          {errors.name && <p className="text-red-500 text-[10px] mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-300 mb-1">Telefone *</label>
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-brand-dark border border-brand-border rounded-lg p-3 text-white focus:outline-none focus:border-brand-gold text-sm" />
          {errors.phone && <p className="text-red-500 text-[10px] mt-1">{errors.phone}</p>}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Data *</label>
            <input type="date" name="date" min={today} value={formData.date} onChange={handleChange} className="w-full bg-brand-dark border border-brand-border rounded-lg p-3 text-white focus:outline-none focus:border-brand-gold text-sm [color-scheme:dark]" />
            {errors.date && <p className="text-red-500 text-[10px] mt-1">{errors.date}</p>}
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">Hora *</label>
            <input type="time" name="time" value={formData.time} onChange={handleChange} className="w-full bg-brand-dark border border-brand-border rounded-lg p-3 text-white focus:outline-none focus:border-brand-gold text-sm [color-scheme:dark]" />
            {errors.time && <p className="text-red-500 text-[10px] mt-1">{errors.time}</p>}
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-300 mb-1">Pessoas *</label>
          <input type="number" name="guests" min="1" value={formData.guests} onChange={handleChange} className="w-full bg-brand-dark border border-brand-border rounded-lg p-3 text-white focus:outline-none focus:border-brand-gold text-sm" />
          {errors.guests && <p className="text-red-500 text-[10px] mt-1">{errors.guests}</p>}
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-300 mb-1">Refeicoes de Interesse</label>
          <div className="grid grid-cols-1 gap-2 max-h-32 overflow-y-auto p-3 rounded-lg bg-brand-dark border border-brand-border">
            {MENU_ITEMS.map(item => (
              <label key={item.id} className="flex items-center space-x-2 text-xs text-gray-300 cursor-pointer">
                <input type="checkbox" name="meals" value={item.name} checked={formData.meals.includes(item.name)} onChange={handleChange} className="rounded border-brand-border bg-brand-dark text-brand-gold focus:ring-brand-gold" />
                <span>{item.name}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-300 mb-1">Observacoes</label>
          <textarea name="notes" value={formData.notes} onChange={handleChange} rows="2" className="w-full bg-brand-dark border border-brand-border rounded-lg p-3 text-white focus:outline-none focus:border-brand-gold text-sm"></textarea>
        </div>

        <button type="submit" className="w-full bg-brand-gold text-black font-bold py-3 rounded-lg hover:bg-yellow-600 transition-colors text-sm">
          Solicitar Agendamento
        </button>
      </form>
    </div>
  );
}