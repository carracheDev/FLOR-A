import React, { useState } from 'react';
import { ArrowRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const Footer: React.FC = () => {
  const { navigate, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes('@')) {
      showToast('Veuillez saisir une adresse e-mail valide.', 'error');
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast('Inscription confirmée à la lettre florale FLORÉA.');
  };

  return (
    <footer className="bg-[#34483D] text-[#FFF8F1] mt-20">
      {/* Newsletter Band */}
      <div className="border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-2">
            <p className="text-xs tracking-[0.14em] uppercase text-[#A8B99A] font-semibold">
              Lettre Botanique
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              Recevez nos arrivages et créations saisonnières
            </h2>
            <p className="text-sm text-[#FFF8F1]/80 max-w-xl">
              Nouvelles compositions de l’atelier à Cotonou, conseils de conservation et invitations privées FLORÉA.
            </p>
          </div>
          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="bg-white/10 border border-[#A8B99A]/40 rounded-md px-5 py-4 text-sm text-[#FFF8F1]">
                Merci pour votre inscription. Vous recevrez prochainement nos actualités florales.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-3"
                noValidate
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Adresse e-mail
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Votre adresse e-mail"
                  className="flex-1 h-12 px-4 rounded-md bg-white/10 border border-white/20 text-white placeholder:text-white/55 text-sm focus:outline-none focus:border-[#A8B99A]"
                />
                <button
                  type="submit"
                  className="h-12 px-6 bg-[#C83E68] hover:bg-[#b03259] text-white text-sm font-semibold rounded-md inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>S’abonner</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-4">
          <div className="font-serif text-2xl font-bold tracking-[0.06em] text-white">
            FLORÉA
          </div>
          <p className="text-xs tracking-[0.12em] uppercase text-[#A8B99A]">
            Bloom Your Moments.
          </p>
          <p className="text-sm text-[#FFF8F1]/75 leading-relaxed max-w-sm">
            Maison de haute fleuristerie basée à Cotonou. Bouquets d’art, créations sur mesure et livraison soignée au Bénin et en Afrique de l’Ouest francophone.
          </p>
          <div className="flex items-center gap-4 pt-2 text-sm text-[#FFF8F1]/80">
            <a
              href="#instagram"
              onClick={(e) => {
                e.preventDefault();
                showToast('Compte Instagram @florea.cotonou (démonstration).', 'info');
              }}
              className="inline-flex items-center gap-1.5 hover:text-[#A8B99A] transition-colors"
            >
              <Instagram className="w-4 h-4" />
              <span>@florea.cotonou</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#A8B99A]">
            Boutique
          </h3>
          <ul className="space-y-2.5 text-sm text-[#FFF8F1]/80">
            <li>
              <button
                type="button"
                onClick={() => navigate('/bouquets')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Nos bouquets
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('/occasions')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Occasions
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('/personnalisation')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Composer mon bouquet
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('/a-propos')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Notre maison
              </button>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#A8B99A]">
            Livraison &amp; Espace
          </h3>
          <ul className="space-y-2.5 text-sm text-[#FFF8F1]/80">
            <li>Cotonou : 2h à 4h (même jour)</li>
            <li>Abomey-Calavi &amp; Godomey : 4h à 6h</li>
            <li>Porto-Novo &amp; Ouidah : J+1 matin</li>
            <li>Livraison offerte dès 45 000 FCFA</li>
            <li className="pt-1">
              <button
                type="button"
                onClick={() => navigate('/compte')}
                className="hover:text-white transition-colors cursor-pointer underline underline-offset-4 decoration-white/30"
              >
                Espace Client
              </button>
              <span className="mx-2 text-white/30">·</span>
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="hover:text-white transition-colors cursor-pointer underline underline-offset-4 decoration-white/30"
              >
                Administration
              </button>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#A8B99A]">
            Atelier Cotonou
          </h3>
          <ul className="space-y-2.5 text-sm text-[#FFF8F1]/80">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#A8B99A] shrink-0 mt-0.5" />
              <span>Boulevard de la Marina, Haie Vive, Cotonou, Bénin</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#A8B99A] shrink-0" />
              <span className="tabular-nums">+229 01 97 00 45 12</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#A8B99A] shrink-0" />
              <span>bonjour@florea-atelier.bj</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF8F1]/65">
          <p>
            © 2026 FLORÉA. Tous droits réservés. Boutique de démonstration — Aucune transaction bancaire réelle.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigate('/a-propos')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Mentions légales
            </button>
            <button
              type="button"
              onClick={() => navigate('/commande')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Conditions de livraison
            </button>
            <button
              type="button"
              onClick={() => navigate('/a-propos')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Confidentialité
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
