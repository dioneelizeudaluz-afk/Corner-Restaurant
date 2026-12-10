export const RESTAURANT_INFO = {
  name: '+258 Corner Restaurant',
  rating: 4.5,
  address: 'Rua Mateus Sansao Mutemba, No 92, Polana, Maputo, Mocambique',
  mapLink: 'https://maps.app.goo.gl/jgKnZHR6KNiMZkkm7',
  hours: {
    weekdays: 'Segunda a Sabado: 08:00 as 22:00',
    sunday: 'Domingo: Fechado',
  },
  socials: {
    instagram: '#',
    facebook: '#',
  },
  contact: {
    phone: '',
    whatsapp: '',
  }
};

export const MENU_CATEGORIES = [
  { id: 'all', label: 'Todo o Menu', icon: 'UtensilsCrossed' },
  { id: 'Trinchaf de Alcatra', label: 'Trinchaf', icon: 'Beef' },
  { id: 'Carnes e Grelhados', label: 'Carnes', icon: 'Flame' },
  { id: 'Mariscos', label: 'Mariscos', icon: 'Fish' },
  { id: 'Legumes', label: 'Legumes', icon: 'Salad' },
  { id: 'Sanduiches', label: 'Sanduiches', icon: 'Sandwich' },
  { id: 'Bebidas', label: 'Bebidas', icon: 'Coffee' }
];

export const MENU_ITEMS = [
  {
    id: 1,
    category: 'Trinchaf de Alcatra',
    name: 'Trinchaf de Alcatra',
    description: 'Corte nobre de alcatra grelhada no ponto perfeito, acompanhada de batata frita rustica e legumes salteados.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop',
    badge: 'MAIS VENDIDO',
    rating: 4.9
  },
  {
    id: 2,
    category: 'Carnes e Grelhados',
    name: 'Costeletas de Cordeiro',
    description: 'Costeletas tenras marinadas em ervas aromaticas, servidas com molho de menta.',
    image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=800&auto=format&fit=crop',
    badge: 'ESCOLHA DO CHEF',
    rating: 4.8
  },
  {
    id: 3,
    category: 'Mariscos',
    name: 'Camarao Tigre Grelhado',
    description: 'Camaroes de tamanho generoso, grelhados com manteiga de alho e limao.',
    image: 'https://images.unsplash.com/photo-1625943553852-781c6dd46faa?q=80&w=800&auto=format&fit=crop',
    badge: 'POPULAR',
    rating: 4.7
  },
  {
    id: 4,
    category: 'Legumes',
    name: 'Salada Mediterranea',
    description: 'Mix de folhas frescas, tomate cherry, queijo feta, azeitonas e vinagrete de ervas.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop',
    rating: 4.6
  },
  {
    id: 5,
    category: 'Sanduiches',
    name: 'Prego no Pao Artesanal',
    description: 'Bife de vaca grelhado, servido em pao rustico com alho, manteiga e batata a murro.',
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=800&auto=format&fit=crop',
    rating: 4.8
  },
  {
    id: 6,
    category: 'Bebidas',
    name: 'Coquetel da Casa',
    description: 'Selecao especial de frutas tropicais com um toque refrescante de hortela.',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?q=80&w=800&auto=format&fit=crop',
    rating: 4.5
  }
];