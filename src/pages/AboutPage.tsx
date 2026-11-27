import React from 'react';
import { ArrowRight, Droplets, Flower2, HeartHandshake, Sparkles } from 'lucide-react';
import { FloralImage } from '../components/ui/FloralImage';
import { useStore } from '../context/StoreContext';
import { ATELIER_IMAGE, HERO_IMAGE } from '../data/mockData';

export const AboutPage: React.FC = () => {
  const { navigate } = useStore();

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
      {/* Intro Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C83E68]">
            La Maison FLORÉA
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#542A3A] leading-tight [text-wrap:balance]">
            L’art floral au cœur de Cotonou et de l’Afrique de l’Ouest
          </h1>
          <p className="text-base text-[#34483D]/85 leading-relaxed">
            Née de la volonté d’offrir une fleuristerie contemporaine, généreuse et profondément émotionnelle au Bénin, FLORÉA réunit le raffinement botanique et la chaleur de l’hospitalité ouest-africaine.
          </p>
          <p className="text-base text-[#34483D]/85 leading-relaxed">
            Chaque bouquet est pensé comme une lettre vivante : des tiges rigoureusement hydratées, une palette chromatique harmonieuse entre rose framboise, sauge et crème, et des finitions artisanales en papier lin ou coton.
          </p>
          <div className="pt-2 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => navigate('/bouquets')}
              className="h-12 px-7 bg-[#C83E68] hover:bg-[#b03259] text-white text-sm font-semibold rounded-md inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>Découvrir nos créations</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/personnalisation')}
              className="h-12 px-7 border border-[#34483D]/30 hover:border-[#542A3A] text-[#34483D] text-sm font-semibold rounded-md cursor-pointer"
            >
              Composer un bouquet
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-md overflow-hidden border border-[#34483D]/10">
            <FloralImage
              src={ATELIER_IMAGE}
              alt="L'atelier FLORÉA à Haie Vive, Cotonou"
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="bg-white border border-[#34483D]/10 rounded-md p-8 sm:p-12">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A8B99A] mb-2">
            Notre exigence
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#542A3A]">
            Trois promesses à chaque livraison
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <Flower2 className="w-6 h-6 text-[#C83E68]" strokeWidth={1.6} />
            <h3 className="font-serif text-xl font-semibold text-[#542A3A]">
              01. Sélection des tiges
            </h3>
            <p className="text-sm text-[#34483D]/80 leading-relaxed">
              Roses d’Équateur et du Kenya, pivoines de saison et feuillages locaux sélectionnés au stade optimal d’ouverture pour garantir 6 à 10 jours d’éclat.
            </p>
          </div>

          <div className="space-y-3">
            <Droplets className="w-6 h-6 text-[#34483D]" strokeWidth={1.6} />
            <h3 className="font-serif text-xl font-semibold text-[#542A3A]">
              02. Chaîne de fraîcheur
            </h3>
            <p className="text-sm text-[#34483D]/80 leading-relaxed">
              Adaptée au climat tropical du Bénin, chaque composition voyage en réserve d’eau fraîche et véhicule climatisé jusqu’à la porte du destinataire.
            </p>
          </div>

          <div className="space-y-3">
            <HeartHandshake className="w-6 h-6 text-[#542A3A]" strokeWidth={1.6} />
            <h3 className="font-serif text-xl font-semibold text-[#542A3A]">
              03. Sens du détail
            </h3>
            <p className="text-sm text-[#34483D]/80 leading-relaxed">
              Rubans en satin ou velours, carte message calligraphiée sur papier coton et suivi attentionné par notre équipe de Cotonou.
            </p>
          </div>
        </div>
      </section>

      {/* Studio Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#34483D] text-[#FFF8F1] rounded-md overflow-hidden">
        <div className="lg:col-span-6 p-8 sm:p-12 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#A8B99A]">
            <Sparkles className="w-4 h-4" />
            <span>Atelier Haie Vive · Cotonou</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
            Événements privés, hôtellerie &amp; mariages
          </h2>
          <p className="text-sm sm:text-base text-[#FFF8F1]/80 leading-relaxed">
            De l’installation florale de réception à Cotonou aux coffrets cadeaux d’entreprise en Afrique de l’Ouest, nos fleuristes accompagnent vos projets sur mesure.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => navigate('/personnalisation')}
              className="h-11 px-6 bg-[#C83E68] hover:bg-[#b03259] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
            >
              Créer une composition sur mesure
            </button>
          </div>
        </div>
        <div className="lg:col-span-6 h-full">
          <FloralImage
            src={HERO_IMAGE}
            alt="Composition florale événementielle FLORÉA"
            aspectClass="aspect-[16/10] lg:h-full"
          />
        </div>
      </section>
    </div>
  );
};
