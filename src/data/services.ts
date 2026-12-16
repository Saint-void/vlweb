export type ServiceCategoryId =
  | 'skin'
  | 'beauty'
  | 'body'
  | 'wellness'
  | 'intimate'
  | 'training';

export interface ServiceCategory {
  id: ServiceCategoryId;
  name: string;
  services: string[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'skin',
    name: 'Facial & Skin Treatments',
    services: [
      'Facials',
      'Body exfoliation',
      'Stretchmark removal',
      'Fine lines & wrinkles reduction',
      'Hyperhidrosis treatment',
      'Skin tag removal',
      'Keloid removal',
      'Back facials',
      'Skin tightening',
      'PDO threads',
      'Botox',
    ],
  },
  {
    id: 'beauty',
    name: 'Hair, Nails & Beauty',
    services: [
      'Waxing',
      'Laser hair removal',
      'Tattoo removal',
      'Manicure',
      'Pedicure',
      'Teeth whitening',
    ],
  },
  {
    id: 'body',
    name: 'Body Sculpting & Enhancement',
    services: [
      'Body cavitation',
      'Fat freezing',
      'Fat dissolving injection',
      'Vacuum butt, breast & hips enlargement',
      'Dermal fillers for butt & hips enlargement',
      'PRP butt & hips enlargement',
    ],
  },
  {
    id: 'wellness',
    name: 'Spa & Wellness',
    services: [
      'Massage',
      'Sauna bath',
      'Infusions (whitening, glowing, etc.)',
      'Vitamin B12 shot',
    ],
  },
  {
    id: 'intimate',
    name: 'Intimate & Aesthetic Care',
    services: [
      'Vagacials',
      'Inner thigh facials',
      'Vagina tightening',
      'Orgasm shot',
      'P-shot (erectile dysfunction treatment)',
    ],
  },
  {
    id: 'training',
    name: 'AI Facial Analysis',
    services: ['AI facial skin scan'],
  },
];
