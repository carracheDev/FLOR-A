import React from 'react';
import { ArrowRight, Calendar, CheckCircle2, FileCheck2, MapPin, ShieldCheck } from 'lucide-react';
import { useAutoloc } from '../context/AutolocContext';
import { formatFCFA } from '../utils/format';

export const HowItWorksPage: React.FC = () => {
  const { locations, pricing, navigate } = useAutoloc();

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-[#FF7043] tracking-wide">Guide locataire</p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#101C2C] tracking-tight">
          Comment fonctionne la location avec AUTOLOC
        </h1>
        <p className="mt-4 text-base text-[#202733]/80 leading-relaxed">
          De la sélection du modèle jusqu’à la remise des clés à Cotonou, Porto-Novo ou Parakou,
          chaque étape est pensée pour être lisible, prévisible et transparente en FCFA.
        </p>
      </div>

      {/* 3 Steps */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white rounded-2xl border border-[#202733]/10 p-7">
          <p className="font-display text-sm font-extrabold text-[#FF7043]">01. Sélection</p>
          <h2 className="mt-2 font-display text-xl font-bold text-[#101C2C]">
            Choisissez votre véhicule
          </h2>
          <p className="mt-3 text-sm text-[#202733]/75 leading-relaxed">
            Filtrez notre catalogue par catégorie (Berline, SUV, 4x4, Luxe), transmission,
            carburant, nombre de places et budget journalier en FCFA.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#202733]/10 p-7">
          <p className="font-display text-sm font-extrabold text-[#FF7043]">02. Planification</p>
          <h2 className="mt-2 font-display text-xl font-bold text-[#101C2C]">
            Sélectionnez vos dates et votre agence
          </h2>
          <p className="mt-3 text-sm text-[#202733]/75 leading-relaxed">
            Définissez vos dates de départ et de retour. Les remises automatiques (-
            {pricing.weekendDiscountPercent}% week-end, -{pricing.longTermDiscountPercent}% dès{' '}
            {pricing.longTermMinDays} jours) s’appliquent en temps réel.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#202733]/10 p-7">
          <p className="font-display text-sm font-extrabold text-[#FF7043]">03. Prise en charge</p>
          <h2 className="mt-2 font-display text-xl font-bold text-[#101C2C]">
            Confirmez votre réservation
          </h2>
          <p className="mt-3 text-sm text-[#202733]/75 leading-relaxed">
            Validez vos coordonnées pour obtenir votre référence de dossier. L’équipe de l’agence
            confirme la mise à disposition et prépare le véhicule avec état des lieux.
          </p>
        </div>
      </div>

      {/* Documents & Tarification */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-[#202733]/10 p-7">
          <div className="flex items-center gap-3 mb-4">
            <FileCheck2 className="w-5 h-5 text-[#FF7043]" />
            <h2 className="font-display text-xl font-bold text-[#101C2C]">
              Pièces requises au comptoir
            </h2>
          </div>
          <ul className="space-y-3 text-sm text-[#202733]/85">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>Permis de conduire national ou international valide depuis au moins 2 ans.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>Carte nationale d’identité, CIP ou passeport en cours de validité.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>
                Justificatif de réservation AUTOLOC et caution de démonstration adaptée à la
                catégorie du véhicule.
              </span>
            </li>
          </ul>
        </div>

        <div className="bg-[#101C2C] text-white rounded-2xl p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck className="w-5 h-5 text-[#FF7043]" />
              <h2 className="font-display text-xl font-bold">Option Chauffeur &amp; Assistance</h2>
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              Pour vos missions officielles ou vos déplacements sur les grands axes, vous pouvez
              ajouter un chauffeur expérimenté au tarif journalier de démonstration de{' '}
              <strong className="text-white tabular-nums">
                {formatFCFA(pricing.chauffeurDailyRate)} / jour
              </strong>
              .
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/vehicules')}
            className="mt-6 self-start inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#FF7043] hover:bg-[#e85d32] text-white text-sm font-semibold transition-colors"
          >
            <Calendar className="w-4 h-4" />
            <span>Choisir un véhicule</span>
          </button>
        </div>
      </div>

      {/* Agencies Network */}
      <div>
        <h2 className="font-display text-2xl font-extrabold text-[#101C2C]">
          Nos points de prise en charge
        </h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {locations
            .filter((l) => l.active)
            .map((loc) => (
              <div
                key={loc.id}
                className="bg-white rounded-xl border border-[#202733]/10 p-5 space-y-2"
              >
                <p className="text-xs font-semibold text-[#FF7043]">{loc.city}</p>
                <h3 className="font-display text-base font-bold text-[#101C2C]">{loc.name}</h3>
                <p className="text-xs text-[#202733]/75 flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#8993A2] shrink-0 mt-0.5" />
                  <span>{loc.address}</span>
                </p>
                <p className="text-xs text-[#8993A2] tabular-nums">
                  {loc.hours} · {loc.phone}
                </p>
              </div>
            ))}
        </div>
        <div className="mt-8">
          <button
            type="button"
            onClick={() => navigate('/vehicules')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF7043] hover:text-[#e85d32]"
          >
            <span>Réserver depuis l’une de ces agences</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
