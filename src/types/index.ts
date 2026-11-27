export type OccasionSlug =
  | 'anniversaire'
  | 'amour-romance'
  | 'mariage'
  | 'felicitations'
  | 'deuil-compassion'
  | 'juste-pour-faire-plaisir';

export type BouquetSize = 'Classique' | 'Généreux' | 'Prestige';

export interface ProductSizeOption {
  label: BouquetSize;
  stemCount: string;
  priceDelta: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  previousPrice?: number;
  tag?: string;
  occasions: OccasionSlug[];
  flowers: string[];
  images: string[];
  sizes: ProductSizeOption[];
  featured: boolean;
  inStock: boolean;
  customizableFlowers?: boolean;
  deliveryNote: string;
}

export interface OccasionCategory {
  id: string;
  slug: OccasionSlug;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  active: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  slug: string;
  image: string;
  size: string;
  unitPrice: number;
  quantity: number;
  message?: string;
  customDetails?: {
    flowers: { name: string; quantity: number }[];
    wrapping: string;
    ribbon: string;
  };
}

export type OrderStatus =
  | 'En attente'
  | 'En préparation'
  | 'En livraison'
  | 'Livrée'
  | 'Annulée';

export interface DeliveryDetails {
  customerName: string;
  phone: string;
  zoneId: string;
  zoneLabel: string;
  address: string;
  deliveryDate: string;
  preferredTime: string;
  recipientName: string;
  instructions?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
  channel: 'Démonstration Web' | 'WhatsApp';
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  delivery: DeliveryDetails;
  isDemo: boolean;
}

export interface CustomerAddress {
  id: string;
  label: string;
  recipientName: string;
  phone: string;
  zoneId: string;
  address: string;
  isDefault: boolean;
}

export interface CustomerProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  memberSince: string;
  ordersCount: number;
  totalSpentDemo: number;
}

export interface PromoCampaign {
  id: string;
  code: string;
  title: string;
  description: string;
  discountPercent: number;
  active: boolean;
  validUntil: string;
}

export interface CustomFlowerOption {
  id: string;
  name: string;
  origin: string;
  pricePerStem: number;
  colorHex: string;
  note: string;
}

export interface CustomWrappingOption {
  id: string;
  name: string;
  description: string;
  price: number;
  swatchHex: string;
}

export interface CustomRibbonOption {
  id: string;
  name: string;
  colorHex: string;
}

export interface DeliveryZone {
  id: string;
  label: string;
  fee: number;
  eta: string;
}

export interface DemoTestimonial {
  id: string;
  author: string;
  city: string;
  occasion: string;
  quote: string;
  label: string;
}

export interface AdminCustomerRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  ordersCount: number;
  totalSpent: number;
  lastOrderDate: string;
}
