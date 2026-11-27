import React, { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/product/ProductCard';
import { useStore } from '../context/StoreContext';
import { OccasionSlug } from '../types';

type SortOption = 'featured' | 'price-asc' | 'price-desc';
type PriceFilter = 'all' | 'under-30' | '30-45' | 'over-45';

export const CatalogPage: React.FC = () => {
  const { products, categories, queryParams, navigate } = useStore();
  const initialOccasion = (queryParams.get('occasion') as OccasionSlug) || 'all';

  const [selectedOccasion, setSelectedOccasion] = useState<'all' | OccasionSlug>(
    initialOccasion
  );
  const [searchText, setSearchText] = useState('');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    const paramOccasion = queryParams.get('occasion') as OccasionSlug | null;
    if (paramOccasion) {
      setSelectedOccasion(paramOccasion);
    }
  }, [queryParams]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedOccasion !== 'all') {
      list = list.filter((p) => p.occasions.includes(selectedOccasion));
    }

    const q = searchText.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.flowers.some((f) => f.toLowerCase().includes(q))
      );
    }

    if (priceFilter === 'under-30') {
      list = list.filter((p) => p.price < 30000);
    } else if (priceFilter === '30-45') {
      list = list.filter((p) => p.price >= 30000 && p.price <= 45000);
    } else if (priceFilter === 'over-45') {
      list = list.filter((p) => p.price > 45000);
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else {
      list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return list;
  }, [products, selectedOccasion, searchText, priceFilter, sortBy]);

  const resetFilters = () => {
    setSelectedOccasion('all');
    setSearchText('');
    setPriceFilter('all');
    setSortBy('featured');
    navigate('/bouquets');
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      {/* Page Header */}
      <div className="border-b border-[#34483D]/12 pb-8 mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C83E68] mb-2">
            Catalogue Atelier
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#542A3A]">
            Nos bouquets &amp; créations
          </h1>
          <p className="text-sm sm:text-base text-[#34483D]/80 mt-2 max-w-2xl">
            Découvrez nos compositions fraîches disponibles à Cotonou et dans toute la région, livrées avec soin en réserve d’eau.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/personnalisation')}
          className="h-11 px-5 bg-[#34483D] hover:bg-[#542A3A] text-white text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
        >
          Composer un bouquet sur mesure →
        </button>
      </div>

      {/* Filters & Search Bar */}
      <div className="bg-white border border-[#34483D]/10 rounded-md p-4 sm:p-5 mb-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#34483D]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Filtrer par nom ou variété (rose, pivoine, lys...)"
              className="w-full h-11 pl-10 pr-9 bg-[#FFF8F1] border border-[#34483D]/15 rounded-md text-sm text-[#34483D] focus:outline-none focus:border-[#C83E68]"
            />
            {searchText && (
              <button
                type="button"
                onClick={() => setSearchText('')}
                aria-label="Effacer la recherche"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#34483D]/50 hover:text-[#C83E68] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="md:col-span-4 flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#34483D]/60 shrink-0" />
            <select
              aria-label="Filtrer par budget"
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
              className="w-full h-11 px-3 bg-[#FFF8F1] border border-[#34483D]/15 rounded-md text-sm text-[#34483D] focus:outline-none focus:border-[#C83E68]"
            >
              <option value="all">Tous les budgets (FCFA)</option>
              <option value="under-30">Moins de 30 000 FCFA</option>
              <option value="30-45">30 000 à 45 000 FCFA</option>
              <option value="over-45">Plus de 45 000 FCFA</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Trier les bouquets"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full h-11 px-3 bg-[#FFF8F1] border border-[#34483D]/15 rounded-md text-sm text-[#34483D] focus:outline-none focus:border-[#C83E68]"
            >
              <option value="featured">Trier : Sélection atelier</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
            </select>
          </div>
        </div>

        {/* Occasion Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#34483D]/10">
          <button
            type="button"
            onClick={() => setSelectedOccasion('all')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              selectedOccasion === 'all'
                ? 'bg-[#C83E68] text-white'
                : 'bg-[#FFF8F1] text-[#34483D] hover:text-[#C83E68]'
            }`}
          >
            Toutes les occasions ({products.length})
          </button>
          {categories.filter((c) => c.active).map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedOccasion(cat.slug)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                selectedOccasion === cat.slug
                  ? 'bg-[#C83E68] text-white'
                  : 'bg-[#FFF8F1] text-[#34483D] hover:text-[#C83E68]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6 flex items-center justify-between text-xs text-[#34483D]/70">
        <span className="tabular-nums">
          {filteredProducts.length} bouquet{filteredProducts.length > 1 ? 's' : ''} affiché{filteredProducts.length > 1 ? 's' : ''}
        </span>
        {(selectedOccasion !== 'all' || searchText || priceFilter !== 'all') && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-[#C83E68] font-semibold hover:underline cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        )}
      </div>

      {/* Grid or Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white border border-[#34483D]/10 rounded-md py-16 px-6 text-center max-w-xl mx-auto">
          <h2 className="font-serif text-2xl font-semibold text-[#542A3A]">
            Aucun bouquet trouvé
          </h2>
          <p className="text-sm text-[#34483D]/75 mt-2 mb-6">
            Essayez d’élargir vos critères de prix ou d’occasion, ou créez un bouquet 100 % sur mesure.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 bg-[#34483D] text-white text-sm font-semibold rounded-md cursor-pointer"
            >
              Voir tous les bouquets
            </button>
            <button
              type="button"
              onClick={() => navigate('/personnalisation')}
              className="px-5 py-2.5 border border-[#C83E68] text-[#C83E68] text-sm font-semibold rounded-md cursor-pointer"
            >
              Composer mon bouquet
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
