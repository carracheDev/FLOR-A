import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { useAutoloc } from '../../context/AutolocContext';

export const Footer: React.FC = () => {
  const { navigate, loginAsDemo } = useAutoloc();

  return (
    <footer className="bg-[#101C2C] text-white border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <p className="font-display text-xl font-extrabold tracking-tight text-white">
                AUTOLOC
              </p>
              <p className="text-sm font-medium text-[#FF7043] mt-1">Drive Your Freedom.</p>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Plateforme de location automobile conçue pour le Bénin et l’Afrique de l’Ouest
              francophone. Parc sélectionné, tarifs en FCFA et suivi numérique de démonstration.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-sm font-bold text-white mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Accueil
                </a>
              </li>
              <li>
                <a
                  href="/vehicules"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/vehicules');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Catalogue des véhicules
                </a>
              </li>
              <li>
                <a
                  href="/comment-ca-marche"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/comment-ca-marche');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Comment ça marche
                </a>
              </li>
              <li>
                <a
                  href="/a-propos"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/a-propos');
                  }}
                  className="hover:text-white transition-colors"
                >
                  À propos d’AUTOLOC
                </a>
              </li>
            </ul>
          </div>

          {/* Espaces de démonstration */}
          <div>
            <h3 className="font-display text-sm font-bold text-white mb-4">
              Espaces de démonstration
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <button
                  type="button"
                  onClick={() => loginAsDemo('client')}
                  className="hover:text-white transition-colors text-left"
                >
                  Tableau de bord client (Démo)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => loginAsDemo('admin')}
                  className="hover:text-white transition-colors text-left"
                >
                  Console d’administration (Démo)
                </button>
              </li>
              <li>
                <a
                  href="/connexion"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/connexion');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Connexion & accès rapide
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Agences */}
          <div>
            <h3 className="font-display text-sm font-bold text-white mb-4">
              Présence Bénin & Ouest-Afrique
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF7043] shrink-0 mt-0.5" />
                <span>Rue 390, Haie Vive & Aéroport de Cotonou, Bénin</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FF7043] shrink-0" />
                <span className="tabular-nums">+229 01 97 42 10 00 (Démo)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FF7043] shrink-0" />
                <span>contact@autoloc-demo.bj</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} AUTOLOC — Drive Your Freedom. Plateforme de démonstration :
            les tarifs, disponibilités et réservations sont simulés sans transaction financière.
          </p>
          <p className="whitespace-nowrap">Devise affichée : FCFA (XOF)</p>
        </div>
      </div>
    </footer>
  );
};
