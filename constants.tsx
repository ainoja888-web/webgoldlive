
import { ClassItem, PricingPlan, ScheduleEntry } from './types';

export const CLASSES: ClassItem[] = [
  {
    id: 'boxeo',
    title: 'BOXEO',
    description: 'Contacto, técnica de golpeo y trabajo cardiovascular intenso.',
    intensity: 5,
    imageUrl: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=2070'
  },
  {
    id: 'body-combat',
    title: 'BODY COMBAT',
    description: 'Artes marciales coreografiadas para quemar calorías al ritmo de la música.',
    intensity: 5,
    imageUrl: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1974'
  },
  {
    id: 'hiit',
    title: 'H.I.I.T.',
    description: 'Entrenamiento de intervalos de alta intensidad para máxima eficiencia.',
    intensity: 4,
    imageUrl: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=2050'
  },
  {
    id: 'pilates',
    title: 'PILATES',
    description: 'Control postural, flexibilidad y fortalecimiento del core profundo.',
    intensity: 3,
    imageUrl: 'https://images.unsplash.com/photo-1518611012118-296072bb5604?q=80&w=2070'
  },
  {
    id: 'body-pump',
    title: 'BODY PUMP',
    description: 'Trabajo con pesas y barras para tonificar todo el cuerpo.',
    intensity: 4,
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070'
  },
  {
    id: 'gap',
    title: 'G.A.P.',
    description: 'Glúteos, Abdominales y Piernas. Entrenamiento localizado y eficaz.',
    intensity: 3,
    imageUrl: 'https://images.unsplash.com/photo-1434596922112-19c563067271?q=80&w=2070'
  }
];

export const PRICING: PricingPlan[] = [
  { name: 'GIMNASIO', price: '39,95€', period: '/mes' },
  { name: 'BOXEO (1 DÍA)', price: '30,00€', period: '/mes' },
  { name: 'BOXEO (2 DÍAS)', price: '32,00€', period: '/mes' }
];

export const SCHEDULE: ScheduleEntry[] = [
  {
    time: '09:30',
    monday: 'GAP',
    tuesday: 'PILATES',
    wednesday: 'TOTAL BODY',
    thursday: 'PILATES',
    friday: 'HIIT'
  },
  {
    time: '19:30',
    monday: 'BODY COMBAT',
    tuesday: 'HIIT',
    wednesday: 'BODY COMBAT',
    thursday: 'BODY COMBAT',
    friday: 'BOXEO'
  },
  {
    time: '20:30',
    monday: 'BOXEO',
    tuesday: 'BODY COMBAT',
    wednesday: 'BOXEO',
    thursday: 'BODY PUMP',
    friday: 'BOXEO'
  }
];

export const CONTACT_INFO = {
  address: 'Alfonso R. Castelao, 15, Bueu',
  hours: [
    { label: 'Lunes a Viernes', value: '08:30 – 22:30' },
    { label: 'Sábados', value: '10:00 – 14:00' },
    { label: 'Domingos', value: 'Cerrado' }
  ],
  phone: '34620515384'
};
