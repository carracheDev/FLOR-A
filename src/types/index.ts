export type VehicleCategory = 'Berline' | 'SUV' | '4x4' | 'Luxe' | 'Compacte';
export type TransmissionType = 'Automatique' | 'Manuelle';
export type FuelType = 'Essence' | 'Diesel' | 'Hybride';
export type AvailabilityStatus =
  | 'Disponible (démo)'
  | 'Réservé (démo)'
  | 'En entretien (démo)';

export type BookingStatus =
  | 'En attente'
  | 'Confirmée'
  | 'En cours'
  | 'Terminée'
  | 'Refusée';

export type UserRole = 'client' | 'admin';

export interface VehicleSpecs {
  engine: string;
  power: string;
  consumption: string;
  trunk: string;
  airConditioning: string;
  mileagePolicy: string;
  depositAmount: number;
}

export interface Vehicle {
  id: string;
  slug: string;
  brand: string;
  model: string;
  name: string;
  year: number;
  category: VehicleCategory;
  transmission: TransmissionType;
  fuel: FuelType;
  seats: number;
  dailyPrice: number;
  availabilityStatus: AvailabilityStatus;
  popularityScore: number;
  images: string[];
  description: string;
  pickupLocationIds: string[];
  plateDemo: string;
  specs: VehicleSpecs;
  includedServices: string[];
  rentalConditions: string[];
}

export interface RentalLocation {
  id: string;
  city: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
  active: boolean;
}

export interface Booking {
  id: string;
  reference: string;
  vehicleId: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  pickupLocationId: string;
  returnLocationId: string;
  startDateTime: string;
  endDateTime: string;
  days: number;
  dailyRate: number;
  chauffeurIncluded: boolean;
  chauffeurFee: number;
  discountPercent: number;
  discountAmount: number;
  totalPrice: number;
  status: BookingStatus;
  notes: string;
  createdAt: string;
}

export interface CustomerProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  company?: string;
  driverLicenseNumber: string;
  preferredLocationId: string;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  category: 'reservation' | 'offre' | 'compte';
}

export interface PricingSettings {
  weekendDiscountPercent: number;
  longTermDiscountPercent: number;
  longTermMinDays: number;
  chauffeurDailyRate: number;
  insuranceFeeIncluded: boolean;
}

export interface DemoTestimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  city: string;
  vehicleUsed: string;
  quote: string;
}

export interface SearchCriteria {
  pickupLocationId: string;
  startDateTime: string;
  endDateTime: string;
  category: VehicleCategory | 'Toutes';
}

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'info' | 'error';
}

export interface AuthSession {
  isAuthenticated: boolean;
  role: UserRole;
  userId: string;
  name: string;
  email: string;
}
