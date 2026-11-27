import React, { useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import { FloralImage } from '../components/ui/FloralImage';
import { useStore } from '../context/StoreContext';
import { DELIVERY_ZONES, FREE_DELIVERY_THRESHOLD } from '../data/mockData';
import { formatFCFA } from '../utils/format';

export const CartPage: React.FC = () => {
  const {
    cart,
    updateCartQty,
    removeFromCart,
    cartSubtotal,
    navigate,
    campaigns,
    appliedPromoCode,
    applyPromoCode,
    clearPromoCode,
  } = useStore();

  const [selectedZoneId, setSelectedZoneId] = useState(DELIVERY_ZONES[0].id);
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);

  const selectedZone =
    DELIVERY_ZONES.find((z) => z.id === selectedZoneId) || DELIVERY_ZONES[0];

  const activeCampaign = campaigns.find(
    (c) => c.code === appliedPromoCode && c.active
  );
  const discount = activeCampaign
    ? Math.round((cartSubtotal * activeCampaign.discountPercent) / 100)
    : 0;
  const deliveryFee =
    cartSubtotal === 0 || cartSubtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : selectedZone.fee;
  const total = Math.max(0, cartSubtotal - discount + deliveryFee);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res.message);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-lg mx-auto bg-white border border-[#34483D]/10 rounded-md p-10 text-center">
          <ShoppingBag className="w-10 h-10 text-[#A8B99A] mx-auto mb-4" />
          <h1 className="font-serif text-3xl font-semibold text-[#542A3A]">
            Votre panier est vide
          </h1>
          <p className="text-sm text-[#34483D]/75 mt-2 mb-7">
            Parcourez nos créations saisonnières ou imaginez votre propre bouquet dans notre atelier sur mesure.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={() => navigate('/bouquets')}
              className="px-6 py-3 bg-[#C83E68] hover:bg-[#b03259] text-white text-sm font-semibold rounded-md cursor-pointer"
            >
              Découvrir nos bouquets
            </button>
            <button
              type="button"
              onClick={() => navigate('/personnalisation')}
              className="px-6 py-3 border border-[#34483D]/25 text-[#34483D] hover:bg-[#FFF8F1] text-sm font-semibold rounded-md cursor-pointer"
            >
              Composer mon bouquet
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="border-b border-[#34483D]/12 pb-6 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C83E68] mb-1.5">
            Récapitulatif
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#542A3A]">
            Votre panier floral
          </h1>
        </div>
        <button
          type="button"
          onClick={() => navigate('/bouquets')}
          className="text-sm font-semibold text-[#34483D] hover:text-[#C83E68] underline underline-offset-4 cursor-pointer self-start sm:self-auto"
        >
          Continuer mes achats
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Cart Items Table / List */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#34483D]/10 rounded-md p-4 sm:p-5 flex flex-col sm:flex-row gap-5"
            >
              <div className="w-full sm:w-32 shrink-0 rounded overflow-hidden">
                <FloralImage
                  src={item.image}
                  alt={item.name}
                  aspectClass="aspect-[4/3] sm:aspect-square"
                />
              </div>

              <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        item.slug.startsWith('sur-mesure')
                          ? navigate('/personnalisation')
                          : navigate(`/produit/${item.slug}`)
                      }
                      className="font-serif text-xl font-semibold text-[#542A3A] hover:text-[#C83E68] text-left cursor-pointer"
                    >
                      {item.name}
                    </button>
                    <p className="text-xs text-[#34483D]/70 mt-1">
                      Format sélectionné : <span className="font-medium text-[#34483D]">{item.size}</span>
                    </p>
                    {item.customDetails && (
                      <div className="mt-2 text-xs text-[#34483D]/75 space-y-0.5">
                        <p>
                          Fleurs :{' '}
                          {item.customDetails.flowers
                            .map((f) => `${f.quantity} ${f.name}`)
                            .join(', ')}
                        </p>
                        <p>
                          Habillage : {item.customDetails.wrapping} · Ruban :{' '}
                          {item.customDetails.ribbon}
                        </p>
                      </div>
                    )}
                    {item.message && (
                      <p className="mt-2 text-xs italic text-[#542A3A] bg-[#FFF8F1] px-3 py-1.5 rounded border border-[#34483D]/10 inline-block">
                        Mot : « {item.message} »
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Supprimer ${item.name}`}
                    className="text-[#34483D]/50 hover:text-[#C83E68] p-1.5 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="pt-3 border-t border-[#34483D]/10 flex items-center justify-between gap-4">
                  <div className="inline-flex items-center border border-[#34483D]/20 rounded-md bg-[#FFF8F1]">
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.id, item.quantity - 1)}
                      aria-label="Diminuer la quantité"
                      className="w-9 h-9 inline-flex items-center justify-center text-[#34483D] hover:text-[#C83E68] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center text-sm font-semibold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.id, item.quantity + 1)}
                      aria-label="Augmenter la quantité"
                      className="w-9 h-9 inline-flex items-center justify-center text-[#34483D] hover:text-[#C83E68] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="text-base font-bold text-[#542A3A] tabular-nums">
                      {formatFCFA(item.unitPrice * item.quantity)}
                    </p>
                    {item.quantity > 1 && (
                      <p className="text-[11px] text-[#34483D]/60 tabular-nums">
                        {formatFCFA(item.unitPrice)} / unité
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Card */}
        <aside className="lg:col-span-4 bg-white border border-[#34483D]/15 rounded-md p-6 space-y-5 lg:sticky lg:top-24">
          <h2 className="font-serif text-xl font-semibold text-[#542A3A]">
            Résumé de la commande
          </h2>

          {/* Delivery Estimator */}
          <div>
            <label
              htmlFor="cart-zone"
              className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#34483D]/65 mb-2"
            >
              Zone de livraison (estimation)
            </label>
            <select
              id="cart-zone"
              value={selectedZoneId}
              onChange={(e) => setSelectedZoneId(e.target.value)}
              className="w-full h-11 px-3 bg-[#FFF8F1] border border-[#34483D]/15 rounded-md text-xs sm:text-sm text-[#34483D] focus:outline-none focus:border-[#C83E68]"
            >
              {DELIVERY_ZONES.map((z) => (
                <option key={z.id} value={z.id}>
                  {z.label} ({formatFCFA(z.fee)})
                </option>
              ))}
            </select>
          </div>

          {/* Promo Code */}
          <form onSubmit={handleApplyPromo} className="space-y-2">
            <label
              htmlFor="cart-promo"
              className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#34483D]/65"
            >
              Code promotionnel (ex. FLOREA10)
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-[#34483D]/45 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="cart-promo"
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Code promo"
                  className="w-full h-10 pl-8 pr-3 bg-[#FFF8F1] border border-[#34483D]/15 rounded-md text-xs uppercase text-[#34483D] focus:outline-none focus:border-[#C83E68]"
                />
              </div>
              <button
                type="submit"
                className="h-10 px-4 bg-[#34483D] hover:bg-[#542A3A] text-white text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap"
              >
                Appliquer
              </button>
            </div>
            {promoFeedback && (
              <p className="text-xs text-[#C83E68] font-medium">{promoFeedback}</p>
            )}
            {activeCampaign && (
              <div className="flex items-center justify-between text-xs text-[#34483D] bg-[#A8B99A]/20 px-3 py-1.5 rounded">
                <span>
                  Code <strong>{activeCampaign.code}</strong> (-{activeCampaign.discountPercent} %)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    clearPromoCode();
                    setPromoFeedback(null);
                  }}
                  className="underline text-[#542A3A] cursor-pointer"
                >
                  Retirer
                </button>
              </div>
            )}
          </form>

          {/* Totals */}
          <div className="pt-4 border-t border-[#34483D]/10 space-y-2.5 text-sm">
            <div className="flex justify-between text-[#34483D]/80">
              <span>Sous-total</span>
              <span className="font-semibold text-[#542A3A] tabular-nums">
                {formatFCFA(cartSubtotal)}
              </span>
            </div>

            {discount > 0 && (
              <div className="flex justify-between text-[#C83E68]">
                <span>Remise ({activeCampaign?.code})</span>
                <span className="font-semibold tabular-nums">
                  -{formatFCFA(discount)}
                </span>
              </div>
            )}

            <div className="flex justify-between text-[#34483D]/80">
              <span>Livraison (démonstration)</span>
              <span className="font-semibold text-[#34483D] tabular-nums">
                {deliveryFee === 0 ? 'Offerte' : formatFCFA(deliveryFee)}
              </span>
            </div>

            <div className="pt-3 border-t border-[#34483D]/15 flex items-baseline justify-between">
              <span className="font-semibold text-[#542A3A]">Total estimé</span>
              <span className="font-serif text-2xl font-bold text-[#542A3A] tabular-nums">
                {formatFCFA(total)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/commande')}
            className="w-full h-12 px-6 bg-[#C83E68] hover:bg-[#b03259] text-white text-sm font-semibold rounded-md inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>Finaliser la livraison</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </aside>
      </div>
    </div>
  );
};
