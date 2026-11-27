import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FloralImage } from '../components/ui/FloralImage';
import { useStore } from '../context/StoreContext';
import { formatFCFA } from '../utils/format';

export const OccasionsPage: React.FC = () => {
  const { categories, products, navigate } = useStore();

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="max-w-3xl mb-14">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C83E68] mb-2">
          Guide Floral par Émotion
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#542A3A] leading-tight">
          Des compositions pensées pour chaque instant de vie
        </h1>
        <p className="text-base text-[#34483D]/80 mt-3 leading-relaxed">
          Parcourez nos six univers floraux et accédez aux bouquets spécialement imaginés pour célébrer, remercier, déclarer ou accompagner.
        </p>
      </div>

      <div className="space-y-12">
        {categories.filter((c) => c.active).map((cat, idx) => {
          const matching = products
            .filter((p) => p.occasions.includes(cat.slug))
            .slice(0, 3);
          const reversed = idx % 2 === 1;

          return (
            <section
              key={cat.id}
              className="bg-white border border-[#34483D]/10 rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div
                className={`lg:col-span-5 ${
                  reversed ? 'lg:order-2' : ''
                }`}
              >
                <FloralImage
                  src={cat.image}
                  alt={cat.name}
                  aspectClass="aspect-[4/3] lg:h-full"
                />
              </div>

              <div
                className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 ${
                  reversed ? 'lg:order-1' : ''
                }`}
              >
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A8B99A]">
                    0{idx + 1}. {cat.subtitle}
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#542A3A]">
                    {cat.name}
                  </h2>
                  <p className="text-sm sm:text-base text-[#34483D]/80 leading-relaxed max-w-xl">
                    {cat.description}
                  </p>
                </div>

                {matching.length > 0 && (
                  <div className="pt-4 border-t border-[#34483D]/10">
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#34483D]/60 mb-3">
                      Bouquets recommandés
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {matching.map((prod) => (
                        <button
                          key={prod.id}
                          type="button"
                          onClick={() => navigate(`/produit/${prod.slug}`)}
                          className="p-3 bg-[#FFF8F1] hover:border-[#C83E68]/40 border border-[#34483D]/10 rounded text-left transition-colors cursor-pointer group"
                        >
                          <p className="font-serif text-sm font-semibold text-[#542A3A] group-hover:text-[#C83E68] truncate">
                            {prod.name}
                          </p>
                          <p className="text-xs text-[#34483D] tabular-nums mt-1 font-medium">
                            {formatFCFA(prod.price)}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <button
                    type="button"
                    onClick={() => navigate(`/bouquets?occasion=${cat.slug}`)}
                    className="h-11 px-6 bg-[#34483D] hover:bg-[#C83E68] text-white text-xs sm:text-sm font-semibold rounded-md inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Voir la sélection {cat.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
