import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatFCFA } from '../../utils/format';
import { FloralImage } from '../ui/FloralImage';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, products, categories, navigate } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) setIsSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setIsSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.flowers.some((f) => f.toLowerCase().includes(q)) ||
        p.occasions.some((occ) => occ.toLowerCase().includes(q))
    );
  }, [products, query]);

  if (!isSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Recherche florale"
    >
      <div
        className="fixed inset-0 bg-[#34483D]/50 backdrop-blur-[2px]"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative z-10 w-full max-w-2xl bg-[#FFF8F1] border border-[#34483D]/15 rounded-lg shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 bg-white border-b border-[#34483D]/10">
          <Search className="w-5 h-5 text-[#C83E68] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un bouquet, une fleur (pivoine, rose, lys) ou une occasion..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#34483D] placeholder:text-[#34483D]/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Fermer la recherche"
            className="w-8 h-8 inline-flex items-center justify-center text-[#34483D]/70 hover:text-[#542A3A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 max-h-[65vh] overflow-y-auto space-y-5">
          {/* Quick Occasion Shortcuts */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#34483D]/60 mb-2.5">
              Occasions populaires
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.filter((c) => c.active).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => navigate(`/bouquets?occasion=${cat.slug}`)}
                  className="px-3 py-1.5 text-xs font-medium bg-white border border-[#34483D]/15 hover:border-[#C83E68] hover:text-[#C83E68] text-[#34483D] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Product Matches */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#34483D]/60 mb-2.5">
              {query.trim() ? `Résultats (${results.length})` : 'Suggestions de l’atelier'}
            </p>
            {results.length === 0 ? (
              <div className="py-8 text-center bg-white border border-[#34483D]/10 rounded-md">
                <p className="font-serif text-base font-semibold text-[#542A3A]">
                  Aucun bouquet ne correspond à « {query} »
                </p>
                <p className="text-xs text-[#34483D]/70 mt-1 mb-4">
                  Vous pouvez aussi composer un bouquet entièrement personnalisé.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/personnalisation')}
                  className="px-4 py-2 bg-[#C83E68] text-white text-xs font-semibold rounded-md cursor-pointer"
                >
                  Composer mon bouquet
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {results.slice(0, 6).map((prod) => (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => navigate(`/produit/${prod.slug}`)}
                    className="flex items-center gap-3 p-2.5 bg-white border border-[#34483D]/10 hover:border-[#C83E68]/40 rounded-md text-left transition-colors cursor-pointer group"
                  >
                    <div className="w-16 h-16 shrink-0 rounded overflow-hidden">
                      <FloralImage src={prod.images[0]} alt={prod.name} aspectClass="w-16 h-16" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-sm font-semibold text-[#542A3A] group-hover:text-[#C83E68] truncate">
                        {prod.name}
                      </p>
                      <p className="text-xs text-[#34483D]/65 truncate mt-0.5">
                        {prod.flowers.slice(0, 2).join(' · ')}
                      </p>
                      <p className="text-xs font-semibold text-[#34483D] tabular-nums mt-1">
                        {formatFCFA(prod.price)}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#34483D]/35 group-hover:text-[#C83E68] shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
