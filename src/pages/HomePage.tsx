import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { ProductCard } from '../components/product/ProductCard';
import { FloralImage } from '../components/ui/FloralImage';
import { useStore } from '../context/StoreContext';
import { ATELIER_IMAGE, DEMO_TESTIMONIALS, HERO_IMAGE } from '../data/mockData';
import { OccasionSlug } from '../types';

export const HomePage: React.FC = () => {
  const { products, categories, navigate } = useStore();
  const [activeOccasion, setActiveOccasion] = useState<'all' | OccasionSlug>('all');

  const featuredProducts = useMemo(() => {
    const base =
      activeOccasion === 'all'
        ? products.filter((p) => p.featured)
        : products.filter((p) => p.occasions.includes(activeOccasion));
    return base.slice(0, 6);
  }, [products, activeOccasion]);

  const activeCategories = useMemo(
    () => categories.filter((c) => c.active),
    [categories]
  );

  return (
    <div>
      {/* 1. Editorial Hero Section */}
      <section className="border-b border-[#34483D]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6 lg:py-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#542A3A]">
                <span className="text-[#C83E68]">Offre Atelier Cotonou</span>
                <span aria-hidden="true" className="text-[#34483D]/30">·</span>
                <span>Code FLOREA10 (-10 %)</span>
                <span aria-hidden="true" className="text-[#34483D]/30">·</span>
                <span>Livraison le jour même</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#542A3A] leading-[1.12] [text-wrap:balance]">
                « Les plus belles émotions commencent par une fleur. »
              </h1>

              <p className="text-base sm:text-lg text-[#34483D]/85 leading-relaxed max-w-xl">
                « Des bouquets uniques pour célébrer vos moments précieux et rendre chaque occasion inoubliable. »
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/bouquets')}
                  className="h-12 px-7 bg-[#C83E68] hover:bg-[#b03259] text-white text-sm font-semibold rounded-md inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Découvrir nos bouquets</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/personnalisation')}
                  className="h-12 px-7 border border-[#34483D]/30 hover:border-[#542A3A] bg-white text-[#34483D] hover:text-[#542A3A] text-sm font-semibold rounded-md inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Composer mon bouquet</span>
                </button>
              </div>
            </div>

            {/* Right Visual Focal Column */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full rounded-md overflow-hidden border border-[#34483D]/10 bg-white">
                <FloralImage
                  src={HERO_IMAGE}
                  alt="Bouquet signature FLORÉA composé de roses framboise, pivoines poudrées et eucalyptus"
                  aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[460px]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#34483D]/85 via-[#34483D]/35 to-transparent p-5 sm:p-6 flex items-end justify-between text-white">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#FFF8F1]/80 font-medium">
                      Maison FLORÉA · Bloom Your Moments.
                    </p>
                    <p className="font-serif text-lg sm:text-xl font-semibold mt-0.5">
                      Haute Fleuristerie · Bénin &amp; Afrique de l’Ouest
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/produit/bouquet-eternelle')}
                    className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#FFF8F1] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                  >
                    Voir la signature →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Balanced 4-Column Service Bar below hero split */}
          <div className="mt-10 pt-8 border-t border-[#34483D]/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="font-serif text-base font-semibold text-[#542A3A]">
                Fraîcheur d’arrivage
              </p>
              <p className="text-xs text-[#34483D]/75 mt-1">
                Tiges hydratées sélectionnées chaque matin à Cotonou.
              </p>
            </div>
            <div>
              <p className="font-serif text-base font-semibold text-[#542A3A]">
                Livraison climatisée
              </p>
              <p className="text-xs text-[#34483D]/75 mt-1">
                Cotonou en 2h–4h, Calavi, Porto-Novo et Ouidah.
              </p>
            </div>
            <div>
              <p className="font-serif text-base font-semibold text-[#542A3A]">
                Atelier sur mesure
              </p>
              <p className="text-xs text-[#34483D]/75 mt-1">
                Choisissez chaque fleur, le papier lin et le ruban.
              </p>
            </div>
            <div>
              <p className="font-serif text-base font-semibold text-[#542A3A]">
                Carte calligraphiée
              </p>
              <p className="text-xs text-[#34483D]/75 mt-1">
                Votre message personnel rédigé sur papier coton.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Occasion */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C83E68] mb-2">
              Chaque instant mérite sa fleur
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#542A3A]">
              Choisir selon l’occasion
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/occasions')}
            className="text-sm font-semibold text-[#34483D] hover:text-[#C83E68] inline-flex items-center gap-1.5 transition-colors cursor-pointer self-start md:self-auto"
          >
            <span>Explorer le guide des occasions</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => navigate(`/bouquets?occasion=${cat.slug}`)}
              className="group relative rounded-md overflow-hidden border border-[#34483D]/10 bg-white text-left cursor-pointer transition-transform duration-200 hover:-translate-y-0.5"
            >
              <FloralImage
                src={cat.image}
                alt={cat.name}
                aspectClass="aspect-[4/3]"
                className="group-hover:scale-[1.04] transition-transform duration-500"
              />
              <div className="p-5 bg-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A8B99A]">
                  {cat.subtitle}
                </p>
                <div className="mt-1 flex items-center justify-between gap-3">
                  <h3 className="font-serif text-xl font-semibold text-[#542A3A] group-hover:text-[#C83E68] transition-colors">
                    {cat.name}
                  </h3>
                  <ArrowRight className="w-4 h-4 text-[#34483D]/40 group-hover:text-[#C83E68] transition-colors shrink-0" />
                </div>
                <p className="text-xs text-[#34483D]/75 mt-1.5 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Featured Collection */}
      <section className="bg-white border-y border-[#34483D]/10 py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C83E68] mb-2">
                Collection FLORÉA
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#542A3A]">
                Nos créations phares
              </h2>
            </div>

            {/* Interactive Occasion Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setActiveOccasion('all')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeOccasion === 'all'
                    ? 'bg-[#34483D] text-white'
                    : 'bg-[#FFF8F1] text-[#34483D] hover:text-[#C83E68]'
                }`}
              >
                Sélection signature
              </button>
              {activeCategories.slice(0, 4).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveOccasion(cat.slug)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeOccasion === cat.slug
                      ? 'bg-[#34483D] text-white'
                      : 'bg-[#FFF8F1] text-[#34483D] hover:text-[#C83E68]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => navigate('/bouquets')}
              className="h-12 px-8 border border-[#542A3A] text-[#542A3A] hover:bg-[#542A3A] hover:text-white text-sm font-semibold rounded-md inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>Voir tout le catalogue ({products.length} bouquets)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Craftsmanship & Custom Studio Spotlight */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-md overflow-hidden border border-[#34483D]/10">
              <FloralImage
                src={ATELIER_IMAGE}
                alt="Artisan fleuriste FLORÉA préparant un bouquet sur mesure à l'atelier"
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C83E68]">
              Savoir-Faire &amp; Sur-Mesure
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#542A3A] leading-tight [text-wrap:balance]">
              Imaginez un bouquet qui ne ressemble qu’à votre histoire
            </h2>
            <p className="text-base text-[#34483D]/80 leading-relaxed">
              Dans notre atelier de Cotonou, chaque composition est assemblée tige après tige avec une attention obsessionnelle portée à la fraîcheur, aux harmonies chromatiques et au toucher des rubans.
            </p>

            <ul className="space-y-3 text-sm text-[#34483D]">
              <li className="flex items-start gap-3">
                <Check className="w-4 h-4 text-[#C83E68] shrink-0 mt-0.5" />
                <span>Sélectionnez vos variétés favorites : roses d’Équateur, pivoines, orchidées ou tournesols.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-4 h-4 text-[#C83E68] shrink-0 mt-0.5" />
                <span>Choisissez l’habillage en lin naturel, papier coton ivoire ou écrin bordeaux.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-4 h-4 text-[#C83E68] shrink-0 mt-0.5" />
                <span>Visualisez l’estimation immédiate en FCFA avant validation.</span>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate('/personnalisation')}
                className="h-12 px-7 bg-[#34483D] hover:bg-[#542A3A] text-white text-sm font-semibold rounded-md inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Ouvrir l’atelier sur mesure</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/a-propos')}
                className="h-12 px-6 text-[#542A3A] hover:text-[#C83E68] text-sm font-semibold underline underline-offset-4 cursor-pointer"
              >
                Découvrir notre philosophie
              </button>
            </div>
          </div>
        </div>

        {/* 3 Transparent Demonstration Testimonials */}
        <div className="mt-20 pt-14 border-t border-[#34483D]/12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#34483D]/60 mb-1.5">
                Exemples d’expérience client (Démonstration)
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#542A3A]">
                Ce que nos clients recherchent chez FLORÉA
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DEMO_TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-[#34483D]/10 rounded-md p-6 flex flex-col justify-between gap-5"
              >
                <p className="text-sm text-[#34483D]/85 leading-relaxed italic">
                  {item.quote}
                </p>
                <div className="pt-4 border-t border-[#34483D]/10">
                  <p className="font-serif text-base font-semibold text-[#542A3A]">
                    {item.author}
                  </p>
                  <p className="text-xs text-[#34483D]/65 mt-0.5">
                    {item.city} · {item.occasion}
                  </p>
                  <p className="text-[11px] font-medium text-[#C83E68] mt-1">
                    {item.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
