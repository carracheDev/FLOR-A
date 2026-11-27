import React, { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const NAV_ITEMS = [
  { label: 'Accueil', path: '/' },
  { label: 'Nos bouquets', path: '/bouquets' },
  { label: 'Occasions', path: '/occasions' },
  { label: 'Personnalisation', path: '/personnalisation' },
  { label: 'À propos', path: '/a-propos' },
];

export const Header: React.FC = () => {
  const {
    currentPath,
    navigate,
    cartCount,
    wishlistIds,
    setIsCartOpen,
    setIsSearchOpen,
  } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (path: string) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFF8F1]/95 backdrop-blur-md border-b border-[#34483D]/12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('/')}
          className="font-serif text-2xl sm:text-[26px] font-bold tracking-[0.06em] text-[#542A3A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E68] cursor-pointer"
        >
          FLORÉA
        </button>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.path === '/'
                ? currentPath === '/'
                : currentPath.startsWith(item.path);
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C83E68] ${
                  isActive
                    ? 'text-[#C83E68]'
                    : 'text-[#34483D] hover:text-[#542A3A]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#C83E68] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Customer Actions */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Rechercher un bouquet"
            className="w-10 h-10 inline-flex items-center justify-center text-[#34483D] hover:text-[#C83E68] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C83E68] rounded-md"
          >
            <Search className="w-[19px] h-[19px]" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={() => handleNav('/compte')}
            aria-label="Mon compte client"
            className={`w-10 h-10 inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C83E68] rounded-md ${
              currentPath.startsWith('/compte')
                ? 'text-[#C83E68]'
                : 'text-[#34483D] hover:text-[#C83E68]'
            }`}
          >
            <User className="w-[19px] h-[19px]" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={() => handleNav('/compte?tab=wishlist')}
            aria-label={`Liste de souhaits (${wishlistIds.length})`}
            className="relative w-10 h-10 inline-flex items-center justify-center text-[#34483D] hover:text-[#C83E68] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C83E68] rounded-md"
          >
            <Heart className="w-[19px] h-[19px]" strokeWidth={1.75} />
            {wishlistIds.length > 0 && (
              <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 bg-[#542A3A] text-white text-[10px] font-semibold tabular-nums rounded-full inline-flex items-center justify-center">
                {wishlistIds.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Panier (${cartCount} article${cartCount > 1 ? 's' : ''})`}
            className="relative h-10 px-3 inline-flex items-center gap-2 bg-[#34483D] text-white hover:bg-[#542A3A] transition-colors rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E68] whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-[17px] h-[17px]" strokeWidth={1.75} />
            <span className="text-xs font-semibold tabular-nums">{cartCount}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-11 h-11 inline-flex items-center justify-center text-[#34483D] hover:text-[#C83E68] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#34483D]/10 bg-[#FFF8F1] px-4 py-5 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.path === '/'
                ? currentPath === '/'
                : currentPath.startsWith(item.path);
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                className={`w-full text-left px-3 py-3 text-base font-medium rounded-md transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#C83E68] border border-[#C83E68]/20'
                    : 'text-[#34483D] hover:bg-white/70'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-3 mt-3 border-t border-[#34483D]/10 flex items-center justify-between px-3">
            <button
              type="button"
              onClick={() => handleNav('/compte')}
              className="text-sm font-medium text-[#542A3A] py-2 cursor-pointer"
            >
              Mon compte
            </button>
            <button
              type="button"
              onClick={() => handleNav('/admin')}
              className="text-sm font-medium text-[#34483D]/80 hover:text-[#C83E68] py-2 cursor-pointer"
            >
              Espace Boutique
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
