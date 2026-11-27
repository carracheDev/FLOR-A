import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CalendarCheck2,
  CheckCircle2,
  Fuel,
  Heart,
  Info,
  MapPin,
  Settings2,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { AvailabilityIndicator } from '../components/ui/StatusBadge';
import { VehicleImage } from '../components/ui/VehicleImage';
import { useAutoloc } from '../context/AutolocContext';
import { Booking } from '../types';
import {
  calculateRentalDays,
  formatDateTimeFr,
  formatFCFA,
  isWeekendRental,
} from '../utils/format';

interface VehicleDetailPageProps {
  slug: string;
}

export const VehicleDetailPage: React.FC<VehicleDetailPageProps> = ({ slug }) => {
  const {
    vehicles,
    locations,
    pricing,
    searchCriteria,
    session,
    customers,
    isFavorite,
    toggleFavorite,
    createBooking,
    navigate,
    showToast,
  } = useAutoloc();

  const vehicle = vehicles.find((v) => v.slug === slug) ?? vehicles[0];
  const activeLocations = useMemo(() => locations.filter((l) => l.active), [locations]);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [pickupLocationId, setPickupLocationId] = useState(
    searchCriteria.pickupLocationId || activeLocations[0]?.id || 'loc-cot-aeroport'
  );
  const [returnLocationId, setReturnLocationId] = useState(
    searchCriteria.pickupLocationId || activeLocations[0]?.id || 'loc-cot-aeroport'
  );
  const [startDateTime, setStartDateTime] = useState(searchCriteria.startDateTime);
  const [endDateTime, setEndDateTime] = useState(searchCriteria.endDateTime);
  const [chauffeurIncluded, setChauffeurIncluded] = useState(false);

  const defaultCustomer = customers[0];
  const [customerName, setCustomerName] = useState(
    session.isAuthenticated ? session.name : defaultCustomer?.fullName || ''
  );
  const [customerEmail, setCustomerEmail] = useState(
    session.isAuthenticated ? session.email : defaultCustomer?.email || ''
  );
  const [customerPhone, setCustomerPhone] = useState(defaultCustomer?.phone || '+229 01 97 00 00 00');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  if (!vehicle) {
    return (
      <div className="max-w-[1280px] mx-auto px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-[#101C2C]">Véhicule introuvable</h1>
        <button
          type="button"
          onClick={() => navigate('/vehicules')}
          className="mt-4 px-5 py-2.5 rounded-lg bg-[#101C2C] text-white text-sm font-semibold"
        >
          Retour au catalogue
        </button>
      </div>
    );
  }

  const fav = isFavorite(vehicle.id);
  const days = calculateRentalDays(startDateTime, endDateTime);
  const baseSubtotal = days * vehicle.dailyPrice;

  // Automatic weekend or long-term discount calculation
  const isLongTerm = days >= pricing.longTermMinDays;
  const isWeekend = !isLongTerm && isWeekendRental(startDateTime, days);
  const discountPercent = isLongTerm
    ? pricing.longTermDiscountPercent
    : isWeekend
      ? pricing.weekendDiscountPercent
      : 0;
  const discountAmount = Math.round((baseSubtotal * discountPercent) / 100);
  const chauffeurFee = chauffeurIncluded ? days * pricing.chauffeurDailyRate : 0;
  const totalPrice = Math.max(0, baseSubtotal - discountAmount + chauffeurFee);

  const pickupLoc = locations.find((l) => l.id === pickupLocationId);
  const returnLoc = locations.find((l) => l.id === returnLocationId);

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (days <= 0) {
      setFormError('Veuillez sélectionner une date et heure de retour postérieure au départ.');
      return;
    }
    if (!customerName.trim() || customerName.trim().length < 2) {
      setFormError('Veuillez renseigner votre nom complet.');
      return;
    }
    if (!customerEmail.trim() || !customerEmail.includes('@')) {
      setFormError('Veuillez saisir une adresse e-mail valide.');
      return;
    }
    if (!customerPhone.trim() || customerPhone.trim().length < 8) {
      setFormError('Veuillez saisir un numéro de téléphone valide.');
      return;
    }

    const booking = createBooking({
      vehicleId: vehicle.id,
      customerId: session.userId || 'cust-demo-1',
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.trim(),
      pickupLocationId,
      returnLocationId,
      startDateTime,
      endDateTime,
      days,
      dailyRate: vehicle.dailyPrice,
      chauffeurIncluded,
      chauffeurFee,
      discountPercent,
      discountAmount,
      totalPrice,
      notes: notes.trim(),
    });

    setConfirmedBooking(booking);
    showToast(`Demande ${booking.reference} confirmée en mode démonstration`, 'success');
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <button
          type="button"
          onClick={() => navigate('/vehicules')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#202733]/80 hover:text-[#101C2C] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour au catalogue des véhicules</span>
        </button>

        <button
          type="button"
          onClick={() => toggleFavorite(vehicle.id)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-semibold transition-colors ${
            fav
              ? 'bg-[#101C2C] text-white border-[#101C2C]'
              : 'bg-white text-[#202733] border-[#202733]/15 hover:border-[#101C2C]'
          }`}
        >
          <Heart className="w-4 h-4 text-[#FF7043]" fill={fav ? 'currentColor' : 'none'} />
          <span>{fav ? 'Enregistré dans vos favoris' : 'Ajouter aux favoris'}</span>
        </button>
      </div>

      {/* Confirmation Screen */}
      {confirmedBooking ? (
        <div className="bg-white rounded-2xl border border-[#202733]/10 p-8 sm:p-10 max-w-3xl mx-auto">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
              <CalendarCheck2 className="w-6 h-6 text-emerald-700" />
            </div>
            <div>
              <p className="text-xs font-semibold text-emerald-700 tracking-wide">
                Demande enregistrée (mode démonstration)
              </p>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#101C2C]">
                Réservation {confirmedBooking.reference}
              </h1>
              <p className="mt-2 text-sm text-[#202733]/75 leading-relaxed">
                Votre demande de location pour le véhicule <strong>{vehicle.name}</strong> a été
                transmise à notre interface agence. Aucun paiement en ligne n’a été prélevé.
              </p>
            </div>
          </div>

          <div className="mt-8 bg-[#F5F6F8] rounded-xl p-6 border border-[#202733]/10 grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
            <div>
              <p className="text-xs text-[#8993A2]">Véhicule</p>
              <p className="font-semibold text-[#101C2C] mt-0.5">
                {vehicle.brand} {vehicle.model} ({vehicle.category})
              </p>
            </div>
            <div>
              <p className="text-xs text-[#8993A2]">Conducteur</p>
              <p className="font-semibold text-[#101C2C] mt-0.5">{confirmedBooking.customerName}</p>
            </div>
            <div>
              <p className="text-xs text-[#8993A2]">Prise en charge</p>
              <p className="font-semibold text-[#101C2C] mt-0.5">
                {pickupLoc?.city} — {formatDateTimeFr(confirmedBooking.startDateTime)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#8993A2]">Restitution</p>
              <p className="font-semibold text-[#101C2C] mt-0.5">
                {returnLoc?.city} — {formatDateTimeFr(confirmedBooking.endDateTime)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#8993A2]">Durée &amp; Option</p>
              <p className="font-semibold text-[#101C2C] mt-0.5 tabular-nums">
                {confirmedBooking.days} jour(s) ·{' '}
                {confirmedBooking.chauffeurIncluded ? 'Avec chauffeur' : 'Sans chauffeur'}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#8993A2]">Montant estimatif (démo)</p>
              <p className="font-display text-lg font-extrabold text-[#FF7043] tabular-nums mt-0.5">
                {formatFCFA(confirmedBooking.totalPrice)}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/client')}
              className="px-5 py-3 rounded-lg bg-[#101C2C] hover:bg-[#1a2b42] text-white text-sm font-semibold transition-colors"
            >
              Voir dans mon espace client
            </button>
            <button
              type="button"
              onClick={() => setConfirmedBooking(null)}
              className="px-5 py-3 rounded-lg bg-white border border-[#202733]/15 text-[#101C2C] text-sm font-semibold hover:bg-[#F5F6F8] transition-colors"
            >
              Effectuer une autre simulation
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Gallery, Specs, Conditions */}
          <div className="lg:col-span-7 space-y-8">
            {/* Gallery */}
            <div className="bg-white rounded-2xl border border-[#202733]/10 overflow-hidden p-3 sm:p-4">
              <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#F5F6F8]">
                <VehicleImage
                  src={vehicle.images[activeImageIdx] || vehicle.images[0]}
                  alt={`${vehicle.name} vue ${activeImageIdx + 1}`}
                  fallbackLabel={vehicle.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-3 grid grid-cols-3 gap-3">
                {vehicle.images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`Afficher la photo ${idx + 1} de ${vehicle.name}`}
                    className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all ${
                      activeImageIdx === idx
                        ? 'border-[#FF7043]'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <VehicleImage
                      src={img}
                      alt={`${vehicle.name} miniature ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Title & Description */}
            <div className="bg-white rounded-2xl border border-[#202733]/10 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold text-[#8993A2]">
                  {vehicle.category} · Millésime {vehicle.year} · Immatriculation {vehicle.plateDemo}
                </p>
                <AvailabilityIndicator status={vehicle.availabilityStatus} />
              </div>

              <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#101C2C] tracking-tight">
                {vehicle.brand} {vehicle.model}
              </h1>

              <p className="mt-4 text-sm sm:text-base text-[#202733]/85 leading-relaxed">
                {vehicle.description}
              </p>

              {/* Highlight Spec Strip */}
              <div className="mt-6 pt-6 border-t border-[#202733]/10 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-[#8993A2]">Transmission</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C2C]">
                    <Settings2 className="w-4 h-4 text-[#FF7043]" />
                    <span>{vehicle.transmission}</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#8993A2]">Carburant</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C2C]">
                    <Fuel className="w-4 h-4 text-[#FF7043]" />
                    <span>{vehicle.fuel}</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#8993A2]">Capacité</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#101C2C] tabular-nums">
                    <Users className="w-4 h-4 text-[#FF7043]" />
                    <span>{vehicle.seats} places</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#8993A2]">Caution (démo)</p>
                  <p className="mt-1 text-sm font-semibold text-[#101C2C] tabular-nums">
                    {formatFCFA(vehicle.specs.depositAmount)}
                  </p>
                </div>
              </div>
            </div>

            {/* Technical Specifications */}
            <div className="bg-white rounded-2xl border border-[#202733]/10 p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#101C2C]">
                Caractéristiques techniques
              </h2>
              <dl className="mt-5 divide-y divide-[#202733]/10 text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#8993A2]">Motorisation</dt>
                  <dd className="font-medium text-[#101C2C] text-right">{vehicle.specs.engine}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#8993A2]">Puissance</dt>
                  <dd className="font-medium text-[#101C2C] tabular-nums">{vehicle.specs.power}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#8993A2]">Consommation mixte</dt>
                  <dd className="font-medium text-[#101C2C] tabular-nums">
                    {vehicle.specs.consumption}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#8993A2]">Volume de coffre</dt>
                  <dd className="font-medium text-[#101C2C] tabular-nums">{vehicle.specs.trunk}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#8993A2]">Climatisation</dt>
                  <dd className="font-medium text-[#101C2C] text-right">
                    {vehicle.specs.airConditioning}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#8993A2]">Politique kilométrique</dt>
                  <dd className="font-medium text-[#101C2C] text-right">
                    {vehicle.specs.mileagePolicy}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Included Services & Conditions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-[#202733]/10 p-6">
                <h2 className="font-display text-lg font-bold text-[#101C2C]">Services inclus</h2>
                <ul className="mt-4 space-y-3">
                  {vehicle.includedServices.map((srv) => (
                    <li key={srv} className="flex items-start gap-2.5 text-sm text-[#202733]/85">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{srv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl border border-[#202733]/10 p-6">
                <h2 className="font-display text-lg font-bold text-[#101C2C]">
                  Conditions de location
                </h2>
                <ul className="mt-4 space-y-3">
                  {vehicle.rentalConditions.map((cond) => (
                    <li key={cond} className="flex items-start gap-2.5 text-sm text-[#202733]/85">
                      <ShieldCheck className="w-4 h-4 text-[#FF7043] shrink-0 mt-0.5" />
                      <span>{cond}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Booking Module */}
          <aside className="lg:col-span-5 bg-white rounded-2xl border border-[#202733]/10 p-6 sm:p-8 lg:sticky lg:top-24">
            <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[#202733]/10">
              <div>
                <p className="text-xs text-[#8993A2]">Tarif journalier (démo)</p>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#101C2C] tabular-nums">
                  {formatFCFA(vehicle.dailyPrice)}
                </p>
              </div>
              <span className="text-xs font-medium text-[#8993A2]">/ jour</span>
            </div>

            <form onSubmit={handleConfirmBooking} className="mt-6 space-y-4">
              {/* Pickup & Return locations */}
              <div>
                <label
                  htmlFor="bk-pickup"
                  className="block text-xs font-semibold text-[#101C2C] mb-1.5"
                >
                  Lieu de prise en charge
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#8993A2] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="bk-pickup"
                    value={pickupLocationId}
                    onChange={(e) => setPickupLocationId(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                  >
                    {activeLocations.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.city} — {loc.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="bk-return"
                  className="block text-xs font-semibold text-[#101C2C] mb-1.5"
                >
                  Lieu de restitution
                </label>
                <select
                  id="bk-return"
                  value={returnLocationId}
                  onChange={(e) => setReturnLocationId(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                >
                  {activeLocations.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.city} — {loc.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="bk-start"
                    className="block text-xs font-semibold text-[#101C2C] mb-1.5"
                  >
                    Départ
                  </label>
                  <input
                    id="bk-start"
                    type="datetime-local"
                    value={startDateTime}
                    onChange={(e) => setStartDateTime(e.target.value)}
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bk-end"
                    className="block text-xs font-semibold text-[#101C2C] mb-1.5"
                  >
                    Retour
                  </label>
                  <input
                    id="bk-end"
                    type="datetime-local"
                    value={endDateTime}
                    onChange={(e) => setEndDateTime(e.target.value)}
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                  />
                </div>
              </div>

              {/* Chauffeur option */}
              <label className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F5F6F8] border border-[#202733]/10 cursor-pointer">
                <input
                  type="checkbox"
                  checked={chauffeurIncluded}
                  onChange={(e) => setChauffeurIncluded(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#FF7043]"
                />
                <div className="text-xs sm:text-sm flex-1">
                  <p className="font-semibold text-[#101C2C]">
                    Ajouter un chauffeur professionnel
                  </p>
                  <p className="text-xs text-[#8993A2] tabular-nums">
                    + {formatFCFA(pricing.chauffeurDailyRate)} / jour
                  </p>
                </div>
              </label>

              {/* Customer info */}
              <div className="pt-3 border-t border-[#202733]/10 space-y-3">
                <p className="text-xs font-bold text-[#101C2C]">Informations du conducteur</p>

                <div>
                  <label htmlFor="bk-name" className="block text-xs text-[#202733]/75 mb-1">
                    Nom complet
                  </label>
                  <input
                    id="bk-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ex. Kossi Mensah"
                    className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="bk-email" className="block text-xs text-[#202733]/75 mb-1">
                      E-mail
                    </label>
                    <input
                      id="bk-email"
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="nom@exemple.bj"
                      className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                    />
                  </div>
                  <div>
                    <label htmlFor="bk-phone" className="block text-xs text-[#202733]/75 mb-1">
                      Téléphone
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+229 01 97 ..."
                      className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="bk-notes" className="block text-xs text-[#202733]/75 mb-1">
                    Précisions (vol, livraison hôtel, siège enfant...)
                  </label>
                  <textarea
                    id="bk-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Optionnel"
                    className="w-full px-3 py-2 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                  />
                </div>
              </div>

              {/* Price Summary */}
              <div className="bg-[#101C2C] text-white rounded-xl p-5 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/75">Durée calculée</span>
                  <span className="font-semibold tabular-nums">
                    {days > 0 ? `${days} jour${days > 1 ? 's' : ''}` : 'Dates invalides'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/75">
                    Location ({days} j × {formatFCFA(vehicle.dailyPrice)})
                  </span>
                  <span className="tabular-nums">{formatFCFA(baseSubtotal)}</span>
                </div>
                {chauffeurFee > 0 && (
                  <div className="flex justify-between">
                    <span className="text-white/75">Chauffeur professionnel</span>
                    <span className="tabular-nums">{formatFCFA(chauffeurFee)}</span>
                  </div>
                )}
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#FF7043]">
                    <span>
                      {isLongTerm
                        ? `Remise longue durée (-${discountPercent}%)`
                        : `Remise week-end (-${discountPercent}%)`}
                    </span>
                    <span className="tabular-nums">-{formatFCFA(discountAmount)}</span>
                  </div>
                )}
                <div className="pt-3 border-t border-white/15 flex items-baseline justify-between">
                  <span className="font-semibold">Total estimatif (démo)</span>
                  <span className="font-display text-xl font-extrabold text-[#FF7043] tabular-nums">
                    {formatFCFA(totalPrice)}
                  </span>
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2"
                >
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-lg bg-[#FF7043] hover:bg-[#e85d32] text-white font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF7043]"
              >
                Confirmer la demande de réservation
              </button>

              <p className="flex items-start gap-2 text-[11px] text-[#8993A2] leading-relaxed">
                <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>
                  Simulation de réservation sans paiement réel. Le véhicule reste soumis à
                  validation par l’agence dans la console d’administration de démonstration.
                </span>
              </p>
            </form>
          </aside>
        </div>
      )}
    </div>
  );
};
