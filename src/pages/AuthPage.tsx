import React, { useState } from 'react';
import { ArrowRight, Building2, ShieldCheck, User } from 'lucide-react';
import { useAutoloc } from '../context/AutolocContext';

export const AuthPage: React.FC = () => {
  const { loginAsDemo, session, navigate, logout } = useAutoloc();
  const [name, setName] = useState('Kossi Mensah');
  const [email, setEmail] = useState('kossi.mensah@exemple-demo.bj');

  const handleClientSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsDemo('client', name, email);
  };

  return (
    <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-semibold text-[#FF7043] tracking-wide">
          Accès de démonstration
        </p>
        <h1 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold text-[#101C2C] tracking-tight">
          Connexion aux espaces AUTOLOC
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#8993A2]">
          Sélectionnez le rôle que vous souhaitez tester : l’espace client locataire ou la console
          d’administration de l’agence de location.
        </p>
      </div>

      {session.isAuthenticated && (
        <div className="mb-8 bg-white rounded-xl border border-[#202733]/10 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="text-sm">
            <p className="font-semibold text-[#101C2C]">
              Session active : {session.name} ({session.role === 'admin' ? 'Administrateur' : 'Client'})
            </p>
            <p className="text-xs text-[#8993A2]">{session.email}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate(session.role === 'admin' ? '/admin' : '/client')}
              className="px-4 py-2 rounded-lg bg-[#101C2C] text-white text-xs font-semibold"
            >
              Ouvrir mon espace
            </button>
            <button
              type="button"
              onClick={logout}
              className="px-4 py-2 rounded-lg border border-[#202733]/15 text-xs font-semibold text-[#202733] hover:bg-[#F5F6F8]"
            >
              Se déconnecter
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Client Demo Card */}
        <div className="bg-white rounded-2xl border border-[#202733]/10 p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-xl bg-[#F5F6F8] border border-[#202733]/10 flex items-center justify-center mb-5">
              <User className="w-5 h-5 text-[#101C2C]" />
            </div>
            <h2 className="font-display text-xl font-bold text-[#101C2C]">
              Espace Client (Démo)
            </h2>
            <p className="mt-2 text-sm text-[#8993A2] leading-relaxed">
              Consultez vos réservations, votre historique de trajets, vos véhicules favoris, votre
              profil conducteur et vos notifications.
            </p>

            <form onSubmit={handleClientSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="demo-name" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Nom complet (démo)
                </label>
                <input
                  id="demo-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                />
              </div>
              <div>
                <label htmlFor="demo-email" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Adresse e-mail (démo)
                </label>
                <input
                  id="demo-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-[#F5F6F8] border border-[#202733]/12 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF7043]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 px-5 rounded-lg bg-[#FF7043] hover:bg-[#e85d32] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Accéder à l’espace client</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Admin Demo Card */}
        <div className="bg-[#101C2C] text-white rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center mb-5">
              <Building2 className="w-5 h-5 text-[#FF7043]" />
            </div>
            <h2 className="font-display text-xl font-bold text-white">
              Administration Agence (Démo)
            </h2>
            <p className="mt-2 text-sm text-white/75 leading-relaxed">
              Pilotez le parc automobile (ajout, modification, suppression), validez ou refusez les
              demandes de réservation, gérez la tarification FCFA, les clients et les agences.
            </p>

            <ul className="mt-6 space-y-2.5 text-xs sm:text-sm text-white/80">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#FF7043] shrink-0" />
                <span>Tableau de bord KPI &amp; chiffre d’affaires simulé</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#FF7043] shrink-0" />
                <span>Workflow d’approbation des demandes clients</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#FF7043] shrink-0" />
                <span>Inventaire CRUD &amp; gestion multi-agences au Bénin</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={() => loginAsDemo('admin')}
            className="mt-8 w-full py-3 px-5 rounded-lg bg-white text-[#101C2C] hover:bg-[#F5F6F8] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <span>Ouvrir la console d’administration</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
