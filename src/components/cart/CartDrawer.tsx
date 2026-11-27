import React, { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { FREE_DELIVERY_THRESHOLD } from '../../data/mockData';
import { formatFCFA } from '../../utils/format';
import { FloralImage } from '../ui/FloralImage';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    cartSubtotal,
    navigate,
  } = useStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) setIsCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal);
  const progressPct = Math.min(100, Math.round((cartSubtotal / FREE_DELIVERY_THRESHOLD) * 100));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Votre panier"
    >
      <div
        className="fixed inset-0 bg-[#34483D]/45 backdrop-blur-[2px] transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <aside className="relative z-10 w-full max-w-md bg-[#FFF8F1] h-full flex flex-col border-l border-[#34483D]/15 shadow-2xl">
        {/* Drawer Header */}
        <div className="px-6 py-5 bg-white border-b border-[#34483D]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C83E68]" />
            <h2 className="font-serif text-xl font-semibold text-[#542A3A]">
              Votre panier
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Fermer le panier"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#34483D] hover:bg-[#FFF8F1] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {cart.length > 0 && (
          <div className="px-6 py-3.5 bg-white/70 border-b border-[#34483D]/10">
            <p className="text-xs text-[#34483D] mb-2">
              {remainingForFree === 0 ? (
                <span className="font-semibold text-[#34483D]">
                  Livraison offerte à Cotonou débloquée
                </span>
              ) : (
                <>
                  Plus que{' '}
                  <span className="font-semibold text-[#C83E68] tabular-nums">
                    {formatFCFA(remainingForFree)}
                  </span>{' '}
                  pour bénéficier de la livraison offerte à Cotonou.
                </>
              )}
            </p>
            <div className="h-1.5 w-full bg-[#34483D]/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#A8B99A] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="w-14 h-14 rounded-full bg-white border border-[#34483D]/10 flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-[#A8B99A]" />
              </div>
              <p className="font-serif text-lg font-semibold text-[#542A3A] mb-1">
                Votre panier est vide
              </p>
              <p className="text-sm text-[#34483D]/75 mb-6 max-w-xs">
                Explorez nos bouquets signature ou composez une création unique dans notre atelier sur mesure.
              </p>
              <div className="flex flex-col gap-2.5 w-full max-w-xs">
                <button
                  type="button"
                  onClick={() => navigate('/bouquets')}
                  className="w-full py-2.5 px-4 bg-[#C83E68] hover:bg-[#b03259] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
                >
                  Découvrir nos bouquets
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/personnalisation')}
                  className="w-full py-2.5 px-4 border border-[#34483D]/25 text-[#34483D] hover:bg-white text-sm font-medium rounded-md transition-colors cursor-pointer"
                >
                  Composer mon bouquet
                </button>
              </div>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-[#34483D]/10 rounded-md p-3.5 flex gap-3.5"
              >
                <div className="w-20 h-20 shrink-0 rounded overflow-hidden">
                  <FloralImage src={item.image} alt={item.name} aspectClass="w-20 h-20" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        item.slug.startsWith('sur-mesure')
                          ? navigate('/personnalisation')
                          : navigate(`/produit/${item.slug}`)
                      }
                      className="font-serif text-base font-semibold text-[#542A3A] hover:text-[#C83E68] text-left truncate cursor-pointer"
                    >
                      {item.name}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Retirer ${item.name}`}
                      className="text-[#34483D]/45 hover:text-[#C83E68] p-1 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-[#34483D]/70 mt-0.5">
                    Format : {item.size}
                  </p>

                  {item.customDetails && (
                    <p className="text-[11px] text-[#34483D]/70 mt-1 line-clamp-2">
                      {item.customDetails.wrapping} · Ruban {item.customDetails.ribbon}
                    </p>
                  )}

                  {item.message && (
                    <p className="text-[11px] italic text-[#542A3A]/80 mt-1 truncate">
                      « {item.message} »
                    </p>
                  )}

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center border border-[#34483D]/15 rounded bg-[#FFF8F1]">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, item.quantity - 1)}
                        aria-label="Diminuer la quantité"
                        className="w-7 h-7 inline-flex items-center justify-center text-[#34483D] hover:text-[#C83E68] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 text-center text-xs font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, item.quantity + 1)}
                        aria-label="Augmenter la quantité"
                        className="w-7 h-7 inline-flex items-center justify-center text-[#34483D] hover:text-[#C83E68] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="text-sm font-semibold text-[#542A3A] tabular-nums">
                      {formatFCFA(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals */}
        {cart.length > 0 && (
          <div className="p-6 bg-white border-t border-[#34483D]/10 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#34483D]/80">
                <span>Sous-total</span>
                <span className="font-semibold text-[#542A3A] tabular-nums">
                  {formatFCFA(cartSubtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#34483D]/65">
                <span>Frais de livraison (démonstration)</span>
                <span>Calculés à l’étape suivante</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <button
                type="button"
                onClick={() => navigate('/commande')}
                className="w-full py-3 px-4 bg-[#C83E68] hover:bg-[#b03259] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
              >
                Passer à la livraison
              </button>
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/panier')}
                  className="flex-1 py-2.5 px-3 border border-[#34483D]/20 text-[#34483D] hover:bg-[#FFF8F1] text-xs font-semibold rounded-md transition-colors cursor-pointer"
                >
                  Voir le panier détaillé
                </button>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="flex-1 py-2.5 px-3 text-[#542A3A] hover:underline text-xs font-medium cursor-pointer"
                >
                  Continuer mes achats
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
