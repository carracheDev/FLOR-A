import React, { useEffect, useMemo, useState } from 'react';
import { Car, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { VehicleCard } from '../components/vehicle/VehicleCard';
import { useAutoloc } from '../context/AutolocContext';
import {
  AvailabilityStatus,
  FuelType,
  TransmissionType,
  VehicleCategory,
} from '../types';
import { formatFCFA } from '../utils/format';

type SortOption = 'popularity' | 'price-asc' | 'price-desc';

export const VehiclesPage: React.FC = () => {
  const { vehicles, locations, searchCriteria, setSearchCriteria } = useAutoloc();

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'Toutes' | VehicleCategory>(searchCriteria.category);
  const [maxPrice, setMaxPrice] = useState<number>(110000);
  const [transmission, setTransmission] = useState<'Toutes' | TransmissionType>('Toutes');
  const [fuel, setFuel] = useState<'Tous' | FuelType>('Tous');
  const [seats, setSeats] = useState<'Toutes' | '5' | '7'>('Toutes');
  const [brand, setBrand] = useState<string>('Toutes');
  const [availability, setAvailability] = useState<'Toutes' | AvailabilityStatus>('Toutes');
  const [sortBy, setSortBy] = useState<SortOption>('popularity');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isFiltering, setIsFiltering] = useState(false);

  useEffect(() => {
    setCategory(searchCriteria.category);
  }, [searchCriteria.category]);

  const brands = useMemo(() => {
    return Array.from(new Set(vehicles.map((v) => v.brand))).sort();
  }, [vehicles]);

  const triggerFilterFeedback = () => {
    setIsFiltering(true);
    window.setTimeout(() => setIsFiltering(false), 160);
  };

  const resetFilters = () => {
    setQuery('');
    setCategory('Toutes');
    setMaxPrice(110000);
    setTransmission('Toutes');
    setFuel('Tous');
    setSeats('Toutes');
    setBrand('Toutes');
    setAvailability('Toutes');
    setSortBy('popularity');
    setSearchCriteria((prev) => ({ ...prev, category: 'Toutes' }));
    triggerFilterFeedback();
  };

  const filteredVehicles = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = vehicles.filter((v) => {
      if (q && !`${v.brand} ${v.model} ${v.category} ${v.description}`.toLowerCase().includes(q)) {
        return false;
      }
      if (category !== 'Toutes' && v.category !== category) return false;
      if (v.dailyPrice > maxPrice) return false;
      if (transmission !== 'Toutes' && v.transmission !== transmission) return false;
      if (fuel !== 'Tous' && v.fuel !== fuel) return false;
      if (seats !== 'Toutes' && v.seats !== Number(seats)) return false;
      if (brand !== 'Toutes' && v.brand !== brand) return false;
      if (availability !== 'Toutes' && v.availabilityStatus !== availability) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.dailyPrice - b.dailyPrice;
      if (sortBy === 'price-desc') return b.dailyPrice - a.dailyPrice;
      return b.popularityScore - a.popularityScore;
    });
  }, [
    vehicles,
    query,
    category,
    maxPrice,
    transmission,
    fuel,
    seats,
    brand,
    availability,
    sortBy,
  ]);

  const activeLocation = locations.find((l) => l.id === searchCriteria.pickupLocationId);

  const FilterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-base font-bold text-[#101C2C]">Filtres</h2>
        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FF7043] hover:text-[#e85d32]"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Réinitialiser</span>
        </button>
      </div>

      {/* Search text */}
      <div>
        <label htmlFor="filter-q" className="block text-xs font-semibold text-[#101C2C] mb-1.5">
          Recherche par modèle
        </label>
        <div className="relative">
          <Search className="w-4 h-4 text-[#8993A2] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="filter-q"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Corolla, RAV4, Mercedes..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <label htmlFor="filter-cat" className="block text-xs font-semibold text-[#101C2C] mb-1.5">
          Catégorie de véhicule
        </label>
        <select
          id="filter-cat"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value as 'Toutes' | VehicleCategory);
            triggerFilterFeedback();
          }}
          className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
        >
          <option value="Toutes">Toutes les catégories</option>
          <option value="Berline">Berline</option>
          <option value="SUV">SUV</option>
          <option value="4x4">4x4</option>
          <option value="Luxe">Luxe</option>
          <option value="Compacte">Compacte</option>
        </select>
      </div>

      {/* Daily price slider */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="filter-price" className="text-xs font-semibold text-[#101C2C]">
            Prix max / jour
          </label>
          <span className="text-xs font-bold text-[#FF7043] tabular-nums">
            {formatFCFA(maxPrice)}
          </span>
        </div>
        <input
          id="filter-price"
          type="range"
          min={25000}
          max={110000}
          step={5000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#FF7043]"
        />
        <div className="flex justify-between text-[11px] text-[#8993A2] tabular-nums mt-1">
          <span>25 000 FCFA</span>
          <span>110 000 FCFA</span>
        </div>
      </div>

      {/* Brand */}
      <div>
        <label htmlFor="filter-brand" className="block text-xs font-semibold text-[#101C2C] mb-1.5">
          Marque
        </label>
        <select
          id="filter-brand"
          value={brand}
          onChange={(e) => {
            setBrand(e.target.value);
            triggerFilterFeedback();
          }}
          className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
        >
          <option value="Toutes">Toutes les marques</option>
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      {/* Transmission */}
      <div>
        <span className="block text-xs font-semibold text-[#101C2C] mb-1.5">Transmission</span>
        <div className="grid grid-cols-3 gap-1.5">
          {(['Toutes', 'Automatique', 'Manuelle'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setTransmission(t);
                triggerFilterFeedback();
              }}
              className={`py-2 px-2 rounded-lg text-xs font-medium border transition-colors ${
                transmission === t
                  ? 'bg-[#101C2C] text-white border-[#101C2C]'
                  : 'bg-[#F5F6F8] text-[#202733] border-[#202733]/10 hover:border-[#202733]/25'
              }`}
            >
              {t === 'Automatique' ? 'Auto' : t}
            </button>
          ))}
        </div>
      </div>

      {/* Fuel */}
      <div>
        <label htmlFor="filter-fuel" className="block text-xs font-semibold text-[#101C2C] mb-1.5">
          Carburant
        </label>
        <select
          id="filter-fuel"
          value={fuel}
          onChange={(e) => {
            setFuel(e.target.value as 'Tous' | FuelType);
            triggerFilterFeedback();
          }}
          className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
        >
          <option value="Tous">Tous carburants</option>
          <option value="Essence">Essence</option>
          <option value="Diesel">Diesel</option>
          <option value="Hybride">Hybride</option>
        </select>
      </div>

      {/* Seats */}
      <div>
        <span className="block text-xs font-semibold text-[#101C2C] mb-1.5">Nombre de places</span>
        <div className="grid grid-cols-3 gap-1.5">
          {(
            [
              { label: 'Toutes', val: 'Toutes' },
              { label: '5 places', val: '5' },
              { label: '7 places', val: '7' },
            ] as const
          ).map((item) => (
            <button
              key={item.val}
              type="button"
              onClick={() => {
                setSeats(item.val);
                triggerFilterFeedback();
              }}
              className={`py-2 px-2 rounded-lg text-xs font-medium border transition-colors ${
                seats === item.val
                  ? 'bg-[#101C2C] text-white border-[#101C2C]'
                  : 'bg-[#F5F6F8] text-[#202733] border-[#202733]/10 hover:border-[#202733]/25'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div>
        <label htmlFor="filter-avail" className="block text-xs font-semibold text-[#101C2C] mb-1.5">
          Disponibilité (démo)
        </label>
        <select
          id="filter-avail"
          value={availability}
          onChange={(e) => {
            setAvailability(e.target.value as 'Toutes' | AvailabilityStatus);
            triggerFilterFeedback();
          }}
          className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
        >
          <option value="Toutes">Tous les statuts</option>
          <option value="Disponible (démo)">Disponible (démo)</option>
          <option value="Réservé (démo)">Réservé (démo)</option>
          <option value="En entretien (démo)">En entretien (démo)</option>
        </select>
      </div>
    </div>
  );

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#202733]/10">
        <div>
          <p className="text-xs font-semibold text-[#FF7043] tracking-wide">
            Catalogue de démonstration · Tarifs en FCFA
          </p>
          <h1 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold text-[#101C2C] tracking-tight">
            Nos véhicules
          </h1>
          <p className="mt-2 text-sm text-[#8993A2]">
            {activeLocation
              ? `Agence présélectionnée : ${activeLocation.city} (${activeLocation.name})`
              : 'Sélection complète disponible au Bénin'}
          </p>
        </div>

        {/* Sort & Mobile Filter Trigger */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#202733]/15 text-sm font-medium text-[#101C2C]"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filtres</span>
          </button>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-vehicles" className="text-xs font-medium text-[#8993A2]">
              Trier par
            </label>
            <select
              id="sort-vehicles"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-3 py-2 text-sm bg-white border border-[#202733]/15 rounded-lg text-[#101C2C] font-medium focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
            >
              <option value="popularity">Popularité</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-3 bg-white rounded-xl border border-[#202733]/10 p-6 sticky top-24">
          {FilterPanel}
        </aside>

        {/* Results Grid */}
        <div className="lg:col-span-9">
          <div className="mb-5 flex items-center justify-between text-xs sm:text-sm text-[#8993A2]">
            <p className="tabular-nums">
              <strong className="text-[#101C2C] font-semibold">{filteredVehicles.length}</strong>{' '}
              véhicule{filteredVehicles.length > 1 ? 's' : ''} affiché
              {filteredVehicles.length > 1 ? 's' : ''} (données de démonstration)
            </p>
          </div>

          {isFiltering ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="bg-white rounded-xl border border-[#202733]/10 h-[380px] animate-pulse"
                />
              ))}
            </div>
          ) : filteredVehicles.length === 0 ? (
            <div className="bg-white rounded-xl border border-[#202733]/10 p-12 text-center">
              <Car className="w-10 h-10 text-[#8993A2] mx-auto mb-3" strokeWidth={1.5} />
              <h2 className="font-display text-lg font-bold text-[#101C2C]">
                Aucun véhicule ne correspond à ces critères
              </h2>
              <p className="mt-2 text-sm text-[#8993A2] max-w-md mx-auto">
                Élargissez votre budget journalier ou réinitialisez les filtres pour afficher
                l’ensemble de notre flotte de démonstration.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF7043] hover:bg-[#e85d32] text-white text-sm font-semibold transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Réinitialiser les filtres</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredVehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end bg-[#101C2C]/50 backdrop-blur-xs">
          <div className="w-full max-w-sm bg-white h-full overflow-y-auto p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#202733]/10">
              <span className="font-display text-lg font-bold text-[#101C2C]">
                Filtrer la flotte
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Fermer les filtres"
                className="w-9 h-9 rounded-lg flex items-center justify-center border border-[#202733]/15 text-[#202733]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {FilterPanel}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-8 w-full py-3 rounded-lg bg-[#101C2C] text-white text-sm font-semibold"
            >
              Afficher les {filteredVehicles.length} résultat(s)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
