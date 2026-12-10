import { useState } from 'react';
import { MENU_ITEMS } from '../lib/constants';
import { CheckCircle2 } from 'lucide-react';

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
    // Estrutura preparada para futura integracao
    // Aqui seria enviado para WhatsApp ou API
    setShowSummary(false);
    setFormData({ name: '', phone: '', date: '', time: '', guests: '2', meals: [], notes: '' });
    alert('Solicitacao de agendamento registada localmente. A integracao externa sera ativada em breve.');
  };

  if (showSummary) {
    return (
      <div className="py-20 px-4 max-w-2xl mx-auto min-h-screen">
        <div className="bg-brand-gray p-8 rounded-lg border border-brand-gold/30">
          <h2 className="text-3xl font-serif text-white mb-6 text-center">Resumo do Agendamento</h2>
          <div className="space-y-4 text-gray-300">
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
          <div className="mt-8 flex gap-4">
            <button onClick={() => setShowSummary(false)} className="flex-1 py-3 border border-gray-500 text-white rounded hover:bg-white/5">Voltar</button>
            <button onClick={handleConfirm} className="flex-1 py-3 bg-brand-gold text-brand-dark font-medium rounded hover:bg-yellow-600">Solicitar Agendamento</button>
          </div>
          <p className="text-xs text-center text-gray-500 mt-4">Nota: Esta e uma solicitacao. A reserva sera confirmada apos contacto.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto min-h-screen">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-serif font-bold text-white mb-4">Agendar Visita</h1>
        <p className="text-gray-400">Preencha os dados abaixo para solicitar a sua reserva.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-brand-gray p-6 md:p-8 rounded-lg border border-white/5 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Nome Completo *</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-brand-dark border border-white/10 rounded p-3 text-white focus:border-brand-gold focus:outline-none" />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Telefone *</label>
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-brand-dark border border-white/10 rounded p-3 text-white focus:border-brand-gold focus:outline-none" />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Data *</label>
            <input type="date" name="date" min={today} value={formData.date} onChange={handleChange} className="w-full bg-brand-dark border border-white/10 rounded p-3 text-white focus:border-brand-gold focus:outline-none [color-scheme:dark]" />
            {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Hora *</label>
            <input type="time" name="time" value={formData.time} onChange={handleChange} className="w-full bg-brand-dark border border-white/10 rounded p-3 text-white focus:border-brand-gold focus:outline-none [color-scheme:dark]" />
            {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Pessoas *</label>
            <input type="number" name="guests" min="1" value={formData.guests} onChange={handleChange} className="w-full bg-brand-dark border border-white/10 rounded p-3 text-white focus:border-brand-gold focus:outline-none" />
            {errors.guests && <p className="text-red-500 text-xs mt-1">{errors.guests}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Refeicoes de Interesse</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto p-2 bg-brand-dark rounded border border-white/10">
            {MENU_ITEMS.map(item => (
              <label key={item.id} className="flex items-center space-x-2 text-sm text-gray-300 cursor-pointer">
                <input type="checkbox" name="meals" value={item.name} checked={formData.meals.includes(item.name)} onChange={handleChange} className="rounded border-white/20 bg-brand-dark text-brand-gold focus:ring-brand-gold" />
                <span>{item.name}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Observacoes Adicionais</label>
          <textarea name="notes" value={formData.notes} onChange={handleChange} rows="3" className="w-full bg-brand-dark border border-white/10 rounded p-3 text-white focus:border-brand-gold focus:outline-none"></textarea>
        </div>

        <button type="submit" className="w-full bg-brand-gold text-brand-dark font-bold py-4 rounded hover:bg-yellow-600 transition-colors duration-300">
          Solicitar Agendamento
        </button>
      </form>
    </div>
  );
}