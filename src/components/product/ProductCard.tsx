import React from 'react';
import { Heart, Plus } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Product } from '../../types';
import { formatFCFA } from '../../utils/format';
import { FloralImage } from '../ui/FloralImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigate, wishlistIds, toggleWishlist, addToCart } = useStore();
  const isWishlisted = wishlistIds.includes(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultSize = product.sizes[0]?.label || 'Classique';
    addToCart({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: product.images[0],
      size: defaultSize,
      unitPrice: product.price,
      quantity: 1,
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <article
      onClick={() => navigate(`/produit/${product.slug}`)}
      className="group bg-white border border-[#34483D]/10 rounded-md overflow-hidden flex flex-col cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
    >
      {/* Image Container (70% visual focus) */}
      <div className="relative overflow-hidden">
        <FloralImage
          src={product.images[0]}
          alt={product.name}
          aspectClass="aspect-[4/3]"
          className="group-hover:scale-[1.03] transition-transform duration-500"
        />

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={
            isWishlisted
              ? `Retirer ${product.name} des souhaits`
              : `Ajouter ${product.name} aux souhaits`
          }
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            isWishlisted
              ? 'bg-[#C83E68] text-white'
              : 'bg-white/90 text-[#34483D] hover:text-[#C83E68]'
          }`}
        >
          <Heart
            className="w-4 h-4"
            fill={isWishlisted ? 'currentColor' : 'none'}
            strokeWidth={1.75}
          />
        </button>

        {/* Quick Add Overlay Button */}
        {product.inStock && (
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Ajouter ${product.name} au panier`}
            className="absolute bottom-3 right-3 h-9 px-3.5 bg-[#34483D]/95 hover:bg-[#C83E68] text-white text-xs font-semibold rounded-md inline-flex items-center gap-1.5 opacity-95 lg:opacity-0 lg:group-hover:opacity-100 transition-all duration-200 cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Ajouter</span>
          </button>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          {/* Clean unboxed editorial kicker (no pill spam) */}
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#34483D]/60 mb-1.5">
            <span>{product.tag || 'Atelier FLORÉA'}</span>
            {product.previousPrice && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#C83E68]">Offre privilégiée</span>
              </>
            )}
          </div>

          <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#542A3A] group-hover:text-[#C83E68] transition-colors leading-snug">
            {product.name}
          </h3>

          <p className="text-xs sm:text-sm text-[#34483D]/75 mt-1.5 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-3 border-t border-[#34483D]/10 flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-[15px] font-bold text-[#542A3A] tabular-nums">
              {formatFCFA(product.price)}
            </span>
            {product.previousPrice && (
              <span className="text-xs text-[#34483D]/45 line-through tabular-nums">
                {formatFCFA(product.previousPrice)}
              </span>
            )}
          </div>
          <span className="text-xs font-medium text-[#34483D] group-hover:text-[#C83E68] transition-colors whitespace-nowrap">
            Découvrir →
          </span>
        </div>
      </div>
    </article>
  );
};
