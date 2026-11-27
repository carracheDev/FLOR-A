import React, { useMemo, useState } from 'react';
import {
  Bell,
  Calendar,
  Car,
  CheckCheck,
  Eye,
  Heart,
  History,
  LayoutDashboard,
  LogOut,
  MapPin,
  ShieldCheck,
  User,
} from 'lucide-react';
import { BookingStatusLabel } from '../components/ui/StatusBadge';
import { VehicleImage } from '../components/ui/VehicleImage';
import { VehicleCard } from '../components/vehicle/VehicleCard';
import { useAutoloc } from '../context/AutolocContext';
import { CustomerProfile } from '../types';
import { formatDateShortFr, formatDateTimeFr, formatFCFA } from '../utils/format';

type CustomerTab =
  | 'overview'
  | 'bookings'
  | 'booking-detail'
  | 'history'
  | 'favorites'
  | 'profile'
  | 'notifications';

export const CustomerDashboardPage: React.FC = () => {
  const {
    vehicles,
    locations,
    bookings,
    customers,
    notifications,
    favoriteIds,
    session,
    navigate,
    loginAsDemo,
    logout,
    updateCustomerProfile,
    markNotificationRead,
    markAllNotificationsRead,
  } = useAutoloc();

  const [activeTab, setActiveTab] = useState<CustomerTab>('overview');
  const [selectedBookingId, setSelectedBookingId] = useState<string>(bookings[0]?.id ?? '');

  const currentCustomer = useMemo(() => {
    return (
      customers.find((c) => c.id === session.userId) ??
      customers[0] ?? {
        id: 'cust-demo-1',
        fullName: session.name || 'Kossi Mensah',
        email: session.email || 'kossi.mensah@exemple-demo.bj',
        phone: '+229 01 96 14 28 30',
        city: 'Cotonou',
        company: 'Cabinet Atlantique Conseil',
        driverLicenseNumber: 'BJ-CTN-904218',
        preferredLocationId: 'loc-cot-haievive',
        createdAt: new Date().toISOString(),
      }
    );
  }, [customers, session]);

  const [profileForm, setProfileForm] = useState<CustomerProfile>(currentCustomer);

  const customerBookings = useMemo(() => {
    return bookings.filter(
      (b) =>
        b.customerId === currentCustomer.id ||
        b.customerEmail.toLowerCase() === currentCustomer.email.toLowerCase()
    );
  }, [bookings, currentCustomer]);

  const activeBookings = useMemo(
    () =>
      customerBookings.filter(
        (b) => b.status === 'En attente' || b.status === 'Confirmée' || b.status === 'En cours'
      ),
    [customerBookings]
  );

  const historyBookings = useMemo(
    () => customerBookings.filter((b) => b.status === 'Terminée' || b.status === 'Refusée'),
    [customerBookings]
  );

  const favoriteVehicles = useMemo(
    () => vehicles.filter((v) => favoriteIds.includes(v.id)),
    [vehicles, favoriteIds]
  );

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const totalSpentDemo = useMemo(
    () =>
      customerBookings
        .filter((b) => b.status !== 'Refusée')
        .reduce((acc, b) => acc + b.totalPrice, 0),
    [customerBookings]
  );

  const selectedBooking =
    customerBookings.find((b) => b.id === selectedBookingId) ??
    bookings.find((b) => b.id === selectedBookingId) ??
    customerBookings[0];

  const openBookingDetail = (bookingId: string) => {
    setSelectedBookingId(bookingId);
    setActiveTab('booking-detail');
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateCustomerProfile(profileForm);
  };

  const navItems: { id: CustomerTab; label: string; icon: React.ReactNode; count?: number }[] = [
    {
      id: 'overview',
      label: 'Vue d’ensemble',
      icon: <LayoutDashboard className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'bookings',
      label: 'Mes réservations',
      icon: <Calendar className="w-4 h-4 shrink-0" />,
      count: activeBookings.length,
    },
    {
      id: 'booking-detail',
      label: 'Détails réservation',
      icon: <Eye className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'history',
      label: 'Historique',
      icon: <History className="w-4 h-4 shrink-0" />,
      count: historyBookings.length,
    },
    {
      id: 'favorites',
      label: 'Favoris',
      icon: <Heart className="w-4 h-4 shrink-0" />,
      count: favoriteVehicles.length,
    },
    {
      id: 'profile',
      label: 'Profil personnel',
      icon: <User className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: <Bell className="w-4 h-4 shrink-0" />,
      count: unreadCount,
    },
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      {/* Top Contextual Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#202733]/10">
        <div>
          <p className="text-xs font-semibold text-[#FF7043]">
            Espace Client (Données de démonstration)
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#101C2C]">
            Bonjour, {currentCustomer.fullName}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/vehicules')}
            className="px-4 py-2.5 rounded-lg bg-[#FF7043] hover:bg-[#e85d32] text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            Nouvelle réservation
          </button>
          <button
            type="button"
            onClick={() => loginAsDemo('admin')}
            className="px-4 py-2.5 rounded-lg bg-white border border-[#202733]/15 text-[#101C2C] hover:bg-[#F5F6F8] text-xs font-semibold transition-colors whitespace-nowrap"
          >
            Basculer vers Admin (Démo)
          </button>
          {session.isAuthenticated && (
            <button
              type="button"
              onClick={logout}
              aria-label="Se déconnecter"
              className="p-2.5 rounded-lg bg-white border border-[#202733]/15 text-[#202733] hover:text-rose-700 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 bg-white rounded-xl border border-[#202733]/10 p-3">
          <nav aria-label="Menu espace client" className="flex lg:flex-col gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#101C2C] text-white'
                      : 'text-[#202733]/80 hover:bg-[#F5F6F8] hover:text-[#101C2C]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                  {typeof item.count === 'number' && item.count > 0 && (
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        active ? 'text-[#FF7043]' : 'text-[#8993A2]'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Viewport */}
        <div className="lg:col-span-9 space-y-6">
          {/* TAB: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl border border-[#202733]/10 p-5">
                  <p className="text-xs text-[#8993A2]">Réservations actives</p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-[#101C2C] tabular-nums">
                    {activeBookings.length}
                  </p>
                </div>
                <div className="bg-white rounded-xl border border-[#202733]/10 p-5">
                  <p className="text-xs text-[#8993A2]">Véhicules favoris</p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-[#101C2C] tabular-nums">
                    {favoriteVehicles.length}
                  </p>
                </div>
                <div className="bg-white rounded-xl border border-[#202733]/10 p-5">
                  <p className="text-xs text-[#8993A2]">Notifications non lues</p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-[#FF7043] tabular-nums">
                    {unreadCount}
                  </p>
                </div>
                <div className="bg-white rounded-xl border border-[#202733]/10 p-5">
                  <p className="text-xs text-[#8993A2]">Budget cumulé (démo)</p>
                  <p className="mt-1 font-display text-xl font-extrabold text-[#101C2C] tabular-nums">
                    {formatFCFA(totalSpentDemo)}
                  </p>
                </div>
              </div>

              {/* Latest active bookings */}
              <div className="bg-white rounded-xl border border-[#202733]/10 p-6">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <h2 className="font-display text-lg font-bold text-[#101C2C]">
                    Prochaines locations
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('bookings')}
                    className="text-xs font-semibold text-[#FF7043] hover:text-[#e85d32]"
                  >
                    Tout afficher
                  </button>
                </div>

                {activeBookings.length === 0 ? (
                  <p className="text-sm text-[#8993A2]">
                    Aucune réservation active pour le moment.
                  </p>
                ) : (
                  <div className="divide-y divide-[#202733]/10">
                    {activeBookings.slice(0, 3).map((bk) => {
                      const veh = vehicles.find((v) => v.id === bk.vehicleId);
                      const loc = locations.find((l) => l.id === bk.pickupLocationId);
                      return (
                        <div
                          key={bk.id}
                          className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-20 h-14 rounded-lg overflow-hidden bg-[#F5F6F8] shrink-0">
                              <VehicleImage
                                src={veh?.images[0] || ''}
                                alt={veh?.name || 'Véhicule'}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div>
                              <p className="text-xs text-[#8993A2] tabular-nums">
                                {bk.reference} · {loc?.city}
                              </p>
                              <p className="font-display text-sm font-bold text-[#101C2C]">
                                {veh?.name || 'Véhicule'}
                              </p>
                              <p className="text-xs text-[#202733]/75 tabular-nums">
                                Du {formatDateShortFr(bk.startDateTime)} au{' '}
                                {formatDateShortFr(bk.endDateTime)}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 self-end sm:self-center">
                            <BookingStatusLabel status={bk.status} />
                            <button
                              type="button"
                              onClick={() => openBookingDetail(bk.id)}
                              className="px-3 py-1.5 rounded-lg border border-[#202733]/15 text-xs font-semibold text-[#101C2C] hover:bg-[#F5F6F8]"
                            >
                              Détails
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB: MY BOOKINGS */}
          {activeTab === 'bookings' && (
            <div className="bg-white rounded-xl border border-[#202733]/10 p-6">
              <h2 className="font-display text-xl font-bold text-[#101C2C] mb-5">
                Mes réservations en cours et à venir
              </h2>

              {activeBookings.length === 0 ? (
                <div className="py-10 text-center">
                  <Car className="w-9 h-9 text-[#8993A2] mx-auto mb-2" />
                  <p className="text-sm text-[#8993A2]">Aucune réservation active.</p>
                  <button
                    type="button"
                    onClick={() => navigate('/vehicules')}
                    className="mt-4 px-4 py-2 rounded-lg bg-[#FF7043] text-white text-xs font-semibold"
                  >
                    Explorer la flotte
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {activeBookings.map((bk) => {
                    const veh = vehicles.find((v) => v.id === bk.vehicleId);
                    const loc = locations.find((l) => l.id === bk.pickupLocationId);
                    return (
                      <div
                        key={bk.id}
                        className="p-4 rounded-xl border border-[#202733]/10 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="flex items-start sm:items-center gap-4">
                          <div className="w-24 h-16 rounded-lg overflow-hidden bg-[#F5F6F8] shrink-0">
                            <VehicleImage
                              src={veh?.images[0] || ''}
                              alt={veh?.name || 'Véhicule'}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <p className="text-xs font-medium text-[#8993A2] tabular-nums">
                              Réf. {bk.reference} · {bk.days} jour(s)
                            </p>
                            <h3 className="font-display text-base font-bold text-[#101C2C]">
                              {veh?.name || 'Véhicule'}
                            </h3>
                            <p className="text-xs text-[#202733]/75 mt-0.5">
                              {loc?.city} ({loc?.name})
                            </p>
                            <p className="text-xs text-[#8993A2] tabular-nums mt-0.5">
                              {formatDateTimeFr(bk.startDateTime)} →{' '}
                              {formatDateTimeFr(bk.endDateTime)}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between md:justify-end gap-4">
                          <div className="text-left md:text-right">
                            <p className="font-display text-base font-extrabold text-[#101C2C] tabular-nums">
                              {formatFCFA(bk.totalPrice)}
                            </p>
                            <p className="text-[11px] text-[#8993A2]">
                              {bk.chauffeurIncluded ? 'Avec chauffeur' : 'Sans chauffeur'}
                            </p>
                          </div>
                          <BookingStatusLabel status={bk.status} />
                          <button
                            type="button"
                            onClick={() => openBookingDetail(bk.id)}
                            className="px-3.5 py-2 rounded-lg bg-[#101C2C] text-white text-xs font-semibold hover:bg-[#FF7043] transition-colors"
                          >
                            Détails
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB: BOOKING DETAIL */}
          {activeTab === 'booking-detail' && (
            <div className="bg-white rounded-xl border border-[#202733]/10 p-6 sm:p-8">
              {!selectedBooking ? (
                <p className="text-sm text-[#8993A2]">
                  Sélectionnez une réservation pour afficher ses détails.
                </p>
              ) : (
                (() => {
                  const veh = vehicles.find((v) => v.id === selectedBooking.vehicleId);
                  const pickup = locations.find((l) => l.id === selectedBooking.pickupLocationId);
                  const ret = locations.find((l) => l.id === selectedBooking.returnLocationId);
                  return (
                    <div className="space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#202733]/10">
                        <div>
                          <p className="text-xs text-[#8993A2] tabular-nums">
                            Réservation {selectedBooking.reference}
                          </p>
                          <h2 className="font-display text-2xl font-extrabold text-[#101C2C]">
                            {veh?.name || 'Véhicule'}
                          </h2>
                        </div>
                        <BookingStatusLabel status={selectedBooking.status} />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                        <div className="md:col-span-5 aspect-[4/3] rounded-xl overflow-hidden bg-[#F5F6F8]">
                          <VehicleImage
                            src={veh?.images[0] || ''}
                            alt={veh?.name || 'Véhicule'}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-xs text-[#8993A2]">Prise en charge</p>
                            <p className="font-semibold text-[#101C2C] mt-0.5 flex items-start gap-1.5">
                              <MapPin className="w-4 h-4 text-[#FF7043] shrink-0 mt-0.5" />
                              <span>
                                {pickup?.city} — {pickup?.name}
                              </span>
                            </p>
                            <p className="text-xs text-[#202733]/75 mt-1 tabular-nums">
                              {formatDateTimeFr(selectedBooking.startDateTime)}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs text-[#8993A2]">Restitution</p>
                            <p className="font-semibold text-[#101C2C] mt-0.5 flex items-start gap-1.5">
                              <MapPin className="w-4 h-4 text-[#8993A2] shrink-0 mt-0.5" />
                              <span>
                                {ret?.city} — {ret?.name}
                              </span>
                            </p>
                            <p className="text-xs text-[#202733]/75 mt-1 tabular-nums">
                              {formatDateTimeFr(selectedBooking.endDateTime)}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs text-[#8993A2]">Conducteur</p>
                            <p className="font-semibold text-[#101C2C] mt-0.5">
                              {selectedBooking.customerName}
                            </p>
                            <p className="text-xs text-[#8993A2]">{selectedBooking.customerPhone}</p>
                          </div>

                          <div>
                            <p className="text-xs text-[#8993A2]">Option chauffeur</p>
                            <p className="font-semibold text-[#101C2C] mt-0.5">
                              {selectedBooking.chauffeurIncluded
                                ? 'Chauffeur inclus'
                                : 'Conduite autonome'}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#F5F6F8] rounded-xl p-5 border border-[#202733]/10 space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-[#8993A2]">
                            Location ({selectedBooking.days} j ×{' '}
                            {formatFCFA(selectedBooking.dailyRate)})
                          </span>
                          <span className="font-medium text-[#101C2C] tabular-nums">
                            {formatFCFA(selectedBooking.days * selectedBooking.dailyRate)}
                          </span>
                        </div>
                        {selectedBooking.chauffeurFee > 0 && (
                          <div className="flex justify-between">
                            <span className="text-[#8993A2]">Frais chauffeur</span>
                            <span className="font-medium text-[#101C2C] tabular-nums">
                              {formatFCFA(selectedBooking.chauffeurFee)}
                            </span>
                          </div>
                        )}
                        {selectedBooking.discountAmount > 0 && (
                          <div className="flex justify-between text-emerald-700">
                            <span>Remise appliquée (-{selectedBooking.discountPercent}%)</span>
                            <span className="tabular-nums">
                              -{formatFCFA(selectedBooking.discountAmount)}
                            </span>
                          </div>
                        )}
                        <div className="pt-2 border-t border-[#202733]/10 flex justify-between items-baseline">
                          <span className="font-bold text-[#101C2C]">Montant total (démo)</span>
                          <span className="font-display text-xl font-extrabold text-[#FF7043] tabular-nums">
                            {formatFCFA(selectedBooking.totalPrice)}
                          </span>
                        </div>
                      </div>

                      {selectedBooking.notes && (
                        <p className="text-xs text-[#8993A2]">
                          Note de dossier : {selectedBooking.notes}
                        </p>
                      )}
                    </div>
                  );
                })()
              )}
            </div>
          )}

          {/* TAB: HISTORY */}
          {activeTab === 'history' && (
            <div className="bg-white rounded-xl border border-[#202733]/10 p-6">
              <h2 className="font-display text-xl font-bold text-[#101C2C] mb-5">
                Historique des réservations
              </h2>
              {historyBookings.length === 0 ? (
                <p className="text-sm text-[#8993A2]">Aucun trajet clôturé dans l’historique.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#202733]/10 text-xs text-[#8993A2]">
                        <th className="py-3 pr-4 font-semibold">Référence</th>
                        <th className="py-3 pr-4 font-semibold">Véhicule</th>
                        <th className="py-3 pr-4 font-semibold">Dates</th>
                        <th className="py-3 pr-4 font-semibold text-right">Montant</th>
                        <th className="py-3 pl-4 font-semibold">Statut</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#202733]/10">
                      {historyBookings.map((bk) => {
                        const veh = vehicles.find((v) => v.id === bk.vehicleId);
                        return (
                          <tr key={bk.id} className="hover:bg-[#F5F6F8]/60">
                            <td className="py-3.5 pr-4 font-medium tabular-nums text-[#101C2C]">
                              {bk.reference}
                            </td>
                            <td className="py-3.5 pr-4 font-medium text-[#202733]">
                              {veh?.name || 'Véhicule'}
                            </td>
                            <td className="py-3.5 pr-4 text-xs text-[#8993A2] tabular-nums">
                              {formatDateShortFr(bk.startDateTime)} –{' '}
                              {formatDateShortFr(bk.endDateTime)}
                            </td>
                            <td className="py-3.5 pr-4 text-right font-semibold tabular-nums text-[#101C2C]">
                              {formatFCFA(bk.totalPrice)}
                            </td>
                            <td className="py-3.5 pl-4">
                              <BookingStatusLabel status={bk.status} />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB: FAVORITES */}
          {activeTab === 'favorites' && (
            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold text-[#101C2C]">
                Mes véhicules favoris
              </h2>
              {favoriteVehicles.length === 0 ? (
                <div className="bg-white rounded-xl border border-[#202733]/10 p-10 text-center">
                  <Heart className="w-9 h-9 text-[#8993A2] mx-auto mb-2" />
                  <p className="text-sm text-[#8993A2]">
                    Vous n’avez pas encore ajouté de véhicule en favori.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/vehicules')}
                    className="mt-4 px-4 py-2 rounded-lg bg-[#FF7043] text-white text-xs font-semibold"
                  >
                    Parcourir la flotte
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {favoriteVehicles.map((v) => (
                    <VehicleCard key={v.id} vehicle={v} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB: PROFILE */}
          {activeTab === 'profile' && (
            <div className="bg-white rounded-xl border border-[#202733]/10 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <ShieldCheck className="w-5 h-5 text-[#FF7043]" />
                <h2 className="font-display text-xl font-bold text-[#101C2C]">
                  Profil personnel (Démonstration)
                </h2>
              </div>

              <form onSubmit={handleSaveProfile} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="prof-name" className="block text-xs font-semibold text-[#101C2C] mb-1">
                    Nom complet
                  </label>
                  <input
                    id="prof-name"
                    type="text"
                    required
                    value={profileForm.fullName}
                    onChange={(e) =>
                      setProfileForm((p) => ({ ...p, fullName: e.target.value }))
                    }
                    className="w-full px-3 py-2.5 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                  />
                </div>

                <div>
                  <label htmlFor="prof-email" className="block text-xs font-semibold text-[#101C2C] mb-1">
                    E-mail
                  </label>
                  <input
                    id="prof-email"
                    type="email"
                    required
                    value={profileForm.email}
                    onChange={(e) => setProfileForm((p) => ({ ...p, email: e.target.value }))}
                    className="w-full px-3 py-2.5 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                  />
                </div>

                <div>
                  <label htmlFor="prof-phone" className="block text-xs font-semibold text-[#101C2C] mb-1">
                    Téléphone
                  </label>
                  <input
                    id="prof-phone"
                    type="tel"
                    required
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm((p) => ({ ...p, phone: e.target.value }))}
                    className="w-full px-3 py-2.5 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                  />
                </div>

                <div>
                  <label htmlFor="prof-city" className="block text-xs font-semibold text-[#101C2C] mb-1">
                    Ville
                  </label>
                  <input
                    id="prof-city"
                    type="text"
                    value={profileForm.city}
                    onChange={(e) => setProfileForm((p) => ({ ...p, city: e.target.value }))}
                    className="w-full px-3 py-2.5 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                  />
                </div>

                <div>
                  <label htmlFor="prof-company" className="block text-xs font-semibold text-[#101C2C] mb-1">
                    Entreprise / Organisation
                  </label>
                  <input
                    id="prof-company"
                    type="text"
                    value={profileForm.company || ''}
                    onChange={(e) => setProfileForm((p) => ({ ...p, company: e.target.value }))}
                    className="w-full px-3 py-2.5 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                  />
                </div>

                <div>
                  <label htmlFor="prof-lic" className="block text-xs font-semibold text-[#101C2C] mb-1">
                    N° Permis de conduire (démo)
                  </label>
                  <input
                    id="prof-lic"
                    type="text"
                    value={profileForm.driverLicenseNumber}
                    onChange={(e) =>
                      setProfileForm((p) => ({ ...p, driverLicenseNumber: e.target.value }))
                    }
                    className="w-full px-3 py-2.5 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                  />
                </div>

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="px-5 py-3 rounded-lg bg-[#101C2C] hover:bg-[#FF7043] text-white text-sm font-semibold transition-colors"
                  >
                    Enregistrer les modifications
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB: NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <div className="bg-white rounded-xl border border-[#202733]/10 p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <h2 className="font-display text-xl font-bold text-[#101C2C]">Notifications</h2>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF7043] hover:text-[#e85d32]"
                  >
                    <CheckCheck className="w-4 h-4" />
                    <span>Tout marquer comme lu</span>
                  </button>
                )}
              </div>

              <div className="divide-y divide-[#202733]/10">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      notif.read ? 'opacity-70' : ''
                    }`}
                  >
                    <div>
                      <p className="text-xs text-[#8993A2] tabular-nums">
                        {formatDateTimeFr(notif.date)} · {notif.read ? 'Lue' : 'Non lue'}
                      </p>
                      <h3 className="font-display text-sm font-bold text-[#101C2C] mt-0.5">
                        {notif.title}
                      </h3>
                      <p className="text-sm text-[#202733]/80 mt-1">{notif.message}</p>
                    </div>
                    {!notif.read && (
                      <button
                        type="button"
                        onClick={() => markNotificationRead(notif.id)}
                        className="self-start sm:self-center px-3 py-1.5 rounded-lg border border-[#202733]/15 text-xs font-semibold text-[#101C2C] hover:bg-[#F5F6F8] whitespace-nowrap"
                      >
                        Marquer comme lue
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
