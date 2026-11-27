import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  FolderTree,
  Megaphone,
  PackageCheck,
  Pencil,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  Users,
} from 'lucide-react';
import { FloralImage } from '../components/ui/FloralImage';
import { useStore } from '../context/StoreContext';
import { HERO_IMAGE } from '../data/mockData';
import { OccasionCategory, OccasionSlug, OrderStatus, Product } from '../types';
import { formatDateFr, formatFCFA, slugify } from '../utils/format';

type AdminTab =
  | 'overview'
  | 'products'
  | 'categories'
  | 'orders'
  | 'deliveries'
  | 'campaigns'
  | 'customers';

const ORDER_STATUSES: OrderStatus[] = [
  'En attente',
  'En préparation',
  'En livraison',
  'Livrée',
  'Annulée',
];

export const AdminPage: React.FC = () => {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    categories,
    addCategory,
    updateCategory,
    deleteCategory,
    orders,
    updateOrderStatus,
    updateOrderDelivery,
    campaigns,
    addCampaign,
    toggleCampaign,
    adminCustomers,
    navigate,
  } = useStore();

  const [tab, setTab] = useState<AdminTab>('overview');

  // Product Form Modal/Drawer State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [pName, setPName] = useState('');
  const [pShort, setPShort] = useState('');
  const [pDesc, setPDesc] = useState('');
  const [pPrice, setPPrice] = useState('32000');
  const [pPrevPrice, setPPrevPrice] = useState('');
  const [pTag, setPTag] = useState('');
  const [pOccasion, setPOccasion] = useState<OccasionSlug>('anniversaire');
  const [pImage, setPImage] = useState(HERO_IMAGE);

  // Category Form State
  const [catName, setCatName] = useState('');
  const [catSubtitle, setCatSubtitle] = useState('');
  const [catDesc, setCatDesc] = useState('');

  // Campaign Form State
  const [campCode, setCampCode] = useState('');
  const [campTitle, setCampTitle] = useState('');
  const [campPct, setCampPct] = useState('10');

  const demoRevenue = useMemo(
    () =>
      orders
        .filter((o) => o.status !== 'Annulée')
        .reduce((sum, o) => sum + o.total, 0),
    [orders]
  );

  const popularProducts = useMemo(() => products.slice(0, 5), [products]);

  const openNewProductForm = () => {
    setEditingProduct(null);
    setPName('');
    setPShort('');
    setPDesc('');
    setPPrice('32000');
    setPPrevPrice('');
    setPTag('Nouveauté');
    setPOccasion('anniversaire');
    setPImage(HERO_IMAGE);
    setShowProductForm(true);
  };

  const openEditProductForm = (prod: Product) => {
    setEditingProduct(prod);
    setPName(prod.name);
    setPShort(prod.shortDescription);
    setPDesc(prod.description);
    setPPrice(String(prod.price));
    setPPrevPrice(prod.previousPrice ? String(prod.previousPrice) : '');
    setPTag(prod.tag || '');
    setPOccasion(prod.occasions[0] || 'anniversaire');
    setPImage(prod.images[0] || HERO_IMAGE);
    setShowProductForm(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Math.max(1000, Number(pPrice) || 25000);
    const numericPrev = pPrevPrice ? Number(pPrevPrice) : undefined;

    if (editingProduct) {
      updateProduct({
        ...editingProduct,
        name: pName.trim(),
        shortDescription: pShort.trim(),
        description: pDesc.trim() || pShort.trim(),
        price: numericPrice,
        previousPrice: numericPrev,
        tag: pTag.trim() || undefined,
        occasions: [pOccasion],
        images: [pImage.trim() || HERO_IMAGE],
      });
    } else {
      const newProd: Product = {
        id: `prod-${Date.now()}`,
        slug: `${slugify(pName)}-${Date.now().toString().slice(-4)}`,
        name: pName.trim(),
        shortDescription: pShort.trim(),
        description: pDesc.trim() || pShort.trim(),
        price: numericPrice,
        previousPrice: numericPrev,
        tag: pTag.trim() || undefined,
        occasions: [pOccasion],
        flowers: ['Roses fraîches', 'Feuillage de saison'],
        images: [pImage.trim() || HERO_IMAGE],
        sizes: [
          { label: 'Classique', stemCount: '15 tiges', priceDelta: 0 },
          { label: 'Généreux', stemCount: '24 tiges', priceDelta: 10000 },
          { label: 'Prestige', stemCount: '36 tiges', priceDelta: 20000 },
        ],
        featured: true,
        inStock: true,
        deliveryNote: 'Livré hydraté sous 3h à Cotonou.',
      };
      addProduct(newProd);
    }
    setShowProductForm(false);
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;
    const newCat: OccasionCategory = {
      id: `occ-${Date.now()}`,
      slug: slugify(catName) as OccasionSlug,
      name: catName.trim(),
      subtitle: catSubtitle.trim() || 'Collection florale',
      description: catDesc.trim() || 'Bouquets préparés pour cette occasion.',
      image: HERO_IMAGE,
      active: true,
    };
    addCategory(newCat);
    setCatName('');
    setCatSubtitle('');
    setCatDesc('');
  };

  const handleAddCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!campCode.trim() || !campTitle.trim()) return;
    addCampaign({
      code: campCode.trim().toUpperCase(),
      title: campTitle.trim(),
      description: `Remise de ${campPct}% sur le catalogue FLORÉA.`,
      discountPercent: Math.min(50, Math.max(5, Number(campPct) || 10)),
      active: true,
      validUntil: '2026-12-31',
    });
    setCampCode('');
    setCampTitle('');
  };

  const navItems: { key: AdminTab; label: string; icon: React.ReactNode }[] = [
    { key: 'overview', label: 'Vue d’ensemble', icon: <BarChart3 className="w-4 h-4" /> },
    { key: 'products', label: 'Produits', icon: <ShoppingBag className="w-4 h-4" /> },
    { key: 'categories', label: 'Catégories', icon: <FolderTree className="w-4 h-4" /> },
    { key: 'orders', label: 'Commandes', icon: <PackageCheck className="w-4 h-4" /> },
    { key: 'deliveries', label: 'Livraisons', icon: <Truck className="w-4 h-4" /> },
    { key: 'campaigns', label: 'Campagnes promo', icon: <Megaphone className="w-4 h-4" /> },
    { key: 'customers', label: 'Clients', icon: <Users className="w-4 h-4" /> },
  ];

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      {/* Top Bar */}
      <div className="border-b border-[#34483D]/12 pb-5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C83E68]">
            Tableau de Bord Marchand · Données de Démonstration
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#542A3A] mt-1">
            Administration FLORÉA
          </h1>
        </div>
        <button
          type="button"
          onClick={() => navigate('/bouquets')}
          className="h-10 px-4 border border-[#34483D]/25 bg-white text-xs font-semibold text-[#34483D] hover:text-[#C83E68] rounded-md cursor-pointer self-start sm:self-auto"
        >
          Voir la boutique publique →
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Sidebar */}
        <aside className="lg:col-span-3 bg-white border border-[#34483D]/10 rounded-md p-2 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`w-full px-3.5 py-2.5 rounded text-sm font-medium flex items-center gap-2.5 transition-colors cursor-pointer ${
                tab === item.key
                  ? 'bg-[#34483D] text-white'
                  : 'text-[#34483D] hover:bg-[#FFF8F1]'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </aside>

        {/* Main Admin Workspace */}
        <div className="lg:col-span-9 space-y-6">
          {/* OVERVIEW */}
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border border-[#34483D]/10 rounded-md p-5">
                  <p className="text-xs text-[#34483D]/65 font-semibold uppercase tracking-[0.08em]">
                    Chiffre d’affaires (démo)
                  </p>
                  <p className="font-serif text-2xl font-bold text-[#542A3A] tabular-nums mt-2">
                    {formatFCFA(demoRevenue)}
                  </p>
                </div>
                <div className="bg-white border border-[#34483D]/10 rounded-md p-5">
                  <p className="text-xs text-[#34483D]/65 font-semibold uppercase tracking-[0.08em]">
                    Commandes totales
                  </p>
                  <p className="font-serif text-2xl font-bold text-[#542A3A] tabular-nums mt-2">
                    {orders.length}
                  </p>
                </div>
                <div className="bg-white border border-[#34483D]/10 rounded-md p-5">
                  <p className="text-xs text-[#34483D]/65 font-semibold uppercase tracking-[0.08em]">
                    Bouquets actifs
                  </p>
                  <p className="font-serif text-2xl font-bold text-[#542A3A] tabular-nums mt-2">
                    {products.length}
                  </p>
                </div>
                <div className="bg-white border border-[#34483D]/10 rounded-md p-5">
                  <p className="text-xs text-[#34483D]/65 font-semibold uppercase tracking-[0.08em]">
                    Clients enregistrés
                  </p>
                  <p className="font-serif text-2xl font-bold text-[#542A3A] tabular-nums mt-2">
                    {adminCustomers.length}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white border border-[#34483D]/10 rounded-md p-5">
                  <h2 className="font-serif text-lg font-semibold text-[#542A3A] mb-4">
                    Commandes récentes
                  </h2>
                  <div className="divide-y divide-[#34483D]/10 text-sm">
                    {orders.slice(0, 5).map((ord) => (
                      <div
                        key={ord.id}
                        className="py-3 flex items-center justify-between gap-3"
                      >
                        <div>
                          <p className="font-semibold text-[#542A3A] tabular-nums">
                            {ord.orderNumber} · {ord.delivery.customerName}
                          </p>
                          <p className="text-xs text-[#34483D]/70">
                            {ord.status} · {ord.delivery.deliveryDate}
                          </p>
                        </div>
                        <span className="font-semibold text-[#34483D] tabular-nums">
                          {formatFCFA(ord.total)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-[#34483D]/10 rounded-md p-5">
                  <h2 className="font-serif text-lg font-semibold text-[#542A3A] mb-4">
                    Bouquets populaires
                  </h2>
                  <div className="divide-y divide-[#34483D]/10 text-sm">
                    {popularProducts.map((p) => (
                      <div
                        key={p.id}
                        className="py-2.5 flex items-center justify-between gap-3"
                      >
                        <span className="font-medium text-[#542A3A] truncate">
                          {p.name}
                        </span>
                        <span className="text-xs font-semibold text-[#34483D] tabular-nums shrink-0">
                          {formatFCFA(p.price)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PRODUCTS CRUD */}
          {tab === 'products' && (
            <div className="bg-white border border-[#34483D]/10 rounded-md p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-serif text-xl font-semibold text-[#542A3A]">
                  Gestion du catalogue ({products.length})
                </h2>
                <button
                  type="button"
                  onClick={openNewProductForm}
                  className="h-10 px-4 bg-[#C83E68] hover:bg-[#b03259] text-white text-xs font-semibold rounded-md inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Ajouter un bouquet</span>
                </button>
              </div>

              {showProductForm && (
                <form
                  onSubmit={handleSaveProduct}
                  className="p-5 bg-[#FFF8F1] border border-[#34483D]/15 rounded-md space-y-4"
                >
                  <h3 className="font-serif text-lg font-semibold text-[#542A3A]">
                    {editingProduct ? `Modifier « ${editingProduct.name} »` : 'Nouveau bouquet'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={pName}
                      onChange={(e) => setPName(e.target.value)}
                      placeholder="Nom du bouquet"
                      className="h-10 px-3 bg-white border border-[#34483D]/20 rounded text-sm"
                    />
                    <select
                      value={pOccasion}
                      onChange={(e) => setPOccasion(e.target.value as OccasionSlug)}
                      className="h-10 px-3 bg-white border border-[#34483D]/20 rounded text-sm"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      required
                      min={1000}
                      value={pPrice}
                      onChange={(e) => setPPrice(e.target.value)}
                      placeholder="Prix en FCFA"
                      className="h-10 px-3 bg-white border border-[#34483D]/20 rounded text-sm tabular-nums"
                    />
                    <input
                      type="number"
                      value={pPrevPrice}
                      onChange={(e) => setPPrevPrice(e.target.value)}
                      placeholder="Ancien prix (optionnel)"
                      className="h-10 px-3 bg-white border border-[#34483D]/20 rounded text-sm tabular-nums"
                    />
                    <input
                      type="text"
                      value={pTag}
                      onChange={(e) => setPTag(e.target.value)}
                      placeholder="Mention courte (ex. Coup de cœur)"
                      className="h-10 px-3 bg-white border border-[#34483D]/20 rounded text-sm"
                    />
                    <input
                      type="text"
                      value={pImage}
                      onChange={(e) => setPImage(e.target.value)}
                      placeholder="Chemin image"
                      className="h-10 px-3 bg-white border border-[#34483D]/20 rounded text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    value={pShort}
                    onChange={(e) => setPShort(e.target.value)}
                    placeholder="Description courte"
                    className="w-full h-10 px-3 bg-white border border-[#34483D]/20 rounded text-sm"
                  />
                  <textarea
                    rows={2}
                    value={pDesc}
                    onChange={(e) => setPDesc(e.target.value)}
                    placeholder="Description détaillée..."
                    className="w-full p-3 bg-white border border-[#34483D]/20 rounded text-sm"
                  />
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="px-5 py-2 bg-[#34483D] text-white text-xs font-semibold rounded cursor-pointer"
                    >
                      Enregistrer
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowProductForm(false)}
                      className="px-4 py-2 text-xs text-[#34483D] cursor-pointer"
                    >
                      Annuler
                    </button>
                  </div>
                </form>
              )}

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#34483D]/15 text-xs uppercase text-[#34483D]/60">
                      <th className="py-3 pr-4">Bouquet</th>
                      <th className="py-3 px-4">Occasion</th>
                      <th className="py-3 px-4 text-right">Prix</th>
                      <th className="py-3 pl-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#34483D]/10">
                    {products.map((prod) => (
                      <tr key={prod.id} className="hover:bg-[#FFF8F1]/60">
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-9 rounded overflow-hidden shrink-0">
                              <FloralImage
                                src={prod.images[0]}
                                alt={prod.name}
                                aspectClass="w-12 h-9"
                              />
                            </div>
                            <span className="font-semibold text-[#542A3A]">
                              {prod.name}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-xs text-[#34483D]/80">
                          {prod.occasions.join(', ')}
                        </td>
                        <td className="py-3 px-4 text-right font-semibold tabular-nums">
                          {formatFCFA(prod.price)}
                        </td>
                        <td className="py-3 pl-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => openEditProductForm(prod)}
                            aria-label={`Modifier ${prod.name}`}
                            className="p-1.5 text-[#34483D] hover:text-[#C83E68] cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteProduct(prod.id)}
                            aria-label={`Supprimer ${prod.name}`}
                            className="p-1.5 text-[#34483D]/60 hover:text-[#C83E68] cursor-pointer ml-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* CATEGORIES */}
          {tab === 'categories' && (
            <div className="bg-white border border-[#34483D]/10 rounded-md p-6 space-y-6">
              <h2 className="font-serif text-xl font-semibold text-[#542A3A]">
                Catégories &amp; occasions
              </h2>

              <form
                onSubmit={handleAddCategory}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-4 bg-[#FFF8F1] border border-[#34483D]/10 rounded-md"
              >
                <input
                  type="text"
                  required
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  placeholder="Nom de la catégorie"
                  className="sm:col-span-3 h-10 px-3 bg-white border border-[#34483D]/20 rounded text-sm"
                />
                <input
                  type="text"
                  value={catSubtitle}
                  onChange={(e) => setCatSubtitle(e.target.value)}
                  placeholder="Sous-titre"
                  className="sm:col-span-3 h-10 px-3 bg-white border border-[#34483D]/20 rounded text-sm"
                />
                <input
                  type="text"
                  value={catDesc}
                  onChange={(e) => setCatDesc(e.target.value)}
                  placeholder="Description courte"
                  className="sm:col-span-4 h-10 px-3 bg-white border border-[#34483D]/20 rounded text-sm"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 h-10 px-4 bg-[#34483D] text-white text-xs font-semibold rounded cursor-pointer"
                >
                  Ajouter
                </button>
              </form>

              <div className="divide-y divide-[#34483D]/10">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-semibold text-[#542A3A]">
                        {cat.name}{' '}
                        <span className="text-xs font-normal text-[#34483D]/65">
                          · {cat.subtitle}
                        </span>
                      </p>
                      <p className="text-xs text-[#34483D]/75 mt-0.5">
                        {cat.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateCategory({ ...cat, active: !cat.active })}
                        className={`px-3 py-1 text-xs font-semibold rounded border cursor-pointer ${
                          cat.active
                            ? 'border-[#34483D]/25 text-[#34483D]'
                            : 'border-[#C83E68]/30 text-[#C83E68]'
                        }`}
                      >
                        {cat.active ? 'Active' : 'Masquée'}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCategory(cat.id)}
                        aria-label={`Supprimer ${cat.name}`}
                        className="p-1.5 text-[#34483D]/50 hover:text-[#C83E68] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ORDERS */}
          {tab === 'orders' && (
            <div className="bg-white border border-[#34483D]/10 rounded-md p-6 space-y-5">
              <h2 className="font-serif text-xl font-semibold text-[#542A3A]">
                Gestion des commandes ({orders.length})
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#34483D]/15 text-xs uppercase text-[#34483D]/60">
                      <th className="py-3 pr-3">Référence</th>
                      <th className="py-3 px-3">Client / Destinataire</th>
                      <th className="py-3 px-3">Date</th>
                      <th className="py-3 px-3 text-right">Total</th>
                      <th className="py-3 pl-3">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#34483D]/10">
                    {orders.map((ord) => (
                      <tr key={ord.id}>
                        <td className="py-3 pr-3 font-semibold text-[#542A3A] tabular-nums whitespace-nowrap">
                          {ord.orderNumber}
                        </td>
                        <td className="py-3 px-3">
                          <p className="font-medium text-[#34483D]">
                            {ord.delivery.customerName}
                          </p>
                          <p className="text-xs text-[#34483D]/65">
                            Pour : {ord.delivery.recipientName}
                          </p>
                        </td>
                        <td className="py-3 px-3 text-xs text-[#34483D]/75 whitespace-nowrap">
                          {formatDateFr(ord.createdAt)}
                        </td>
                        <td className="py-3 px-3 text-right font-semibold tabular-nums whitespace-nowrap">
                          {formatFCFA(ord.total)}
                        </td>
                        <td className="py-3 pl-3">
                          <select
                            aria-label={`Statut de ${ord.orderNumber}`}
                            value={ord.status}
                            onChange={(e) =>
                              updateOrderStatus(ord.id, e.target.value as OrderStatus)
                            }
                            className="h-9 px-2.5 bg-[#FFF8F1] border border-[#34483D]/20 rounded text-xs font-semibold text-[#542A3A]"
                          >
                            {ORDER_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* DELIVERIES */}
          {tab === 'deliveries' && (
            <div className="bg-white border border-[#34483D]/10 rounded-md p-6 space-y-5">
              <h2 className="font-serif text-xl font-semibold text-[#542A3A]">
                Planning des livraisons (Cotonou &amp; Bénin)
              </h2>

              <div className="space-y-4">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="border border-[#34483D]/12 rounded-md p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1 text-sm">
                      <p className="font-semibold text-[#542A3A] tabular-nums">
                        {ord.orderNumber} · {ord.delivery.recipientName}
                      </p>
                      <p className="text-xs text-[#34483D]/80">
                        {ord.delivery.address} ({ord.delivery.zoneLabel})
                      </p>
                      <p className="text-xs text-[#34483D]/70 tabular-nums">
                        Tél : {ord.delivery.phone} · Prévu le {ord.delivery.deliveryDate} (
                        {ord.delivery.preferredTime})
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <input
                        type="date"
                        value={ord.delivery.deliveryDate}
                        onChange={(e) =>
                          updateOrderDelivery(ord.id, { deliveryDate: e.target.value })
                        }
                        className="h-9 px-2.5 bg-[#FFF8F1] border border-[#34483D]/20 rounded text-xs tabular-nums"
                      />
                      <span className="text-xs font-semibold text-[#C83E68]">
                        {ord.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CAMPAIGNS */}
          {tab === 'campaigns' && (
            <div className="bg-white border border-[#34483D]/10 rounded-md p-6 space-y-6">
              <h2 className="font-serif text-xl font-semibold text-[#542A3A]">
                Campagnes promotionnelles
              </h2>

              <form
                onSubmit={handleAddCampaign}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-4 bg-[#FFF8F1] border border-[#34483D]/10 rounded-md"
              >
                <input
                  type="text"
                  required
                  value={campCode}
                  onChange={(e) => setCampCode(e.target.value)}
                  placeholder="Code (ex. PRINTEMPS15)"
                  className="sm:col-span-3 h-10 px-3 bg-white border border-[#34483D]/20 rounded text-sm uppercase"
                />
                <input
                  type="text"
                  required
                  value={campTitle}
                  onChange={(e) => setCampTitle(e.target.value)}
                  placeholder="Intitulé de la campagne"
                  className="sm:col-span-5 h-10 px-3 bg-white border border-[#34483D]/20 rounded text-sm"
                />
                <input
                  type="number"
                  min={5}
                  max={50}
                  value={campPct}
                  onChange={(e) => setCampPct(e.target.value)}
                  placeholder="% remise"
                  className="sm:col-span-2 h-10 px-3 bg-white border border-[#34483D]/20 rounded text-sm tabular-nums"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 h-10 px-4 bg-[#C83E68] text-white text-xs font-semibold rounded cursor-pointer"
                >
                  Créer
                </button>
              </form>

              <div className="divide-y divide-[#34483D]/10">
                {campaigns.map((camp) => (
                  <div
                    key={camp.id}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-semibold text-[#542A3A]">
                        {camp.code} — {camp.title} (-{camp.discountPercent} %)
                      </p>
                      <p className="text-xs text-[#34483D]/70 mt-0.5">
                        {camp.description} · Valide jusqu’au {camp.validUntil}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleCampaign(camp.id)}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded border cursor-pointer ${
                        camp.active
                          ? 'bg-[#34483D] text-white border-[#34483D]'
                          : 'bg-white text-[#34483D] border-[#34483D]/25'
                      }`}
                    >
                      {camp.active ? 'Active' : 'Inactive'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CUSTOMERS */}
          {tab === 'customers' && (
            <div className="bg-white border border-[#34483D]/10 rounded-md p-6 space-y-5">
              <h2 className="font-serif text-xl font-semibold text-[#542A3A]">
                Répertoire clients (Démonstration)
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#34483D]/15 text-xs uppercase text-[#34483D]/60">
                      <th className="py-3 pr-3">Client</th>
                      <th className="py-3 px-3">Téléphone</th>
                      <th className="py-3 px-3">Ville</th>
                      <th className="py-3 px-3 text-right">Commandes</th>
                      <th className="py-3 pl-3 text-right">Total démo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#34483D]/10">
                    {adminCustomers.map((c) => (
                      <tr key={c.id}>
                        <td className="py-3 pr-3">
                          <p className="font-semibold text-[#542A3A]">{c.name}</p>
                          <p className="text-xs text-[#34483D]/65">{c.email}</p>
                        </td>
                        <td className="py-3 px-3 text-xs tabular-nums">{c.phone}</td>
                        <td className="py-3 px-3 text-xs">{c.city}</td>
                        <td className="py-3 px-3 text-right tabular-nums">
                          {c.ordersCount}
                        </td>
                        <td className="py-3 pl-3 text-right font-semibold tabular-nums">
                          {formatFCFA(c.totalSpent)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
