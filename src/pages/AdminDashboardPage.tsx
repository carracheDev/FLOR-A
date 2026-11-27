import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Building2,
  CalendarClock,
  Car,
  Check,
  Edit3,
  LayoutDashboard,
  MapPin,
  Plus,
  RotateCcw,
  Search,
  Tag,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { AvailabilityIndicator, BookingStatusLabel } from '../components/ui/StatusBadge';
import { VehicleImage } from '../components/ui/VehicleImage';
import { useAutoloc } from '../context/AutolocContext';
import {
  AvailabilityStatus,
  BookingStatus,
  FuelType,
  PricingSettings,
  TransmissionType,
  Vehicle,
  VehicleCategory,
} from '../types';
import { formatDateShortFr, formatFCFA } from '../utils/format';

type AdminTab =
  | 'overview'
  | 'fleet'
  | 'bookings'
  | 'customers'
  | 'pricing'
  | 'locations'
  | 'reports';

const DEMO_IMAGE_CHOICES = [
  { label: 'Toyota Corolla', path: '/src/assets/images/car_toyota_corolla_1795801321211.jpg' },
  { label: 'Toyota RAV4', path: '/src/assets/images/car_toyota_rav4_1795801321439.jpg' },
  { label: 'Hyundai Tucson', path: '/src/assets/images/car_hyundai_tucson_1795801321684.jpg' },
  { label: 'Kia Sportage', path: '/src/assets/images/car_kia_sportage_1795801321829.jpg' },
  { label: 'Mercedes-Benz C-Class', path: '/src/assets/images/car_mercedes_c_class_1795801322994.jpg' },
  { label: 'Toyota Land Cruiser', path: '/src/assets/images/car_toyota_land_cruiser_1795801323599.jpg' },
  { label: 'Hyundai Elantra', path: '/src/assets/images/car_hyundai_elantra_1795801322627.jpg' },
  { label: 'Range Rover Evoque', path: '/src/assets/images/car_range_rover_evoque_1795801323444.jpg' },
];

