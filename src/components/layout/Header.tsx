import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useAutoloc } from '../../context/AutolocContext';

export const Header: React.FC = () => {
  const { currentPath, navigate, session } = useAutoloc();
  const [mobileOpen, setMobileOpen] = useState(false);

  const accountLabel = session.isAuthenticated
    ? session.role === 'admin'
      ? 'Administration'
      : 'Mon espace'
    : 'Connexion';

  const accountPath = session.isAuthenticated
    ? session.role === 'admin'
      ? '/admin'
      : '/client'
    : '/connexion';

  const navLinks = [
    { label: 'Accueil', path: '/' },
    { label: 'Nos véhicules', path: '/vehicules' },
    { label: 'Comment ça marche', path: '/comment-ca-marche' },
    { label: 'À propos', path: '/a-propos' },
    { label: accountLabel, path: accountPath },
  ];

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath.startsWith(path);
  };

  const handleNav = (path: string) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#202733]/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="font-display text-xl font-extrabold tracking-tight text-[#101C2C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7043] rounded"
        >
          AUTOLOC
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#202733]"
        >
          {navLinks.map((item) => {
            const active = isActive(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.path);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7043] rounded ${
                  active ? 'text-[#101C2C] font-semibold' : 'text-[#202733]/75 hover:text-[#101C2C]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#FF7043]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('/vehicules')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#FF7043] hover:bg-[#e85d32] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF7043]"
          >
            Réserver un véhicule
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#202733]/15 text-[#101C2C] hover:bg-[#F5F6F8] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#202733]/10 bg-white">
          <nav
            aria-label="Navigation mobile"
            className="max-w-[1280px] mx-auto px-4 py-4 flex flex-col gap-1"
          >
            {navLinks.map((item) => {
              const active = isActive(item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.path);
                  }}
                  className={`px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#F5F6F8] text-[#101C2C] font-semibold'
                      : 'text-[#202733] hover:bg-[#F5F6F8]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('/vehicules')}
              className="mt-2 w-full py-3 px-4 rounded-lg bg-[#FF7043] hover:bg-[#e85d32] text-white text-sm font-semibold text-center transition-colors"
            >
              Réserver un véhicule
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
