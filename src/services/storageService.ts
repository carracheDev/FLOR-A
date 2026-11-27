import {
  AppNotification,
  AuthSession,
  Booking,
  CustomerProfile,
  PricingSettings,
  RentalLocation,
  Vehicle,
} from '../types';
import {
  INITIAL_BOOKINGS,
  INITIAL_CUSTOMERS,
  INITIAL_LOCATIONS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PRICING,
  INITIAL_VEHICLES,
} from '../data/demoData';

const STORAGE_KEY = 'autoloc_platform_state_v1';

export interface PersistedAutolocState {
  vehicles: Vehicle[];
  locations: RentalLocation[];
  bookings: Booking[];
  customers: CustomerProfile[];
  notifications: AppNotification[];
  pricing: PricingSettings;
  favoriteIds: string[];
  session: AuthSession;
}

export function getDefaultState(): PersistedAutolocState {
  return {
    vehicles: INITIAL_VEHICLES,
    locations: INITIAL_LOCATIONS,
    bookings: INITIAL_BOOKINGS,
    customers: INITIAL_CUSTOMERS,
    notifications: INITIAL_NOTIFICATIONS,
    pricing: INITIAL_PRICING,
    favoriteIds: ['veh-rav4', 'veh-mercedes-c'],
    session: {
      isAuthenticated: false,
      role: 'client',
      userId: 'cust-demo-1',
      name: 'Kossi Mensah',
      email: 'kossi.mensah@exemple-demo.bj',
    },
  };
}

export function loadAutolocState(): PersistedAutolocState {
  if (typeof window === 'undefined') {
    return getDefaultState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as Partial<PersistedAutolocState>;
    const defaults = getDefaultState();
    return {
      vehicles: parsed.vehicles && parsed.vehicles.length > 0 ? parsed.vehicles : defaults.vehicles,
      locations:
        parsed.locations && parsed.locations.length > 0 ? parsed.locations : defaults.locations,
      bookings: parsed.bookings ?? defaults.bookings,
      customers: parsed.customers ?? defaults.customers,
      notifications: parsed.notifications ?? defaults.notifications,
      pricing: parsed.pricing ?? defaults.pricing,
      favoriteIds: parsed.favoriteIds ?? defaults.favoriteIds,
      session: parsed.session ?? defaults.session,
    };
  } catch {
    return getDefaultState();
  }
}

export function saveAutolocState(state: PersistedAutolocState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted sandboxes
  }
}

export function resetAutolocState(): PersistedAutolocState {
  const fresh = getDefaultState();
  saveAutolocState(fresh);
  return fresh;
}
