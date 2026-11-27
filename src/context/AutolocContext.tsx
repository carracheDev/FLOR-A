import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  AppNotification,
  AuthSession,
  Booking,
  BookingStatus,
  CustomerProfile,
  PricingSettings,
  RentalLocation,
  SearchCriteria,
  ToastMessage,
  UserRole,
  Vehicle,
} from '../types';
import {
  loadAutolocState,
  PersistedAutolocState,
  resetAutolocState,
  saveAutolocState,
} from '../services/storageService';
import { getDefaultDateRange } from '../utils/format';

interface AutolocContextValue {
  currentPath: string;
  navigate: (path: string) => void;
  vehicles: Vehicle[];
  locations: RentalLocation[];
  bookings: Booking[];
  customers: CustomerProfile[];
  notifications: AppNotification[];
  pricing: PricingSettings;
  favoriteIds: string[];
  session: AuthSession;
  searchCriteria: SearchCriteria;
  setSearchCriteria: React.Dispatch<React.SetStateAction<SearchCriteria>>;
  toast: ToastMessage | null;
  showToast: (text: string, tone?: ToastMessage['tone']) => void;
  dismissToast: () => void;
  toggleFavorite: (vehicleId: string) => void;
  isFavorite: (vehicleId: string) => boolean;
  createBooking: (booking: Omit<Booking, 'id' | 'reference' | 'createdAt' | 'status'>) => Booking;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  addVehicle: (vehicle: Omit<Vehicle, 'id' | 'slug'>) => Vehicle;
  updateVehicle: (vehicle: Vehicle) => void;
  deleteVehicle: (vehicleId: string) => void;
  updatePricing: (nextPricing: PricingSettings) => void;
  addLocation: (loc: Omit<RentalLocation, 'id'>) => void;
  toggleLocationActive: (locationId: string) => void;
  updateCustomerProfile: (profile: CustomerProfile) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  loginAsDemo: (role: UserRole, customName?: string, customEmail?: string) => void;
  logout: () => void;
  resetDemoData: () => void;
}

const AutolocContext = createContext<AutolocContextValue | null>(null);

