import { Location, MenuItem } from './types';

export const LOCATIONS: Location[] = [
  {
    id: 'roma',
    name: 'Roma Norte',
    address: 'Orizaba 87, Col. Roma Norte',
    hours: 'Lun–Dom · 7:00 – 20:00',
    coords: { x: 34, y: 35 },
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=800&fit=crop&q=80'
  },
  {
    id: 'condesa',
    name: 'Condesa',
    address: 'Av. Amsterdam 180, Col. Condesa',
    hours: 'Lun–Dom · 7:00 – 21:00',
    coords: { x: 52, y: 28 },
    image: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=600&h=800&fit=crop&q=80'
  },
  {
    id: 'polanco',
    name: 'Polanco',
    address: 'Horacio 215, Col. Polanco',
    hours: 'Lun–Dom · 7:30 – 21:00',
    coords: { x: 66, y: 34 },
    image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=600&h=800&fit=crop&q=80'
  },
  {
    id: 'juarez',
    name: 'Juárez',
    address: 'Balderas 120, Col. Juárez',
    hours: 'Lun–Vie · 7:00 – 19:00',
    coords: { x: 38, y: 58 },
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=800&fit=crop&q=80'
  }
];

export const MENU_ITEMS: MenuItem[] = [
  {
    name: 'Espresso Clásico',
    price: '$65',
    description: 'Doble shot, crema dorada. Grano mexicano de especialidad.',
    icon: 'coffee'
  },
  {
    name: 'Croissant de Mantequilla',
    price: '$55',
    description: 'Capas doradas, hojaldrado artesanal horneado hoy mismo.',
    icon: 'croissant'
  },
  {
    name: 'Jugo Naranja Natural',
    price: '$55',
    description: 'Prensado en frío, sin azúcar añadida. 100% fruta real.',
    icon: 'citrus'
  }
];
