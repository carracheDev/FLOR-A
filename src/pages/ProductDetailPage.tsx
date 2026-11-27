import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Heart, Minus, Plus, ShieldCheck, Truck } from 'lucide-react';
import { ProductCard } from '../components/product/ProductCard';
import { FloralImage } from '../components/ui/FloralImage';
import { useStore } from '../context/StoreContext';
import { formatFCFA } from '../utils/format';

interface ProductDetailPageProps {
  slug: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug }) => {
  const { products, navigate, addToCart, wishlistIds, toggleWishlist } = useStore();

  const product = useMemo(
    () => products.find((p) => p.slug === slug),
    [products, slug]
  );

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [personalMessage, setPersonalMessage] = useState('');
  const [flowerPreference, setFlowerPreference] = useState('Harmonie originale de l’atelier');

  useEffect(() => {
    setActiveImgIdx(0);
    setSelectedSizeIdx(0);
    setQuantity(1);
    setPersonalMessage('');
    setFlowerPreference('Harmonie originale de l’atelier');
  }, [slug]);

  if (!product) {
    return (
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#542A3A]">
          Bouquet introuvable
        </h1>
        <p className="text-sm text-[#34483D]/75 mt-2 mb-6">
          Ce bouquet n’est plus disponible ou son lien a changé.
        </p>
        <button
          type="button"
          onClick={() => navigate('/bouquets')}
          className="px-6 py-3 bg-[#C83E68] text-white text-sm font-semibold rounded-md cursor-pointer"
        >
          Retourner au catalogue
        </button>
      </div>
    );
  }

  const activeSize = product.sizes[selectedSizeIdx] || product.sizes[0];
  const unitPrice = product.price + (activeSize?.priceDelta || 0);
  const isWishlisted = wishlistIds.includes(product.id);

  const relatedProducts = useMemo(() => {
    return products
      .filter(
        (p) =>
          p.id !== product.id &&
          p.occasions.some((occ) => product.occasions.includes(occ))
      )
      .slice(0, 3);
  }, [products, product]);

  const handleAdd = () => {
    const trimmedMsg = personalMessage.trim();
    const noteSuffix =
      product.customizableFlowers && flowerPreference !== 'Harmonie originale de l’atelier'
        ? `[Fleurs : ${flowerPreference}] ${trimmedMsg}`.trim()
        : trimmedMsg;

    addToCart({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: product.images[0],
      size: activeSize ? `${activeSize.label} (${activeSize.stemCount})` : 'Classique',
      unitPrice,
      quantity,
      message: noteSuffix || undefined,
    });
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      {/* Breadcrumb */}
      <button
        type="button"
        onClick={() => navigate('/bouquets')}
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#34483D]/70 hover:text-[#C83E68] mb-8 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Retour aux bouquets</span>
      </button>

      {/* Main Split Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Sticky Gallery Left */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
          <div className="rounded-md overflow-hidden border border-[#34483D]/10 bg-white">
            <FloralImage
              src={product.images[activeImgIdx] || product.images[0]}
              alt={product.name}
              aspectClass="aspect-[4/3]"
            />
          </div>

          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImgIdx(idx)}
                  className={`rounded overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImgIdx === idx
                      ? 'border-[#C83E68]'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <FloralImage
                    src={img}
                    alt={`${product.name} vue ${idx + 1}`}
                    aspectClass="aspect-[4/3]"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Contiguous Purchase Module Right */}
        <div className="lg:col-span-6 bg-white border border-[#34483D]/10 rounded-md p-6 sm:p-8 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#A8B99A] mb-2">
              <span>{product.tag || 'Création FLORÉA'}</span>
              <span aria-hidden="true">·</span>
              <span className={product.inStock ? 'text-[#34483D]' : 'text-[#C83E68]'}>
                {product.inStock ? 'Disponible aujourd’hui' : 'En réapprovisionnement'}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#542A3A]">
              {product.name}
            </h1>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-2xl font-bold text-[#542A3A] tabular-nums">
                {formatFCFA(unitPrice)}
              </span>
              {product.previousPrice && selectedSizeIdx === 0 && (
                <span className="text-base text-[#34483D]/45 line-through tabular-nums">
                  {formatFCFA(product.previousPrice)}
                </span>
              )}
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#34483D]/85 leading-relaxed">
            {product.description}
          </p>

          {/* Botanical Composition */}
          <div className="pt-4 border-t border-[#34483D]/10">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#34483D]/60 mb-2.5">
              Composition florale
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-[#34483D]">
              {product.flowers.map((fl) => (
                <span key={fl} className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#A8B99A]" />
                  <span>{fl}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="pt-4 border-t border-[#34483D]/10">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#34483D]/60 mb-3">
              Taille du bouquet
            </p>
            <div className="grid grid-cols-3 gap-2.5">
              {product.sizes.map((sz, idx) => {
                const active = selectedSizeIdx === idx;
                return (
                  <button
                    key={sz.label}
                    type="button"
                    onClick={() => setSelectedSizeIdx(idx)}
                    className={`p-3 rounded-md border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#C83E68] bg-[#C83E68]/5'
                        : 'border-[#34483D]/15 hover:border-[#34483D]/40 bg-[#FFF8F1]/50'
                    }`}
                  >
                    <p
                      className={`text-sm font-semibold ${
                        active ? 'text-[#C83E68]' : 'text-[#542A3A]'
                      }`}
                    >
                      {sz.label}
                    </p>
                    <p className="text-[11px] text-[#34483D]/70 mt-0.5">{sz.stemCount}</p>
                    <p className="text-xs font-semibold text-[#34483D] tabular-nums mt-1.5">
                      {formatFCFA(product.price + sz.priceDelta)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Flower Preference */}
          {product.customizableFlowers && (
            <div>
              <label
                htmlFor="flower-pref"
                className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#34483D]/60 mb-2"
              >
                Nuance florale souhaitée
              </label>
              <select
                id="flower-pref"
                value={flowerPreference}
                onChange={(e) => setFlowerPreference(e.target.value)}
                className="w-full h-11 px-3.5 bg-[#FFF8F1] border border-[#34483D]/15 rounded-md text-sm text-[#34483D] focus:outline-none focus:border-[#C83E68]"
              >
                <option value="Harmonie originale de l’atelier">
                  Harmonie originale de l’atelier
                </option>
                <option value="Dominante rose framboise & pivoines">
                  Dominante rose framboise &amp; pivoines
                </option>
                <option value="Accent crème & feuillage sauge">
                  Accent crème &amp; feuillage sauge
                </option>
                <option value="Plus de feuillage eucalyptus">
                  Plus de feuillage eucalyptus
                </option>
              </select>
            </div>
          )}

          {/* Personal Message Card */}
          <div>
            <label
              htmlFor="pdp-message"
              className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#34483D]/60 mb-2"
            >
              Carte message personnelle (offerte)
            </label>
            <textarea
              id="pdp-message"
              rows={2}
              maxLength={220}
              value={personalMessage}
              onChange={(e) => setPersonalMessage(e.target.value)}
              placeholder="Rédigez le mot doux qui accompagnera votre bouquet..."
              className="w-full px-3.5 py-2.5 bg-[#FFF8F1] border border-[#34483D]/15 rounded-md text-sm text-[#34483D] placeholder:text-[#34483D]/45 focus:outline-none focus:border-[#C83E68]"
            />
          </div>

          {/* Quantity + Add to Cart */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="h-12 inline-flex items-center justify-between border border-[#34483D]/20 rounded-md px-2 bg-[#FFF8F1] sm:w-36 shrink-0">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Diminuer la quantité"
                className="w-9 h-9 inline-flex items-center justify-center text-[#34483D] hover:text-[#C83E68] cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-bold tabular-nums text-[#542A3A]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Augmenter la quantité"
                className="w-9 h-9 inline-flex items-center justify-center text-[#34483D] hover:text-[#C83E68] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={!product.inStock}
              onClick={handleAdd}
              className="flex-1 h-12 px-6 bg-[#C83E68] hover:bg-[#b03259] disabled:bg-[#34483D]/30 text-white text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              {product.inStock
                ? `Ajouter au panier — ${formatFCFA(unitPrice * quantity)}`
                : 'Momentanément indisponible'}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Ajouter aux favoris"
              className={`h-12 w-12 shrink-0 inline-flex items-center justify-center rounded-md border transition-colors cursor-pointer ${
                isWishlisted
                  ? 'border-[#C83E68] bg-[#C83E68]/10 text-[#C83E68]'
                  : 'border-[#34483D]/20 text-[#34483D] hover:border-[#C83E68] hover:text-[#C83E68]'
              }`}
            >
              <Heart className="w-5 h-5" fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Delivery Info */}
          <div className="pt-5 border-t border-[#34483D]/10 space-y-2.5 text-xs text-[#34483D]/80">
            <div className="flex items-start gap-2.5">
              <Truck className="w-4 h-4 text-[#34483D] shrink-0 mt-0.5" />
              <span>{product.deliveryNote}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#A8B99A] shrink-0 mt-0.5" />
              <span>
                Livraison offerte à Cotonou dès 45 000 FCFA d’achat · Commande directe ou via WhatsApp.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-14 border-t border-[#34483D]/12">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#542A3A] mb-8">
            Vous aimerez également
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
