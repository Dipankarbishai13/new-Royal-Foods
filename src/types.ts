export type PageId = 'home' | 'menu' | 'about' | 'contact';

export type MenuCategory =
  | 'Biryani & Rice'
  | 'Soups'
  | 'Momos'
  | 'Starters & Fries'
  | 'Kebabs & Tandoor'
  | 'Non-Veg Curries'
  | 'Veg & Paneer Curries'
  | 'Roti & Naan';

export type DietaryFilter = 'all' | 'veg' | 'non-veg';

export type OrderType = 'delivery' | 'pickup';

export interface MenuItemVariant {
  id: string;
  label: 'Half' | 'Full';
  portion: string;
  price: number;
  image?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  bengaliName?: string;
  category: MenuCategory;
  price: number;
  isVeg: boolean;
  description: string;
  image: string;
  isBestseller?: boolean;
  portion?: string;
  variants?: MenuItemVariant[];
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface CustomerLocation {
  lat: number;
  lng: number;
  accuracy?: number;
  capturedAt: string;
}

export interface DeliveryEstimate {
  distanceKm: number;
  distanceMeters: number;
  durationMinutes?: number;
  deliveryCharge: number;
  isOutOfServiceArea: boolean;
  source: 'gps' | 'address';
  method: 'routes' | 'straight-line';
  resolvedLabel?: string;
  destinationCoords?: { lat: number; lng: number };
}

export interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
  instructions: string;
  location?: CustomerLocation | null;
}
