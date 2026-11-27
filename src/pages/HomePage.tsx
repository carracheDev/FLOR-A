import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Headphones,
  MapPin,
  Search,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import { VehicleCard } from '../components/vehicle/VehicleCard';
import { VehicleImage } from '../components/ui/VehicleImage';
import { useAutoloc } from '../context/AutolocContext';
import { DEMO_TESTIMONIALS, HERO_IMAGE } from '../data/demoData';
import { VehicleCategory } from '../types';

export const HomePage: React.FC = () => {
  const {
    vehicles,
    locations,
    pricing,
    searchCriteria,
    setSearchCriteria,
    navigate,
    showToast,
  } = useAutoloc();

  const [selectedQuickCategory, setSelectedQuickCategory] = useState<'Toutes' | VehicleCategory>(
    'Toutes'
  );

  const activeLocations = useMemo(() => locations.filter((l) => l.active), [locations]);

  const featuredVehicles = useMemo(() => {
    const filtered =
      selectedQuickCategory === 'Toutes'
        ? vehicles
        : vehicles.filter((v) => v.category === selectedQuickCategory);
    return filtered.slice(0, 6);
  }, [vehicles, selectedQuickCategory]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const start = new Date(searchCriteria.startDateTime);
    const end = new Date(searchCriteria.endDateTime);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) {
      showToast('La date de retour doit être postérieure à la date de départ.', 'error');
      return;
    }
    navigate('/vehicules');
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#101C2C] text-white overflow-hidden">
        <div className="absolute inset-0">
          <VehicleImage
            src={HERO_IMAGE}
            alt="SUV haut de gamme circulant sur un boulevard côtier en Afrique de l'Ouest"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#101C2C]/92 via-[#101C2C]/72 to-[#101C2C]/35"
          />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-24 lg:pb-24">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-medium text-white/80 tracking-wide">
              Drive Your Freedom · Cotonou, Porto-Novo, Ouidah, Parakou &amp; corridor ouest-africain
            </p>
            <h1
              className="mt-3 font-display font-extrabold text-white tracking-tight leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)', textWrap: 'balance' }}
            >
              Votre prochaine route commence ici.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
              Louez le véhicule idéal pour vos déplacements, vos vacances et vos aventures.
            </p>

            {/* Trust indicator & Promotional info */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/85">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#FF7043] shrink-0" />
                <span>Parc entretenu &amp; tarification claire en FCFA (démo)</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#FF7043] shrink-0" />
                <span>
                  Jusqu’à -{pricing.longTermDiscountPercent}% sur les séjours de{' '}
                  {pricing.longTermMinDays} jours et plus
                </span>
              </span>
            </div>
          </div>

          {/* Search & Booking Panel */}
          <form
            onSubmit={handleHeroSearch}
            className="mt-10 bg-white text-[#202733] rounded-xl p-4 sm:p-6 shadow-2xl shadow-black/25 border border-[#202733]/10"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
              {/* Pickup location */}
              <div className="lg:col-span-3">
                <label
                  htmlFor="hero-location"
                  className="block text-xs font-semibold text-[#101C2C] mb-1.5"
                >
                  Lieu de prise en charge
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#8993A2] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="hero-location"
                    value={searchCriteria.pickupLocationId}
                    onChange={(e) =>
                      setSearchCriteria((prev) => ({ ...prev, pickupLocationId: e.target.value }))
                    }
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg text-[#202733] focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                  >
                    {activeLocations.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.city} — {loc.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Start date & time */}
              <div className="lg:col-span-3">
                <label
                  htmlFor="hero-start"
                  className="block text-xs font-semibold text-[#101C2C] mb-1.5"
                >
                  Date et heure de départ
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#8993A2] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="hero-start"
                    type="datetime-local"
                    value={searchCriteria.startDateTime}
                    onChange={(e) =>
                      setSearchCriteria((prev) => ({ ...prev, startDateTime: e.target.value }))
                    }
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg text-[#202733] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                  />
                </div>
              </div>

              {/* Return date & time */}
              <div className="lg:col-span-3">
                <label
                  htmlFor="hero-end"
                  className="block text-xs font-semibold text-[#101C2C] mb-1.5"
                >
                  Date et heure de retour
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-[#8993A2] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="hero-end"
                    type="datetime-local"
                    value={searchCriteria.endDateTime}
                    onChange={(e) =>
                      setSearchCriteria((prev) => ({ ...prev, endDateTime: e.target.value }))
                    }
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg text-[#202733] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                  />
                </div>
              </div>

              {/* Category */}
              <div className="lg:col-span-2">
                <label
                  htmlFor="hero-category"
                  className="block text-xs font-semibold text-[#101C2C] mb-1.5"
                >
                  Catégorie
                </label>
                <div className="relative">
                  <Car className="w-4 h-4 text-[#8993A2] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="hero-category"
                    value={searchCriteria.category}
                    onChange={(e) =>
                      setSearchCriteria((prev) => ({
                        ...prev,
                        category: e.target.value as SearchCategoryOption,
                      }))
                    }
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg text-[#202733] focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                  >
                    <option value="Toutes">Toutes</option>
                    <option value="Berline">Berline</option>
                    <option value="SUV">SUV</option>
                    <option value="4x4">4x4</option>
                    <option value="Luxe">Luxe</option>
                  </select>
                </div>
              </div>

              {/* Submit */}
              <div className="lg:col-span-1 flex">
                <button
                  type="submit"
                  aria-label="Rechercher un véhicule"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#FF7043] hover:bg-[#e85d32] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF7043]"
                >
                  <Search className="w-4 h-4 shrink-0" />
                  <span className="lg:hidden">Rechercher</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* 2. FEATURED CATALOG PREVIEW */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-[#FF7043] tracking-wide">
              Flotte de démonstration
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-[#101C2C] tracking-tight">
              Nos véhicules disponibles au Bénin
            </h2>
            <p className="mt-2 text-sm text-[#8993A2] max-w-2xl">
              Toutes les disponibilités et tarifications affichées sont des données de démonstration
              en FCFA pour illustrer l’expérience de réservation.
            </p>
          </div>

          {/* Interactive category filter control */}
          <div
            role="group"
            aria-label="Filtrer par catégorie"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#202733]/10 rounded-lg self-start md:self-auto"
          >
            {(['Toutes', 'Berline', 'SUV', '4x4', 'Luxe'] as const).map((cat) => {
              const active = selectedQuickCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedQuickCategory(cat)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#101C2C] text-white'
                      : 'text-[#202733]/75 hover:text-[#101C2C] hover:bg-[#F5F6F8]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => navigate('/vehicules')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white border border-[#202733]/15 text-[#101C2C] hover:border-[#101C2C] text-sm font-semibold transition-colors"
          >
            <span>Explorer tout le catalogue ({vehicles.length} véhicules)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="bg-white border-y border-[#202733]/10 py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#FF7043] tracking-wide">
              Parcours simplifié
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-[#101C2C] tracking-tight">
              Comment ça marche
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#8993A2]">
              Trois étapes claires pour préparer votre véhicule à Cotonou, Porto-Novo, Ouidah ou
              Parakou.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="pt-6 border-t border-[#202733]/15">
              <p className="font-display text-sm font-extrabold text-[#FF7043] tabular-nums">
                01. Choix du modèle
              </p>
              <h3 className="mt-2 font-display text-lg font-bold text-[#101C2C]">
                Choisissez votre véhicule
              </h3>
              <p className="mt-2 text-sm text-[#202733]/75 leading-relaxed">
                Comparez nos berlines hybrides, SUV familiaux, 4x4 tout-terrain et berlines de
                direction selon vos critères techniques et votre budget en FCFA.
              </p>
            </div>

            <div className="pt-6 border-t border-[#202733]/15">
              <p className="font-display text-sm font-extrabold text-[#FF7043] tabular-nums">
                02. Dates &amp; agence
              </p>
              <h3 className="mt-2 font-display text-lg font-bold text-[#101C2C]">
                Sélectionnez vos dates de location
              </h3>
              <p className="mt-2 text-sm text-[#202733]/75 leading-relaxed">
                Indiquez votre agence de prise en charge, vos horaires de départ et de retour ainsi
                que l’option chauffeur si nécessaire. Le montant total s’ajuste instantanément.
              </p>
            </div>

            <div className="pt-6 border-t border-[#202733]/15">
              <p className="font-display text-sm font-extrabold text-[#FF7043] tabular-nums">
                03. Validation
              </p>
              <h3 className="mt-2 font-display text-lg font-bold text-[#101C2C]">
                Confirmez votre réservation
              </h3>
              <p className="mt-2 text-sm text-[#202733]/75 leading-relaxed">
                Renseignez vos coordonnées de conducteur et recevez immédiatement votre référence de
                réservation de démonstration, consultable dans votre espace client.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY AUTOLOC + PROMOTIONAL CAMPAIGN */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Why AUTOLOC */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#FF7043] tracking-wide">
                Exigence automobile
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-[#101C2C] tracking-tight">
                Pourquoi choisir AUTOLOC
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#8993A2] max-w-xl">
                Une approche structurée pour les particuliers, voyageurs internationaux et
                entreprises exigeant ponctualité et transparence.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-xl border border-[#202733]/10">
                <CheckCircle2 className="w-5 h-5 text-[#FF7043] mb-3" />
                <h3 className="font-display text-base font-bold text-[#101C2C]">
                  Véhicules soigneusement sélectionnés
                </h3>
                <p className="mt-1.5 text-sm text-[#202733]/75 leading-relaxed">
                  Modèles récents contrôlés avant chaque remise de clés : climatisation, freinage,
                  pneumatiques et propreté intérieure.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-[#202733]/10">
                <Tag className="w-5 h-5 text-[#FF7043] mb-3" />
                <h3 className="font-display text-base font-bold text-[#101C2C]">
                  Tarification transparente
                </h3>
                <p className="mt-1.5 text-sm text-[#202733]/75 leading-relaxed">
                  Prix journaliers affichés clairement en FCFA, calcul automatique de durée et
                  conditions de caution détaillées sans frais cachés.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-[#202733]/10">
                <Calendar className="w-5 h-5 text-[#FF7043] mb-3" />
                <h3 className="font-display text-base font-bold text-[#101C2C]">
                  Réservation simple
                </h3>
                <p className="mt-1.5 text-sm text-[#202733]/75 leading-relaxed">
                  Parcours fluide sur ordinateur comme sur mobile avec prise en charge à l’aéroport
                  de Cotonou ou en agence urbaine.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-[#202733]/10">
                <Headphones className="w-5 h-5 text-[#FF7043] mb-3" />
                <h3 className="font-display text-base font-bold text-[#101C2C]">
                  Assistance client dédiée
                </h3>
                <p className="mt-1.5 text-sm text-[#202733]/75 leading-relaxed">
                  Accompagnement francophone 7j/7 sur l’ensemble des grands axes béninois et suivi
                  depuis votre espace personnel.
                </p>
              </div>
            </div>
          </div>

          {/* Promotional Campaign Banner */}
          <div className="lg:col-span-5 bg-[#101C2C] text-white rounded-2xl p-7 sm:p-9 flex flex-col justify-between overflow-hidden relative">
            <div className="relative z-10">
              <p className="text-xs font-semibold text-[#FF7043] tracking-wide">
                Campagne tarifaire (démo)
              </p>
              <h2
                className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Évasions du week-end &amp; missions longue durée
              </h2>
              <p className="mt-4 text-sm text-white/80 leading-relaxed">
                Planifiez vos déplacements entre Cotonou, Ouidah et l’intérieur du pays avec des
                remises automatiques appliquées directement dans le calculateur de réservation.
              </p>

              <div className="mt-8 space-y-4 border-t border-white/15 pt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-display font-bold text-white">Forfait Week-end</p>
                    <p className="text-xs text-white/65">Départ vendredi ou samedi (2 à 3 jours)</p>
                  </div>
                  <span className="font-display text-xl font-extrabold text-[#FF7043] tabular-nums">
                    -{pricing.weekendDiscountPercent}%
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-4 pt-4 border-t border-white/10">
                  <div>
                    <p className="font-display font-bold text-white">Séjour Longue Durée</p>
                    <p className="text-xs text-white/65">
                      À partir de {pricing.longTermMinDays} jours consécutifs
                    </p>
                  </div>
                  <span className="font-display text-xl font-extrabold text-[#FF7043] tabular-nums">
                    -{pricing.longTermDiscountPercent}%
                  </span>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-8">
              <button
                type="button"
                onClick={() => navigate('/vehicules')}
                className="w-full py-3.5 px-5 rounded-lg bg-[#FF7043] hover:bg-[#e85d32] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Simuler un tarif avec remise</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DEMONSTRATION TESTIMONIALS */}
      <section className="bg-white border-t border-[#202733]/10 py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#FF7043] tracking-wide">
                Retours d’expérience fictifs
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-[#101C2C] tracking-tight">
                Témoignages de démonstration
              </h2>
            </div>
            <p className="text-xs text-[#8993A2] max-w-sm">
              Ces avis sont fournis uniquement à titre d’illustration de la plateforme et ne
              représentent pas de véritables clients vérifiés.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {DEMO_TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="bg-[#F5F6F8] rounded-xl p-6 border border-[#202733]/8 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[11px] font-semibold text-[#FF7043] tracking-wide">
                    Témoignage de démonstration · {item.city}
                  </p>
                  <p className="mt-3 text-sm text-[#202733] leading-relaxed">« {item.quote} »</p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#202733]/10">
                  <p className="font-display text-sm font-bold text-[#101C2C]">{item.name}</p>
                  <p className="text-xs text-[#8993A2]">
                    {item.role} · {item.organization}
                  </p>
                  <p className="text-xs text-[#202733]/70 mt-1">Véhicule : {item.vehicleUsed}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

type SearchCategoryOption = 'Toutes' | VehicleCategory;
