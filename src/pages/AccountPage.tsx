import React, { useEffect, useMemo, useState } from 'react';
import {
  Heart,
  LayoutDashboard,
  MapPin,
  Package,
  Plus,
  Store,
  Trash2,
  User,
} from 'lucide-react';
import { ProductCard } from '../components/product/ProductCard';
import { useStore } from '../context/StoreContext';
import { DELIVERY_ZONES } from '../data/mockData';
import { formatDateFr, formatFCFA } from '../utils/format';

type AccountTab = 'overview' | 'orders' | 'wishlist' | 'profile' | 'addresses';

export const AccountPage: React.FC = () => {
  const {
    queryParams,
    customer,
    updateCustomer,
    orders,
    wishlistIds,
    products,
    addresses,
    addAddress,
    removeAddress,
    setDefaultAddress,
    navigate,
  } = useStore();

  const initialTab = (queryParams.get('tab') as AccountTab) || 'overview';
  const [activeTab, setActiveTab] = useState<AccountTab>(initialTab);

  // Profile form state
  const [fullName, setFullName] = useState(customer.fullName);
  const [email, setEmail] = useState(customer.email);
  const [phone, setPhone] = useState(customer.phone);
  const [city, setCity] = useState(customer.city);

  // New address form state
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [addrLabel, setAddrLabel] = useState('');
  const [addrRecipient, setAddrRecipient] = useState('');
  const [addrPhone, setAddrPhone] = useState('');
  const [addrZone, setAddrZone] = useState(DELIVERY_ZONES[0].id);
  const [addrLine, setAddrLine] = useState('');

  useEffect(() => {
    const t = queryParams.get('tab') as AccountTab | null;
    if (t && ['overview', 'orders', 'wishlist', 'profile', 'addresses'].includes(t)) {
      setActiveTab(t);
    }
  }, [queryParams]);

  const wishlistProducts = useMemo(
    () => products.filter((p) => wishlistIds.includes(p.id)),
    [products, wishlistIds]
  );

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateCustomer({ fullName, email, phone, city });
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrLabel.trim() || !addrLine.trim() || !addrRecipient.trim()) return;
    addAddress({
      label: addrLabel.trim(),
      recipientName: addrRecipient.trim(),
      phone: addrPhone.trim() || customer.phone,
      zoneId: addrZone,
      address: addrLine.trim(),
      isDefault: addresses.length === 0,
    });
    setAddrLabel('');
    setAddrRecipient('');
    setAddrPhone('');
    setAddrLine('');
    setShowAddrForm(false);
  };

  const tabs: { key: AccountTab; label: string; icon: React.ReactNode }[] = [
    { key: 'overview', label: 'Vue d’ensemble', icon: <LayoutDashboard className="w-4 h-4" /> },
    { key: 'orders', label: 'Mes commandes', icon: <Package className="w-4 h-4" /> },
    { key: 'wishlist', label: `Souhaits (${wishlistProducts.length})`, icon: <Heart className="w-4 h-4" /> },
    { key: 'profile', label: 'Profil personnel', icon: <User className="w-4 h-4" /> },
    { key: 'addresses', label: 'Carnet d’adresses', icon: <MapPin className="w-4 h-4" /> },
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="border-b border-[#34483D]/12 pb-6 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C83E68] mb-1.5">
            Espace Client FLORÉA (Démonstration)
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#542A3A]">
            Bonjour, {customer.fullName}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => navigate('/admin')}
          className="h-10 px-4 border border-[#34483D]/25 bg-white hover:border-[#C83E68] text-[#34483D] hover:text-[#C83E68] text-xs font-semibold rounded-md inline-flex items-center gap-2 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Store className="w-4 h-4" />
          <span>Accéder à l’Administration Boutique</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Tabs */}
        <aside className="lg:col-span-3 bg-white border border-[#34483D]/10 rounded-md p-2 space-y-1">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setActiveTab(t.key)}
              className={`w-full px-3.5 py-2.5 rounded text-sm font-medium flex items-center gap-2.5 transition-colors cursor-pointer ${
                activeTab === t.key
                  ? 'bg-[#34483D] text-white'
                  : 'text-[#34483D] hover:bg-[#FFF8F1]'
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}
        </aside>

        {/* Main Panel */}
        <div className="lg:col-span-9 space-y-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white border border-[#34483D]/10 rounded-md p-5">
                  <p className="text-xs text-[#34483D]/65 uppercase tracking-[0.08em] font-semibold">
                    Commandes (démo)
                  </p>
                  <p className="font-serif text-3xl font-bold text-[#542A3A] tabular-nums mt-2">
                    {orders.length}
                  </p>
                </div>
                <div className="bg-white border border-[#34483D]/10 rounded-md p-5">
                  <p className="text-xs text-[#34483D]/65 uppercase tracking-[0.08em] font-semibold">
                    Bouquets favoris
                  </p>
                  <p className="font-serif text-3xl font-bold text-[#542A3A] tabular-nums mt-2">
                    {wishlistProducts.length}
                  </p>
                </div>
                <div className="bg-white border border-[#34483D]/10 rounded-md p-5">
                  <p className="text-xs text-[#34483D]/65 uppercase tracking-[0.08em] font-semibold">
                    Adresses enregistrées
                  </p>
                  <p className="font-serif text-3xl font-bold text-[#542A3A] tabular-nums mt-2">
                    {addresses.length}
                  </p>
                </div>
              </div>

              <div className="bg-white border border-[#34483D]/10 rounded-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-serif text-xl font-semibold text-[#542A3A]">
                    Dernière activité
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('orders')}
                    className="text-xs font-semibold text-[#C83E68] hover:underline cursor-pointer"
                  >
                    Tout voir →
                  </button>
                </div>
                {orders.slice(0, 2).map((ord) => (
                  <div
                    key={ord.id}
                    className="py-3.5 border-t border-[#34483D]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-[#542A3A] tabular-nums">
                        {ord.orderNumber} · {ord.status}
                      </p>
                      <p className="text-xs text-[#34483D]/70 mt-0.5">
                        {formatDateFr(ord.createdAt)} · Pour {ord.delivery.recipientName}
                      </p>
                    </div>
                    <span className="font-bold text-[#542A3A] tabular-nums">
                      {formatFCFA(ord.total)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="bg-white border border-[#34483D]/10 rounded-md p-6 space-y-5">
              <h2 className="font-serif text-xl font-semibold text-[#542A3A]">
                Mes commandes &amp; historique (Démonstration)
              </h2>

              {orders.length === 0 ? (
                <p className="text-sm text-[#34483D]/70 py-8 text-center">
                  Aucune commande enregistrée pour le moment.
                </p>
              ) : (
                <div className="space-y-4">
                  {orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="border border-[#34483D]/12 rounded-md p-5 space-y-3 bg-[#FFF8F1]/40"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#34483D]/10">
                        <div>
                          <p className="font-semibold text-[#542A3A] tabular-nums">
                            {ord.orderNumber}
                          </p>
                          <p className="text-xs text-[#34483D]/70">
                            {formatDateFr(ord.createdAt)} · Canal : {ord.channel}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-semibold text-[#C83E68]">
                            {ord.status}
                          </span>
                          <p className="text-base font-bold text-[#542A3A] tabular-nums">
                            {formatFCFA(ord.total)}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-1.5 text-sm">
                        {ord.items.map((item) => (
                          <div key={item.id} className="flex justify-between text-[#34483D]">
                            <span>
                              {item.quantity} × {item.name} ({item.size})
                            </span>
                            <span className="tabular-nums">
                              {formatFCFA(item.unitPrice * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <p className="text-xs text-[#34483D]/70 pt-2 border-t border-[#34483D]/10">
                        Livraison : {ord.delivery.recipientName} — {ord.delivery.address} (
                        {ord.delivery.deliveryDate})
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div className="space-y-5">
              <h2 className="font-serif text-xl font-semibold text-[#542A3A]">
                Ma liste de souhaits
              </h2>
              {wishlistProducts.length === 0 ? (
                <div className="bg-white border border-[#34483D]/10 rounded-md p-10 text-center">
                  <p className="text-sm text-[#34483D]/75 mb-4">
                    Vous n’avez aucun bouquet dans vos favoris pour le moment.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/bouquets')}
                    className="px-5 py-2.5 bg-[#C83E68] text-white text-sm font-semibold rounded-md cursor-pointer"
                  >
                    Explorer le catalogue
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {wishlistProducts.map((prod) => (
                    <ProductCard key={prod.id} product={prod} />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <form
              onSubmit={handleSaveProfile}
              className="bg-white border border-[#34483D]/10 rounded-md p-6 space-y-5"
            >
              <h2 className="font-serif text-xl font-semibold text-[#542A3A]">
                Profil personnel
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#34483D] mb-1.5">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#FFF8F1] border border-[#34483D]/20 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#34483D] mb-1.5">
                    Adresse e-mail
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#FFF8F1] border border-[#34483D]/20 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#34483D] mb-1.5">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#FFF8F1] border border-[#34483D]/20 rounded-md text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#34483D] mb-1.5">
                    Ville
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#FFF8F1] border border-[#34483D]/20 rounded-md text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 bg-[#C83E68] hover:bg-[#b03259] text-white text-sm font-semibold rounded-md cursor-pointer"
              >
                Enregistrer les modifications
              </button>
            </form>
          )}

          {activeTab === 'addresses' && (
            <div className="bg-white border border-[#34483D]/10 rounded-md p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-xl font-semibold text-[#542A3A]">
                  Carnet d’adresses
                </h2>
                <button
                  type="button"
                  onClick={() => setShowAddrForm((v) => !v)}
                  className="h-9 px-3.5 bg-[#34483D] text-white text-xs font-semibold rounded-md inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Ajouter une adresse</span>
                </button>
              </div>

              {showAddrForm && (
                <form
                  onSubmit={handleAddAddress}
                  className="p-4 bg-[#FFF8F1] border border-[#34483D]/15 rounded-md space-y-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={addrLabel}
                      onChange={(e) => setAddrLabel(e.target.value)}
                      placeholder="Intitulé (ex. Maison, Bureau)"
                      className="h-10 px-3 bg-white border border-[#34483D]/20 rounded text-sm"
                    />
                    <input
                      type="text"
                      required
                      value={addrRecipient}
                      onChange={(e) => setAddrRecipient(e.target.value)}
                      placeholder="Nom du destinataire"
                      className="h-10 px-3 bg-white border border-[#34483D]/20 rounded text-sm"
                    />
                    <input
                      type="tel"
                      value={addrPhone}
                      onChange={(e) => setAddrPhone(e.target.value)}
                      placeholder="Téléphone"
                      className="h-10 px-3 bg-white border border-[#34483D]/20 rounded text-sm"
                    />
                    <select
                      value={addrZone}
                      onChange={(e) => setAddrZone(e.target.value)}
                      className="h-10 px-3 bg-white border border-[#34483D]/20 rounded text-sm"
                    >
                      {DELIVERY_ZONES.map((z) => (
                        <option key={z.id} value={z.id}>
                          {z.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <input
                    type="text"
                    required
                    value={addrLine}
                    onChange={(e) => setAddrLine(e.target.value)}
                    placeholder="Quartier, rue et repères précis"
                    className="w-full h-10 px-3 bg-white border border-[#34483D]/20 rounded text-sm"
                  />
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#C83E68] text-white text-xs font-semibold rounded cursor-pointer"
                    >
                      Enregistrer
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddrForm(false)}
                      className="px-4 py-2 text-xs text-[#34483D] cursor-pointer"
                    >
                      Annuler
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="border border-[#34483D]/12 rounded-md p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-sm text-[#542A3A]">
                          {addr.label}
                        </p>
                        {addr.isDefault && (
                          <span className="text-[11px] font-semibold text-[#C83E68]">
                            Principale
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#34483D] mt-1">{addr.recipientName}</p>
                      <p className="text-xs text-[#34483D]/75 mt-0.5">{addr.address}</p>
                      <p className="text-xs text-[#34483D]/75 tabular-nums mt-0.5">
                        {addr.phone}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#34483D]/10 flex items-center justify-between text-xs">
                      {!addr.isDefault ? (
                        <button
                          type="button"
                          onClick={() => setDefaultAddress(addr.id)}
                          className="text-[#34483D] hover:text-[#C83E68] font-medium cursor-pointer"
                        >
                          Définir par défaut
                        </button>
                      ) : (
                        <span />
                      )}
                      <button
                        type="button"
                        onClick={() => removeAddress(addr.id)}
                        aria-label="Supprimer cette adresse"
                        className="text-[#34483D]/50 hover:text-[#C83E68] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
