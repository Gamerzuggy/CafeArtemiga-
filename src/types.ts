export interface Location {
  id: string;
  name: string;
  address: string;
  hours: string;
  coords: { x: number; y: number };
  image: string;
}

export interface MenuItem {
  name: string;
  price: string;
  description: string;
  icon: string;
}