export const AdminDashboardPage: React.FC = () => {
  const {
    vehicles,
    locations,
    bookings,
    customers,
    pricing,
    addVehicle,
    updateVehicle,
    deleteVehicle,
    updateBookingStatus,
    updatePricing,
    addLocation,
    toggleLocationActive,
    loginAsDemo,
    resetDemoData,
  } = useAutoloc();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [bookingFilter, setBookingFilter] = useState<'Toutes' | BookingStatus>('Toutes');
  const [fleetSearch, setFleetSearch] = useState('');

  // Vehicle Add/Edit Modal state
  const [vehicleModalOpen, setVehicleModalOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [vForm, setVForm] = useState({
    brand: 'Toyota',
    model: '',
    year: 2024,
    category: 'SUV' as VehicleCategory,
    transmission: 'Automatique' as TransmissionType,
    fuel: 'Essence' as FuelType,
    seats: 5,
    dailyPrice: 45000,
    availabilityStatus: 'Disponible (démo)' as AvailabilityStatus,
    image: DEMO_IMAGE_CHOICES[1].path,
    description: '',
  });

  // Pricing Form state
  const [pricingForm, setPricingForm] = useState<PricingSettings>(pricing);

  // New Location Form state
  const [locForm, setLocForm] = useState({
    city: '',
    name: '',
    address: '',
    hours: '08:00 – 19:00 (Lun–Sam)',
    phone: '+229 01 97 42 10 99',
  });

  // KPIs
  const totalVehicles = vehicles.length;
  const activeBookingsCount = useMemo(
    () => bookings.filter((b) => b.status === 'Confirmée' || b.status === 'En cours').length,
    [bookings]
  );
  const pendingBookingsCount = useMemo(
    () => bookings.filter((b) => b.status === 'En attente').length,
    [bookings]
  );
  const demoRevenue = useMemo(
    () =>
      bookings
        .filter((b) => b.status === 'Confirmée' || b.status === 'En cours' || b.status === 'Terminée')
        .reduce((sum, b) => sum + b.totalPrice, 0),
    [bookings]
  );

  const filteredFleet = useMemo(() => {
    const q = fleetSearch.trim().toLowerCase();
    if (!q) return vehicles;
    return vehicles.filter((v) =>
      `${v.brand} ${v.model} ${v.category} ${v.plateDemo}`.toLowerCase().includes(q)
    );
  }, [vehicles, fleetSearch]);

  const filteredBookings = useMemo(() => {
    if (bookingFilter === 'Toutes') return bookings;
    return bookings.filter((b) => b.status === bookingFilter);
  }, [bookings, bookingFilter]);

  const revenueByCategory = useMemo(() => {
    const map: Record<string, number> = { Berline: 0, SUV: 0, '4x4': 0, Luxe: 0, Compacte: 0 };
    bookings
      .filter((b) => b.status !== 'Refusée')
      .forEach((b) => {
        const veh = vehicles.find((v) => v.id === b.vehicleId);
        if (veh) {
          map[veh.category] = (map[veh.category] || 0) + b.totalPrice;
        }
      });
    const maxVal = Math.max(1, ...Object.values(map));
    return Object.entries(map).map(([cat, total]) => ({
      cat,
      total,
      pct: Math.round((total / maxVal) * 100),
    }));
  }, [bookings, vehicles]);

  const openAddVehicle = () => {
    setEditingVehicle(null);
    setVForm({
      brand: 'Toyota',
      model: '',
      year: 2024,
      category: 'SUV',
      transmission: 'Automatique',
      fuel: 'Essence',
      seats: 5,
      dailyPrice: 45000,
      availabilityStatus: 'Disponible (démo)',
      image: DEMO_IMAGE_CHOICES[1].path,
      description:
        'Véhicule récent climatisé, préparé pour les trajets urbains et interurbains au Bénin.',
    });
    setVehicleModalOpen(true);
  };

  const openEditVehicle = (v: Vehicle) => {
    setEditingVehicle(v);
    setVForm({
      brand: v.brand,
      model: v.model,
      year: v.year,
      category: v.category,
      transmission: v.transmission,
      fuel: v.fuel,
      seats: v.seats,
      dailyPrice: v.dailyPrice,
      availabilityStatus: v.availabilityStatus,
      image: v.images[0] || DEMO_IMAGE_CHOICES[0].path,
      description: v.description,
    });
    setVehicleModalOpen(true);
  };

  const handleSaveVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vForm.brand.trim() || !vForm.model.trim()) return;
    const fullName = `${vForm.brand.trim()} ${vForm.model.trim()}`;

    if (editingVehicle) {
      updateVehicle({
        ...editingVehicle,
        brand: vForm.brand.trim(),
        model: vForm.model.trim(),
        name: fullName,
        year: Number(vForm.year),
        category: vForm.category,
        transmission: vForm.transmission,
        fuel: vForm.fuel,
        seats: Number(vForm.seats),
        dailyPrice: Number(vForm.dailyPrice),
        availabilityStatus: vForm.availabilityStatus,
        images: [vForm.image, ...editingVehicle.images.slice(1)],
        description: vForm.description.trim(),
      });
    } else {
      addVehicle({
        brand: vForm.brand.trim(),
        model: vForm.model.trim(),
        name: fullName,
        year: Number(vForm.year),
        category: vForm.category,
        transmission: vForm.transmission,
        fuel: vForm.fuel,
        seats: Number(vForm.seats),
        dailyPrice: Number(vForm.dailyPrice),
        availabilityStatus: vForm.availabilityStatus,
        popularityScore: 85,
        images: [vForm.image, DEMO_IMAGE_CHOICES[0].path, DEMO_IMAGE_CHOICES[5].path],
        description: vForm.description.trim(),
        pickupLocationIds: locations.filter((l) => l.active).map((l) => l.id),
        plateDemo: `BJ-${Math.floor(1000 + Math.random() * 8999)}-AL (Démo)`,
        specs: {
          engine: '2.0L injection moderne',
          power: '165 ch',
          consumption: '6,8 L / 100 km',
          trunk: '500 L',
          airConditioning: 'Climatisation automatique',
          mileagePolicy: '250 km/jour inclus (démo)',
          depositAmount: 200000,
        },
        includedServices: [
          'Assurance dommages de démonstration',
          'Assistance routière 24h/24 au Bénin',
          'Préparation complète avant remise',
        ],
        rentalConditions: [
          'Permis de conduire valide depuis 2 ans',
          'Caution de démonstration sans débit réel',
        ],
      });
    }
    setVehicleModalOpen(false);
  };

  const handleSavePricing = (e: React.FormEvent) => {
    e.preventDefault();
    updatePricing(pricingForm);
  };

  const handleAddLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!locForm.city.trim() || !locForm.name.trim()) return;
    addLocation({
      city: locForm.city.trim(),
      name: locForm.name.trim(),
      address: locForm.address.trim() || `${locForm.city.trim()}, Bénin`,
      hours: locForm.hours,
      phone: locForm.phone,
      active: true,
    });
    setLocForm({
      city: '',
      name: '',
      address: '',
      hours: '08:00 – 19:00 (Lun–Sam)',
      phone: '+229 01 97 42 10 99',
    });
  };

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'overview', label: 'Vue d’ensemble', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'fleet', label: 'Parc automobile', icon: <Car className="w-4 h-4" />, badge: totalVehicles },
    {
      id: 'bookings',
      label: 'Réservations',
      icon: <CalendarClock className="w-4 h-4" />,
      badge: pendingBookingsCount,
    },
    { id: 'customers', label: 'Clients', icon: <Users className="w-4 h-4" /> },
    { id: 'pricing', label: 'Tarification', icon: <Tag className="w-4 h-4" /> },
    { id: 'locations', label: 'Agences & lieux', icon: <MapPin className="w-4 h-4" /> },
    { id: 'reports', label: 'Rapports & stats', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      {/* Top Contextual Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#202733]/10">
        <div>
          <p className="text-xs font-semibold text-[#FF7043]">
            Console d’Administration Agence · Données de démonstration
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#101C2C]">
            Gestion de flotte &amp; réservations
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={openAddVehicle}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FF7043] hover:bg-[#e85d32] text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Ajouter un véhicule</span>
          </button>
          <button
            type="button"
            onClick={() => loginAsDemo('client')}
            className="px-4 py-2.5 rounded-lg bg-white border border-[#202733]/15 text-[#101C2C] text-xs font-semibold hover:bg-[#F5F6F8] transition-colors whitespace-nowrap"
          >
            Vue Client (Démo)
          </button>
          <button
            type="button"
            onClick={resetDemoData}
            title="Réinitialiser les données de démonstration"
            className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg bg-white border border-[#202733]/15 text-[#8993A2] hover:text-[#101C2C] text-xs font-medium transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Réinitialiser</span>
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar */}
        <aside className="lg:col-span-3 bg-white rounded-xl border border-[#202733]/10 p-3">
          <nav aria-label="Menu administration" className="flex lg:flex-col gap-1 overflow-x-auto">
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
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span
                      className={`text-xs font-semibold tabular-nums ${
                        active ? 'text-[#FF7043]' : 'text-[#8993A2]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Admin Content */}
        <div className="lg:col-span-9 space-y-6">
          {/* OVERVIEW & KPIS */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl border border-[#202733]/10 p-5">
                  <p className="text-xs text-[#8993A2]">Total véhicules</p>
                  <p className="mt-1 font-display text-3xl font-extrabold text-[#101C2C] tabular-nums">
                    {totalVehicles}
                  </p>
                  <p className="mt-1 text-xs text-[#8993A2] tabular-nums">
                    {vehicles.filter((v) => v.availabilityStatus === 'Disponible (démo)').length}{' '}
                    disponibles (démo)
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-[#202733]/10 p-5">
                  <p className="text-xs text-[#8993A2]">Réservations actives</p>
                  <p className="mt-1 font-display text-3xl font-extrabold text-[#101C2C] tabular-nums">
                    {activeBookingsCount}
                  </p>
                  <p className="mt-1 text-xs text-[#8993A2]">Confirmées &amp; en cours</p>
                </div>

                <div className="bg-white rounded-xl border border-[#202733]/10 p-5">
                  <p className="text-xs text-[#8993A2]">Demandes en attente</p>
                  <p className="mt-1 font-display text-3xl font-extrabold text-[#FF7043] tabular-nums">
                    {pendingBookingsCount}
                  </p>
                  <p className="mt-1 text-xs text-[#8993A2]">À valider par l’agence</p>
                </div>

                <div className="bg-white rounded-xl border border-[#202733]/10 p-5">
                  <p className="text-xs text-[#8993A2]">Revenus (démonstration)</p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-[#101C2C] tabular-nums">
                    {formatFCFA(demoRevenue)}
                  </p>
                  <p className="mt-1 text-xs text-[#8993A2]">Volume simulé FCFA</p>
                </div>
              </div>

              {/* Pending Requests Action Queue */}
              <div className="bg-white rounded-xl border border-[#202733]/10 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-lg font-bold text-[#101C2C]">
                    Demandes en attente de validation
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('bookings')}
                    className="text-xs font-semibold text-[#FF7043] hover:text-[#e85d32]"
                  >
                    Voir toutes les réservations
                  </button>
                </div>

                {bookings.filter((b) => b.status === 'En attente').length === 0 ? (
                  <p className="text-sm text-[#8993A2] py-4">
                    Toutes les demandes de démonstration ont été traitées.
                  </p>
                ) : (
                  <div className="divide-y divide-[#202733]/10">
                    {bookings
                      .filter((b) => b.status === 'En attente')
                      .map((bk) => {
                        const veh = vehicles.find((v) => v.id === bk.vehicleId);
                        const loc = locations.find((l) => l.id === bk.pickupLocationId);
                        return (
                          <div
                            key={bk.id}
                            className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                          >
                            <div>
                              <p className="text-xs text-[#8993A2] tabular-nums">
                                {bk.reference} · {bk.days} jour(s) · {loc?.city}
                              </p>
                              <p className="font-display text-sm font-bold text-[#101C2C]">
                                {veh?.name || 'Véhicule'} — {bk.customerName}
                              </p>
                              <p className="text-xs text-[#202733]/75 tabular-nums">
                                {formatDateShortFr(bk.startDateTime)} →{' '}
                                {formatDateShortFr(bk.endDateTime)} ·{' '}
                                <strong className="text-[#101C2C]">
                                  {formatFCFA(bk.totalPrice)}
                                </strong>
                              </p>
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => updateBookingStatus(bk.id, 'Confirmée')}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Confirmer</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => updateBookingStatus(bk.id, 'Refusée')}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold transition-colors"
                              >
                                <X className="w-3.5 h-3.5" />
                                <span>Refuser</span>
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

          {/* FLEET INVENTORY CRUD */}
          {activeTab === 'fleet' && (
            <div className="bg-white rounded-xl border border-[#202733]/10 p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h2 className="font-display text-xl font-bold text-[#101C2C]">
                  Inventaire du parc automobile ({filteredFleet.length})
                </h2>

                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#8993A2] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={fleetSearch}
                      onChange={(e) => setFleetSearch(e.target.value)}
                      placeholder="Rechercher un véhicule..."
                      className="pl-9 pr-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={openAddVehicle}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#101C2C] hover:bg-[#FF7043] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Ajouter</span>
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#202733]/10 text-xs text-[#8993A2]">
                      <th className="py-3 pr-4 font-semibold">Véhicule</th>
                      <th className="py-3 pr-4 font-semibold">Catégorie</th>
                      <th className="py-3 pr-4 font-semibold">Spécifications</th>
                      <th className="py-3 pr-4 font-semibold text-right">Tarif / jour</th>
                      <th className="py-3 pr-4 font-semibold">Statut démo</th>
                      <th className="py-3 pl-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#202733]/10">
                    {filteredFleet.map((v) => (
                      <tr key={v.id} className="hover:bg-[#F5F6F8]/60">
                        <td className="py-3.5 pr-4">
                          <div className="flex items-center gap-3">
                            <div className="w-14 h-10 rounded-md overflow-hidden bg-[#F5F6F8] shrink-0">
                              <VehicleImage
                                src={v.images[0]}
                                alt={v.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div>
                              <p className="font-semibold text-[#101C2C]">{v.name}</p>
                              <p className="text-xs text-[#8993A2] tabular-nums">{v.plateDemo}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 pr-4 text-xs text-[#202733]">{v.category}</td>
                        <td className="py-3.5 pr-4 text-xs text-[#8993A2]">
                          {v.transmission} · {v.fuel} · {v.seats} pl.
                        </td>
                        <td className="py-3.5 pr-4 text-right font-semibold tabular-nums text-[#101C2C]">
                          {formatFCFA(v.dailyPrice)}
                        </td>
                        <td className="py-3.5 pr-4">
                          <AvailabilityIndicator status={v.availabilityStatus} />
                        </td>
                        <td className="py-3.5 pl-4 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditVehicle(v)}
                              aria-label={`Modifier ${v.name}`}
                              className="p-2 rounded-lg border border-[#202733]/12 text-[#202733] hover:bg-[#F5F6F8]"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteVehicle(v.id)}
                              aria-label={`Supprimer ${v.name}`}
                              className="p-2 rounded-lg border border-rose-200 text-rose-700 hover:bg-rose-50"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* BOOKINGS MANAGEMENT */}
          {activeTab === 'bookings' && (
            <div className="bg-white rounded-xl border border-[#202733]/10 p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h2 className="font-display text-xl font-bold text-[#101C2C]">
                  Gestion des réservations ({filteredBookings.length})
                </h2>

                <div className="flex flex-wrap gap-1 p-1 bg-[#F5F6F8] rounded-lg">
                  {(['Toutes', 'En attente', 'Confirmée', 'En cours', 'Terminée', 'Refusée'] as const).map(
                    (st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setBookingFilter(st)}
                        className={`px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                          bookingFilter === st
                            ? 'bg-white text-[#101C2C] shadow-xs font-semibold'
                            : 'text-[#8993A2] hover:text-[#101C2C]'
                        }`}
                      >
                        {st}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#202733]/10 text-xs text-[#8993A2]">
                      <th className="py-3 pr-4 font-semibold">Référence</th>
                      <th className="py-3 pr-4 font-semibold">Client</th>
                      <th className="py-3 pr-4 font-semibold">Véhicule &amp; Période</th>
                      <th className="py-3 pr-4 font-semibold text-right">Total</th>
                      <th className="py-3 pr-4 font-semibold">Statut</th>
                      <th className="py-3 pl-4 font-semibold text-right">Décision</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#202733]/10">
                    {filteredBookings.map((bk) => {
                      const veh = vehicles.find((v) => v.id === bk.vehicleId);
                      const loc = locations.find((l) => l.id === bk.pickupLocationId);
                      return (
                        <tr key={bk.id} className="hover:bg-[#F5F6F8]/60">
                          <td className="py-3.5 pr-4 font-semibold tabular-nums text-[#101C2C]">
                            {bk.reference}
                          </td>
                          <td className="py-3.5 pr-4">
                            <p className="font-medium text-[#101C2C]">{bk.customerName}</p>
                            <p className="text-xs text-[#8993A2]">{bk.customerPhone}</p>
                          </td>
                          <td className="py-3.5 pr-4">
                            <p className="font-medium text-[#202733]">{veh?.name || 'Véhicule'}</p>
                            <p className="text-xs text-[#8993A2] tabular-nums">
                              {loc?.city} · {formatDateShortFr(bk.startDateTime)} ({bk.days} j)
                            </p>
                          </td>
                          <td className="py-3.5 pr-4 text-right font-semibold tabular-nums text-[#101C2C]">
                            {formatFCFA(bk.totalPrice)}
                          </td>
                          <td className="py-3.5 pr-4">
                            <BookingStatusLabel status={bk.status} />
                          </td>
                          <td className="py-3.5 pl-4 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              {bk.status === 'En attente' && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => updateBookingStatus(bk.id, 'Confirmée')}
                                    className="px-2.5 py-1.5 rounded-md bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800"
                                  >
                                    Confirmer
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => updateBookingStatus(bk.id, 'Refusée')}
                                    className="px-2.5 py-1.5 rounded-md border border-rose-200 text-rose-700 text-xs font-semibold hover:bg-rose-50"
                                  >
                                    Refuser
                                  </button>
                                </>
                              )}
                              {bk.status === 'Confirmée' && (
                                <button
                                  type="button"
                                  onClick={() => updateBookingStatus(bk.id, 'En cours')}
                                  className="px-2.5 py-1.5 rounded-md bg-[#101C2C] text-white text-xs font-semibold"
                                >
                                  Démarrer
                                </button>
                              )}
                              {bk.status === 'En cours' && (
                                <button
                                  type="button"
                                  onClick={() => updateBookingStatus(bk.id, 'Terminée')}
                                  className="px-2.5 py-1.5 rounded-md border border-[#202733]/20 text-[#101C2C] text-xs font-semibold hover:bg-[#F5F6F8]"
                                >
                                  Clôturer
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* CUSTOMERS */}
          {activeTab === 'customers' && (
            <div className="bg-white rounded-xl border border-[#202733]/10 p-6">
              <h2 className="font-display text-xl font-bold text-[#101C2C] mb-5">
                Portefeuille clients (Démonstration)
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#202733]/10 text-xs text-[#8993A2]">
                      <th className="py-3 pr-4 font-semibold">Client</th>
                      <th className="py-3 pr-4 font-semibold">Ville / Société</th>
                      <th className="py-3 pr-4 font-semibold">Permis (démo)</th>
                      <th className="py-3 pr-4 font-semibold text-right">Dossiers</th>
                      <th className="py-3 pl-4 font-semibold text-right">Volume FCFA</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#202733]/10">
                    {customers.map((c) => {
                      const cBookings = bookings.filter(
                        (b) =>
                          b.customerId === c.id ||
                          b.customerEmail.toLowerCase() === c.email.toLowerCase()
                      );
                      const cTotal = cBookings
                        .filter((b) => b.status !== 'Refusée')
                        .reduce((s, b) => s + b.totalPrice, 0);
                      return (
                        <tr key={c.id} className="hover:bg-[#F5F6F8]/60">
                          <td className="py-3.5 pr-4">
                            <p className="font-semibold text-[#101C2C]">{c.fullName}</p>
                            <p className="text-xs text-[#8993A2]">
                              {c.email} · {c.phone}
                            </p>
                          </td>
                          <td className="py-3.5 pr-4">
                            <p className="text-[#202733]">{c.city}</p>
                            <p className="text-xs text-[#8993A2]">{c.company || 'Particulier'}</p>
                          </td>
                          <td className="py-3.5 pr-4 text-xs tabular-nums text-[#202733]">
                            {c.driverLicenseNumber}
                          </td>
                          <td className="py-3.5 pr-4 text-right font-semibold tabular-nums text-[#101C2C]">
                            {cBookings.length}
                          </td>
                          <td className="py-3.5 pl-4 text-right font-semibold tabular-nums text-[#101C2C]">
                            {formatFCFA(cTotal)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PRICING MANAGEMENT */}
          {activeTab === 'pricing' && (
            <div className="bg-white rounded-xl border border-[#202733]/10 p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#101C2C]">
                Politique tarifaire &amp; remises automatiques
              </h2>
              <p className="mt-1 text-sm text-[#8993A2]">
                Les paramètres modifiés ici s’appliquent en direct dans le calculateur des fiches
                véhicules.
              </p>

              <form onSubmit={handleSavePricing} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="pr-wknd" className="block text-xs font-semibold text-[#101C2C] mb-1.5">
                    Remise Week-end (%)
                  </label>
                  <input
                    id="pr-wknd"
                    type="number"
                    min={0}
                    max={50}
                    value={pricingForm.weekendDiscountPercent}
                    onChange={(e) =>
                      setPricingForm((p) => ({
                        ...p,
                        weekendDiscountPercent: Number(e.target.value),
                      }))
                    }
                    className="w-full px-3 py-2.5 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                  />
                </div>

                <div>
                  <label htmlFor="pr-long" className="block text-xs font-semibold text-[#101C2C] mb-1.5">
                    Remise Longue Durée (%)
                  </label>
                  <input
                    id="pr-long"
                    type="number"
                    min={0}
                    max={60}
                    value={pricingForm.longTermDiscountPercent}
                    onChange={(e) =>
                      setPricingForm((p) => ({
                        ...p,
                        longTermDiscountPercent: Number(e.target.value),
                      }))
                    }
                    className="w-full px-3 py-2.5 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                  />
                </div>

                <div>
                  <label htmlFor="pr-days" className="block text-xs font-semibold text-[#101C2C] mb-1.5">
                    Seuil Longue Durée (nombre de jours)
                  </label>
                  <input
                    id="pr-days"
                    type="number"
                    min={3}
                    max={30}
                    value={pricingForm.longTermMinDays}
                    onChange={(e) =>
                      setPricingForm((p) => ({ ...p, longTermMinDays: Number(e.target.value) }))
                    }
                    className="w-full px-3 py-2.5 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                  />
                </div>

                <div>
                  <label htmlFor="pr-chauf" className="block text-xs font-semibold text-[#101C2C] mb-1.5">
                    Tarif journalier Chauffeur (FCFA)
                  </label>
                  <input
                    id="pr-chauf"
                    type="number"
                    min={5000}
                    step={1000}
                    value={pricingForm.chauffeurDailyRate}
                    onChange={(e) =>
                      setPricingForm((p) => ({
                        ...p,
                        chauffeurDailyRate: Number(e.target.value),
                      }))
                    }
                    className="w-full px-3 py-2.5 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                  />
                </div>

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="px-5 py-3 rounded-lg bg-[#101C2C] hover:bg-[#FF7043] text-white text-sm font-semibold transition-colors"
                  >
                    Appliquer la grille tarifaire
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* LOCATIONS */}
          {activeTab === 'locations' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-[#202733]/10 p-6">
                <h2 className="font-display text-xl font-bold text-[#101C2C] mb-5">
                  Agences &amp; lieux de prise en charge
                </h2>
                <div className="divide-y divide-[#202733]/10">
                  {locations.map((loc) => (
                    <div
                      key={loc.id}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#FF7043]">{loc.city}</p>
                        <p className="font-display text-sm font-bold text-[#101C2C]">{loc.name}</p>
                        <p className="text-xs text-[#8993A2]">
                          {loc.address} · {loc.hours}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleLocationActive(loc.id)}
                        className={`px-3.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                          loc.active
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                            : 'bg-[#F5F6F8] border-[#202733]/15 text-[#8993A2]'
                        }`}
                      >
                        {loc.active ? 'Agence active' : 'Désactivée'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <form
                onSubmit={handleAddLocation}
                className="bg-white rounded-xl border border-[#202733]/10 p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 items-end"
              >
                <div>
                  <label htmlFor="loc-city" className="block text-xs font-semibold text-[#101C2C] mb-1">
                    Ville
                  </label>
                  <input
                    id="loc-city"
                    type="text"
                    required
                    value={locForm.city}
                    onChange={(e) => setLocForm((p) => ({ ...p, city: e.target.value }))}
                    placeholder="Ex. Bohicon"
                    className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg"
                  />
                </div>
                <div>
                  <label htmlFor="loc-name" className="block text-xs font-semibold text-[#101C2C] mb-1">
                    Nom du point de retrait
                  </label>
                  <input
                    id="loc-name"
                    type="text"
                    required
                    value={locForm.name}
                    onChange={(e) => setLocForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Ex. Relais Centre Bohicon"
                    className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg"
                  />
                </div>
                <button
                  type="submit"
                  className="py-2.5 px-4 rounded-lg bg-[#101C2C] hover:bg-[#FF7043] text-white text-xs font-semibold transition-colors"
                >
                  Ajouter l’agence
                </button>
              </form>
            </div>
          )}

          {/* REPORTS & STATISTICS */}
          {activeTab === 'reports' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-[#202733]/10 p-6 sm:p-8">
                <div className="flex items-center gap-2.5 mb-6">
                  <Building2 className="w-5 h-5 text-[#FF7043]" />
                  <h2 className="font-display text-xl font-bold text-[#101C2C]">
                    Répartition des revenus de démonstration par catégorie
                  </h2>
                </div>

                <div className="space-y-4">
                  {revenueByCategory.map((row) => (
                    <div key={row.cat} className="space-y-1.5">
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="font-semibold text-[#101C2C]">{row.cat}</span>
                        <span className="font-semibold tabular-nums text-[#202733]">
                          {formatFCFA(row.total)}
                        </span>
                      </div>
                      <div className="h-2.5 w-full bg-[#F5F6F8] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#FF7043] rounded-full transition-all duration-300"
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-[#202733]/10 p-6">
                <h3 className="font-display text-lg font-bold text-[#101C2C] mb-4">
                  Indice de demande par modèle (démo)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[...vehicles]
                    .sort((a, b) => b.popularityScore - a.popularityScore)
                    .slice(0, 6)
                    .map((v) => (
                      <div
                        key={v.id}
                        className="p-4 rounded-xl bg-[#F5F6F8] flex items-center justify-between gap-4"
                      >
                        <div>
                          <p className="font-semibold text-sm text-[#101C2C]">{v.name}</p>
                          <p className="text-xs text-[#8993A2]">{v.category}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-display text-sm font-extrabold text-[#101C2C] tabular-nums">
                            {formatFCFA(v.dailyPrice)}/j
                          </p>
                          <p className="text-xs text-[#FF7043] tabular-nums">
                            Indice {v.popularityScore}/100
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ADD / EDIT VEHICLE MODAL */}
      {vehicleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#101C2C]/60 p-4">
          <div className="bg-white rounded-2xl border border-[#202733]/10 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#202733]/10">
              <h2 className="font-display text-xl font-bold text-[#101C2C]">
                {editingVehicle ? `Modifier ${editingVehicle.name}` : 'Ajouter un véhicule au parc'}
              </h2>
              <button
                type="button"
                onClick={() => setVehicleModalOpen(false)}
                aria-label="Fermer"
                className="w-9 h-9 rounded-lg border border-[#202733]/15 flex items-center justify-center text-[#202733]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveVehicle} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="vf-brand" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Marque
                </label>
                <input
                  id="vf-brand"
                  type="text"
                  required
                  value={vForm.brand}
                  onChange={(e) => setVForm((p) => ({ ...p, brand: e.target.value }))}
                  className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg"
                />
              </div>

              <div>
                <label htmlFor="vf-model" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Modèle
                </label>
                <input
                  id="vf-model"
                  type="text"
                  required
                  value={vForm.model}
                  onChange={(e) => setVForm((p) => ({ ...p, model: e.target.value }))}
                  placeholder="Ex. Fortuner"
                  className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg"
                />
              </div>

              <div>
                <label htmlFor="vf-cat" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Catégorie
                </label>
                <select
                  id="vf-cat"
                  value={vForm.category}
                  onChange={(e) =>
                    setVForm((p) => ({ ...p, category: e.target.value as VehicleCategory }))
                  }
                  className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg"
                >
                  <option value="Berline">Berline</option>
                  <option value="SUV">SUV</option>
                  <option value="4x4">4x4</option>
                  <option value="Luxe">Luxe</option>
                  <option value="Compacte">Compacte</option>
                </select>
              </div>

              <div>
                <label htmlFor="vf-price" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Prix journalier (FCFA)
                </label>
                <input
                  id="vf-price"
                  type="number"
                  min={15000}
                  step={1000}
                  required
                  value={vForm.dailyPrice}
                  onChange={(e) => setVForm((p) => ({ ...p, dailyPrice: Number(e.target.value) }))}
                  className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg tabular-nums"
                />
              </div>

              <div>
                <label htmlFor="vf-trans" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Transmission
                </label>
                <select
                  id="vf-trans"
                  value={vForm.transmission}
                  onChange={(e) =>
                    setVForm((p) => ({ ...p, transmission: e.target.value as TransmissionType }))
                  }
                  className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg"
                >
                  <option value="Automatique">Automatique</option>
                  <option value="Manuelle">Manuelle</option>
                </select>
              </div>

              <div>
                <label htmlFor="vf-fuel" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Carburant
                </label>
                <select
                  id="vf-fuel"
                  value={vForm.fuel}
                  onChange={(e) => setVForm((p) => ({ ...p, fuel: e.target.value as FuelType }))}
                  className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg"
                >
                  <option value="Essence">Essence</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Hybride">Hybride</option>
                </select>
              </div>

              <div>
                <label htmlFor="vf-seats" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Places
                </label>
                <select
                  id="vf-seats"
                  value={vForm.seats}
                  onChange={(e) => setVForm((p) => ({ ...p, seats: Number(e.target.value) }))}
                  className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg"
                >
                  <option value={5}>5 places</option>
                  <option value={7}>7 places</option>
                </select>
              </div>

              <div>
                <label htmlFor="vf-avail" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Statut (démo)
                </label>
                <select
                  id="vf-avail"
                  value={vForm.availabilityStatus}
                  onChange={(e) =>
                    setVForm((p) => ({
                      ...p,
                      availabilityStatus: e.target.value as AvailabilityStatus,
                    }))
                  }
                  className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg"
                >
                  <option value="Disponible (démo)">Disponible (démo)</option>
                  <option value="Réservé (démo)">Réservé (démo)</option>
                  <option value="En entretien (démo)">En entretien (démo)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="vf-img" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Photographie de démonstration
                </label>
                <select
                  id="vf-img"
                  value={vForm.image}
                  onChange={(e) => setVForm((p) => ({ ...p, image: e.target.value }))}
                  className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg"
                >
                  {DEMO_IMAGE_CHOICES.map((img) => (
                    <option key={img.path} value={img.path}>
                      {img.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="vf-desc" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Description
                </label>
                <textarea
                  id="vf-desc"
                  rows={3}
                  value={vForm.description}
                  onChange={(e) => setVForm((p) => ({ ...p, description: e.target.value }))}
                  className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg"
                />
              </div>

              <div className="sm:col-span-2 pt-3 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setVehicleModalOpen(false)}
                  className="px-4 py-2.5 rounded-lg border border-[#202733]/15 text-xs font-semibold text-[#202733]"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#FF7043] hover:bg-[#e85d32] text-white text-xs font-semibold"
                >
                  {editingVehicle ? 'Enregistrer les modifications' : 'Ajouter au parc'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