export const AutolocProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedAutolocState>(() => loadAutolocState());
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return window.location.pathname || '/';
  });
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const defaultDates = getDefaultDateRange();
  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria>({
    pickupLocationId: 'loc-cot-aeroport',
    startDateTime: defaultDates.startDateTime,
    endDateTime: defaultDates.endDateTime,
    category: 'Toutes',
  });

  useEffect(() => {
    saveAutolocState(state);
  }, [state]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const showToast = useCallback((text: string, tone: ToastMessage['tone'] = 'info') => {
    const id = `toast-${Date.now()}`;
    setToast({ id, text, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const navigate = useCallback((path: string) => {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    if (typeof window !== 'undefined' && window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleFavorite = useCallback(
    (vehicleId: string) => {
      setState((prev) => {
        const exists = prev.favoriteIds.includes(vehicleId);
        const favoriteIds = exists
          ? prev.favoriteIds.filter((id) => id !== vehicleId)
          : [...prev.favoriteIds, vehicleId];
        return { ...prev, favoriteIds };
      });
      const vehicle = state.vehicles.find((v) => v.id === vehicleId);
      const wasFav = state.favoriteIds.includes(vehicleId);
      showToast(
        wasFav
          ? `${vehicle?.name ?? 'Véhicule'} retiré de vos favoris`
          : `${vehicle?.name ?? 'Véhicule'} ajouté à vos favoris`,
        'info'
      );
    },
    [showToast, state.favoriteIds, state.vehicles]
  );

  const isFavorite = useCallback(
    (vehicleId: string) => state.favoriteIds.includes(vehicleId),
    [state.favoriteIds]
  );

  const createBooking = useCallback(
    (payload: Omit<Booking, 'id' | 'reference' | 'createdAt' | 'status'>): Booking => {
      const num = Math.floor(150 + Math.random() * 800);
      const newBooking: Booking = {
        ...payload,
        id: `bk-${Date.now()}`,
        reference: `ATL-2026-${num}`,
        status: 'En attente',
        createdAt: new Date().toISOString(),
      };
      const vehicle = state.vehicles.find((v) => v.id === payload.vehicleId);
      const newNotification: AppNotification = {
        id: `notif-${Date.now()}`,
        title: `Demande enregistrée (${newBooking.reference})`,
        message: `Votre demande de démonstration pour ${vehicle?.name ?? 'le véhicule'} est en attente de validation par l’agence.`,
        date: new Date().toISOString(),
        read: false,
        category: 'reservation',
      };

      setState((prev) => ({
        ...prev,
        bookings: [newBooking, ...prev.bookings],
        notifications: [newNotification, ...prev.notifications],
      }));
      showToast(`Réservation de démonstration ${newBooking.reference} enregistrée`, 'success');
      return newBooking;
    },
    [showToast, state.vehicles]
  );

  const updateBookingStatus = useCallback(
    (bookingId: string, status: BookingStatus) => {
      setState((prev) => {
        const target = prev.bookings.find((b) => b.id === bookingId);
        const bookings = prev.bookings.map((b) => (b.id === bookingId ? { ...b, status } : b));
        const notif: AppNotification | null = target
          ? {
              id: `notif-${Date.now()}`,
              title: `Réservation ${target.reference} : ${status}`,
              message: `Le statut de la demande ${target.reference} a été mis à jour vers « ${status} ».`,
              date: new Date().toISOString(),
              read: false,
              category: 'reservation',
            }
          : null;
        return {
          ...prev,
          bookings,
          notifications: notif ? [notif, ...prev.notifications] : prev.notifications,
        };
      });
      showToast(`Statut mis à jour : ${status}`, status === 'Refusée' ? 'error' : 'success');
    },
    [showToast]
  );

  const addVehicle = useCallback(
    (payload: Omit<Vehicle, 'id' | 'slug'>): Vehicle => {
      const slugBase = `${payload.brand}-${payload.model}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const created: Vehicle = {
        ...payload,
        id: `veh-${Date.now()}`,
        slug: `${slugBase}-${Math.floor(100 + Math.random() * 900)}`,
      };
      setState((prev) => ({
        ...prev,
        vehicles: [created, ...prev.vehicles],
      }));
      showToast(`${created.name} ajouté au parc automobile`, 'success');
      return created;
    },
    [showToast]
  );

  const updateVehicle = useCallback(
    (updated: Vehicle) => {
      setState((prev) => ({
        ...prev,
        vehicles: prev.vehicles.map((v) => (v.id === updated.id ? updated : v)),
      }));
      showToast(`${updated.name} mis à jour`, 'success');
    },
    [showToast]
  );

  const deleteVehicle = useCallback(
    (vehicleId: string) => {
      setState((prev) => ({
        ...prev,
        vehicles: prev.vehicles.filter((v) => v.id !== vehicleId),
        favoriteIds: prev.favoriteIds.filter((id) => id !== vehicleId),
      }));
      showToast('Véhicule supprimé du parc de démonstration', 'info');
    },
    [showToast]
  );

  const updatePricing = useCallback(
    (nextPricing: PricingSettings) => {
      setState((prev) => ({ ...prev, pricing: nextPricing }));
      showToast('Grille tarifaire mise à jour', 'success');
    },
    [showToast]
  );

  const addLocation = useCallback(
    (loc: Omit<RentalLocation, 'id'>) => {
      const created: RentalLocation = { ...loc, id: `loc-${Date.now()}` };
      setState((prev) => ({ ...prev, locations: [...prev.locations, created] }));
      showToast(`Agence ${created.city} ajoutée`, 'success');
    },
    [showToast]
  );

  const toggleLocationActive = useCallback((locationId: string) => {
    setState((prev) => ({
      ...prev,
      locations: prev.locations.map((l) =>
        l.id === locationId ? { ...l, active: !l.active } : l
      ),
    }));
  }, []);

  const updateCustomerProfile = useCallback(
    (profile: CustomerProfile) => {
      setState((prev) => ({
        ...prev,
        customers: prev.customers.map((c) => (c.id === profile.id ? profile : c)),
        session:
          prev.session.userId === profile.id
            ? { ...prev.session, name: profile.fullName, email: profile.email }
            : prev.session,
      }));
      showToast('Profil personnel mis à jour', 'success');
    },
    [showToast]
  );

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
    showToast('Toutes les notifications sont marquées comme lues', 'info');
  }, [showToast]);

  const loginAsDemo = useCallback(
    (role: UserRole, customName?: string, customEmail?: string) => {
      setState((prev) => {
        const primaryCustomer = prev.customers[0];
        const session: AuthSession =
          role === 'admin'
            ? {
                isAuthenticated: true,
                role: 'admin',
                userId: 'admin-1',
                name: 'Direction Flotte AUTOLOC',
                email: 'gestion@autoloc-demo.bj',
              }
            : {
                isAuthenticated: true,
                role: 'client',
                userId: primaryCustomer?.id ?? 'cust-demo-1',
                name: customName?.trim() || primaryCustomer?.fullName || 'Kossi Mensah',
                email:
                  customEmail?.trim() ||
                  primaryCustomer?.email ||
                  'kossi.mensah@exemple-demo.bj',
              };
        return { ...prev, session };
      });
      showToast(
        role === 'admin'
          ? 'Connecté à l’espace Administration (Démo)'
          : 'Connecté à l’espace Client (Démo)',
        'success'
      );
      navigate(role === 'admin' ? '/admin' : '/client');
    },
    [navigate, showToast]
  );

  const logout = useCallback(() => {
    setState((prev) => ({
      ...prev,
      session: { ...prev.session, isAuthenticated: false },
    }));
    showToast('Vous avez été déconnecté', 'info');
    navigate('/');
  }, [navigate, showToast]);

  const resetDemoData = useCallback(() => {
    const fresh = resetAutolocState();
    setState(fresh);
    showToast('Données de démonstration réinitialisées', 'info');
  }, [showToast]);

  return (
    <AutolocContext.Provider
      value={{
        currentPath,
        navigate,
        vehicles: state.vehicles,
        locations: state.locations,
        bookings: state.bookings,
        customers: state.customers,
        notifications: state.notifications,
        pricing: state.pricing,
        favoriteIds: state.favoriteIds,
        session: state.session,
        searchCriteria,
        setSearchCriteria,
        toast,
        showToast,
        dismissToast,
        toggleFavorite,
        isFavorite,
        createBooking,
        updateBookingStatus,
        addVehicle,
        updateVehicle,
        deleteVehicle,
        updatePricing,
        addLocation,
        toggleLocationActive,
        updateCustomerProfile,
        markNotificationRead,
        markAllNotificationsRead,
        loginAsDemo,
        logout,
        resetDemoData,
      }}
    >
      {children}
    </AutolocContext.Provider>
  );
};

export function useAutoloc(): AutolocContextValue {
  const ctx = useContext(AutolocContext);
  if (!ctx) throw new Error('useAutoloc must be used inside AutolocProvider');
  return ctx;
}
