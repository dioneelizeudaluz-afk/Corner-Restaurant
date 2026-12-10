import { useState } from 'react';
import { MENU_ITEMS } from '../lib/constants.js';

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    meals: [],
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
      <div className="py-12 px-4 max-w-2xl mx-auto min-h-screen">
        <div className="p-6 rounded-lg border border-gray-700" style={{ backgroundColor: '#1A1A1A' }}>
          <h2 className="text-2xl font-serif text-white mb-6 text-center">Resumo do Agendamento</h2>
          <div className="space-y-3 text-gray-300 text-sm">
            <p><strong className="text-white">Nome:</strong> {formData.name}</p>
            <p><strong className="text-white">Telefone:</strong> {formData.phone}</p>
            <p><strong className="text-white">Data:</strong> {formData.date} as {formData.time}</p>
            <p><strong className="text-white">Pessoas:</strong> {formData.guests}</p>
            {formData.meals.length > 0 && (
              <div>
                <strong className="text-white block mb-1">Refeicoes:</strong>
                <ul className="list-disc list-inside">
                  {formData.meals.map(m => <li key={m}>{m}</li>)}
                </ul>
              </div>
            )}
            {formData.notes && <p><strong className="text-white">Notas:</strong> {formData.notes}</p>}
          </div>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button onClick={() => setShowSummary(false)} className="flex-1 py-3 border border-gray-600 text-white rounded hover:bg-white/5 transition">Voltar</button>
            <button onClick={handleConfirm} className="flex-1 py-3 bg-white text-black font-bold rounded hover:bg-gray-200 transition">Solicitar Agendamento</button>
          </div>
          <p className="text-xs text-center text-gray-500 mt-4">Nota: Esta e uma solicitacao. A reserva sera confirmada apos contacto.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 px-4 max-w-2xl mx-auto min-h-screen">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-serif font-bold text-white mb-2">Agendar Visita</h1>
        <p className="text-gray-400 text-sm">Preencha os dados abaixo para solicitar a sua reserva.</p>
      </div>

      <form onSubmit={handleSubmit} className="p-5 md:p-8 rounded-lg border border-gray-800 space-y-5" style={{ backgroundColor: '#1A1A1A' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Nome Completo *</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full rounded p-3 text-white focus:outline-none focus:ring-1 focus:ring-white" style={{ backgroundColor: '#0A0A0A', border: '1px solid #333' }} />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Telefone *</label>
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full rounded p-3 text-white focus:outline-none focus:ring-1 focus:ring-white" style={{ backgroundColor: '#0A0A0A', border: '1px solid #333' }} />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Data *</label>
            <input type="date" name="date" min={today} value={formData.date} onChange={handleChange} className="w-full rounded p-3 text-white focus:outline-none focus:ring-1 focus:ring-white" style={{ backgroundColor: '#0A0A0A', border: '1px solid #333', colorScheme: 'dark' }} />
            {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Hora *</label>
            <input type="time" name="time" value={formData.time} onChange={handleChange} className="w-full rounded p-3 text-white focus:outline-none focus:ring-1 focus:ring-white" style={{ backgroundColor: '#0A0A0A', border: '1px solid #333', colorScheme: 'dark' }} />
            {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Pessoas *</label>
            <input type="number" name="guests" min="1" value={formData.guests} onChange={handleChange} className="w-full rounded p-3 text-white focus:outline-none focus:ring-1 focus:ring-white" style={{ backgroundColor: '#0A0A0A', border: '1px solid #333' }} />
            {errors.guests && <p className="text-red-500 text-xs mt-1">{errors.guests}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Refeicoes de Interesse</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto p-3 rounded" style={{ backgroundColor: '#0A0A0A', border: '1px solid #333' }}>
            {MENU_ITEMS.map(item => (
              <label key={item.id} className="flex items-center space-x-2 text-sm text-gray-300 cursor-pointer">
                <input type="checkbox" name="meals" value={item.name} checked={formData.meals.includes(item.name)} onChange={handleChange} className="rounded" />
                <span>{item.name}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Observacoes Adicionais</label>
          <textarea name="notes" value={formData.notes} onChange={handleChange} rows="3" className="w-full rounded p-3 text-white focus:outline-none focus:ring-1 focus:ring-white" style={{ backgroundColor: '#0A0A0A', border: '1px solid #333' }}></textarea>
        </div>

        <button type="submit" className="w-full bg-white text-black font-bold py-4 rounded hover:bg-gray-200 transition-colors duration-300">
          Solicitar Agendamento
        </button>
      </form>
    </div>
  );
}