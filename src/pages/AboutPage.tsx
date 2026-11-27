import React from 'react';
import { ArrowRight, Award, Building2, Globe2, ShieldCheck } from 'lucide-react';
import { VehicleImage } from '../components/ui/VehicleImage';
import { useAutoloc } from '../context/AutolocContext';
import { HERO_IMAGE } from '../data/demoData';

export const AboutPage: React.FC = () => {
  const { navigate, vehicles, locations } = useAutoloc();

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold text-[#FF7043] tracking-wide">
            À propos d’AUTOLOC
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#101C2C] tracking-tight">
            Moderniser la mobilité automobile au Bénin et en Afrique de l’Ouest.
          </h1>
          <p className="text-base text-[#202733]/80 leading-relaxed">
            AUTOLOC — <em>Drive Your Freedom</em> — est une démonstration de plateforme numérique
            conçue pour les agences de location professionnelles, les voyageurs d’affaires, les
            visiteurs et les entreprises opérant entre Cotonou, Porto-Novo, Parakou et les grands
            axes ouest-africains.
          </p>
          <p className="text-sm text-[#8993A2] leading-relaxed">
            Cette application illustre un parcours complet : vitrine publique éditoriale, moteur de
            recherche et de tarification en FCFA, espace client dédié et console d’administration
            multi-agences.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('/vehicules')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#FF7043] hover:bg-[#e85d32] text-white text-sm font-semibold transition-colors"
            >
              <span>Découvrir la flotte</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/connexion')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white border border-[#202733]/15 text-[#101C2C] text-sm font-semibold hover:bg-[#F5F6F8] transition-colors"
            >
              <span>Tester les espaces Démo</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#202733]/10">
            <VehicleImage
              src={HERO_IMAGE}
              alt="AUTOLOC flotte de démonstration sur la côte ouest-africaine"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Key Figures */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl border border-[#202733]/10 p-6">
          <p className="font-display text-3xl font-extrabold text-[#101C2C] tabular-nums">
            {vehicles.length}
          </p>
          <p className="mt-1 text-xs font-medium text-[#8993A2]">
            Modèles de démonstration configurés
          </p>
        </div>
        <div className="bg-white rounded-xl border border-[#202733]/10 p-6">
          <p className="font-display text-3xl font-extrabold text-[#101C2C] tabular-nums">
            {locations.filter((l) => l.active).length}
          </p>
          <p className="mt-1 text-xs font-medium text-[#8993A2]">
            Points de retrait au Bénin
          </p>
        </div>
        <div className="bg-white rounded-xl border border-[#202733]/10 p-6">
          <p className="font-display text-3xl font-extrabold text-[#FF7043] tabular-nums">FCFA</p>
          <p className="mt-1 text-xs font-medium text-[#8993A2]">
            Tarification claire et locale
          </p>
        </div>
        <div className="bg-white rounded-xl border border-[#202733]/10 p-6">
          <p className="font-display text-3xl font-extrabold text-[#101C2C] tabular-nums">7j/7</p>
          <p className="mt-1 text-xs font-medium text-[#8993A2]">
            Accueil aéroport &amp; support démo
          </p>
        </div>
      </div>

      {/* Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-[#202733]/10 p-7">
          <Award className="w-6 h-6 text-[#FF7043] mb-3" />
          <h2 className="font-display text-lg font-bold text-[#101C2C]">Standards d’entretien</h2>
          <p className="mt-2 text-sm text-[#202733]/75 leading-relaxed">
            Chaque véhicule du catalogue répond à une fiche technique vérifiée : climatisation
            adaptée au climat tropical, suivi mécanique et niveau de sécurité optimal.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#202733]/10 p-7">
          <Building2 className="w-6 h-6 text-[#FF7043] mb-3" />
          <h2 className="font-display text-lg font-bold text-[#101C2C]">
            Solutions Entreprises &amp; ONG
          </h2>
          <p className="mt-2 text-sm text-[#202733]/75 leading-relaxed">
            Mise à disposition de 4x4 de mission, berlines de représentation et forfaits longue durée
            avec chauffeur pour les délégations et cabinets.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#202733]/10 p-7">
          <Globe2 className="w-6 h-6 text-[#FF7043] mb-3" />
          <h2 className="font-display text-lg font-bold text-[#101C2C]">
            Ancrage régional UEMOA
          </h2>
          <p className="mt-2 text-sm text-[#202733]/75 leading-relaxed">
            Pensé pour les réalités de l’Afrique de l’Ouest francophone, avec facturation en francs
            CFA et couverture des pôles économiques et touristiques.
          </p>
        </div>
      </div>

      <div className="bg-[#101C2C] text-white rounded-2xl p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <ShieldCheck className="w-7 h-7 text-[#FF7043] shrink-0 mt-0.5" />
          <div>
            <h2 className="font-display text-xl font-bold">
              Plateforme de démonstration interactive
            </h2>
            <p className="mt-1 text-sm text-white/75 max-w-2xl">
              Explorez librement le portail client et l’interface administrateur pour tester la
              gestion des réservations, du parc automobile et des tarifs.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate('/connexion')}
          className="px-5 py-3 rounded-lg bg-[#FF7043] hover:bg-[#e85d32] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
        >
          Accéder aux espaces Démo
        </button>
      </div>
    </div>
  );
};
