import React, { useState, useEffect } from 'react';
import {
  Heart,
  Star,
  ShoppingBag,
  Check,
  Eye,
  X,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { WhatsAppButton } from './WhatsAppButton';
import { getResponsiveImageProps } from '../utils/images';
import { prefetchView } from '../utils/routeLoaders';

interface ProductCardProps {
  product: Product;
  headingLevel?: 'h2' | 'h3';
}

export const ProductCard: React.FC<ProductCardProps> = React.memo(({
  product,
  headingLevel = 'h3',
}) => {
  const {
    navigateTo,
    addToCart,
    toggleWishlist,
    isInWishlist,
    language,
    storeConfig,
  } = useStore();

  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [quickQty, setQuickQty] = useState(1);

  const isFavorited = isInWishlist(product.id);
  const activeVariant = product.variants[selectedSizeIndex] || product.variants[0];
  const anyVariantInStock = product.variants.some((v) => v.inStock);

  const discountPercent =
    activeVariant.originalPrice && activeVariant.originalPrice > activeVariant.price
      ? Math.round(
          ((activeVariant.originalPrice - activeVariant.price) / activeVariant.originalPrice) * 100
        )
      : null;

  useEffect(() => {
    if (!isQuickViewOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsQuickViewOpen(false);
    };

    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isQuickViewOpen]);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!activeVariant.inStock) return;
    addToCart(product, activeVariant, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  const handleCardClick = () => {
    navigateTo('product-detail', { slug: product.slug });
  };

  return (
    <>
      <article
        onClick={handleCardClick}
        onMouseEnter={() => prefetchView('product-detail')}
        onTouchStart={() => prefetchView('product-detail')}
        className="group relative h-full flex flex-col bg-[#FFFFFF] border border-[#E8E4DC] rounded-lg overflow-hidden shadow-[0_1px_3px_rgba(17,16,14,0.03)] hover:border-[#C4A568] hover:shadow-[0_8px_24px_rgba(17,16,14,0.06)] transition-all duration-300 motion-reduce:transition-none cursor-pointer"
      >
        {/* Product Image Section */}
        <div className="relative aspect-4/5 w-full bg-[#F7F4EE] overflow-hidden">
          <img
            {...getResponsiveImageProps(
              product.image,
              '(max-width: 639px) 46vw, (max-width: 1023px) 30vw, 260px'
            )}
            alt={`${product.name} – ${product.subtitle} (${product.fragranceFamily} Attar Oil)`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />

          {/* Top-Left Badge: BEST SELLER / NEW ARRIVAL / OUT OF STOCK */}
          <div className="absolute top-2.5 left-2.5 z-10 pointer-events-none">
            {!anyVariantInStock ? (
              <span className="inline-block px-2 py-0.5 rounded-sm text-[9px] font-semibold uppercase tracking-[0.12em] bg-[#11100E]/90 text-[#E8E4DC]">
                Out of Stock
              </span>
            ) : product.bestSeller ? (
              <span className="inline-block px-2 py-0.5 rounded-sm text-[9px] font-semibold uppercase tracking-[0.12em] bg-[#11100E]/90 text-[#FFFFFF] border border-[#C4A568]/50">
                {language === 'ur' ? 'بہترین انتخاب' : 'Best Seller'}
              </span>
            ) : product.isNewArrival ? (
              <span className="inline-block px-2 py-0.5 rounded-sm text-[9px] font-semibold uppercase tracking-[0.12em] bg-[#FFFFFF]/95 text-[#11100E] border border-[#E8E4DC]">
                {language === 'ur' ? 'نیا عطر' : 'New Arrival'}
              </span>
            ) : product.isDiscoverySet ? (
              <span className="inline-block px-2 py-0.5 rounded-sm text-[9px] font-semibold uppercase tracking-[0.12em] bg-[#11100E]/90 text-[#C4A568] border border-[#C4A568]/45">
                Discovery Set
              </span>
            ) : null}
          </div>

          {/* Top-Right Compact Controls: Wishlist & Quick View */}
          <div className="absolute top-2.5 right-2.5 z-10 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleWishlist(product.id);
              }}
              aria-label={isFavorited ? 'Remove from wishlist' : 'Save to wishlist'}
              className="w-8 h-8 rounded-full bg-[#FFFFFF]/90 backdrop-blur-[2px] border border-[#E8E4DC] text-[#222222] hover:bg-[#11100E] hover:text-[#FFFFFF] hover:border-[#11100E] transition-colors duration-200 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A568]"
            >
              <Heart
                className={`w-3.5 h-3.5 transition-colors ${
                  isFavorited ? 'fill-[#991B1B] text-[#991B1B]' : 'stroke-[1.75]'
                }`}
              />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setQuickQty(1);
                setIsQuickViewOpen(true);
              }}
              aria-label={`Quick view ${product.name}`}
              title="Quick View"
              className="w-8 h-8 rounded-full bg-[#FFFFFF]/90 backdrop-blur-[2px] border border-[#E8E4DC] text-[#222222] hover:bg-[#11100E] hover:text-[#FFFFFF] hover:border-[#11100E] transition-all duration-200 flex items-center justify-center cursor-pointer sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A568]"
            >
              <Eye className="w-3.5 h-3.5 stroke-[1.75]" />
            </button>
          </div>
        </div>

        {/* Product Content Body */}
        <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between gap-3">
          {/* 1. Category & Gender -> 2. Name -> 3. Description -> 4. Rating */}
          <div>
            <span className="block text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.15em] text-[#826325] truncate">
              {product.fragranceFamily} · {product.gender}
            </span>

            {headingLevel === 'h2' ? (
              <h2 className="mt-1 font-serif text-[15px] sm:text-[17px] font-semibold text-[#11100E] group-hover:text-[#7D5D22] transition-colors leading-snug line-clamp-1">
                <a
                  href={`/product/${product.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    navigateTo('product-detail', { slug: product.slug });
                  }}
                  className="hover:underline focus-visible:outline-none focus-visible:underline"
                >
                  {language === 'ur' ? product.nameUrdu : product.name}
                </a>
              </h2>
            ) : (
              <h3 className="mt-1 font-serif text-[15px] sm:text-[17px] font-semibold text-[#11100E] group-hover:text-[#7D5D22] transition-colors leading-snug line-clamp-1">
                <a
                  href={`/product/${product.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    navigateTo('product-detail', { slug: product.slug });
                  }}
                  className="hover:underline focus-visible:outline-none focus-visible:underline"
                >
                  {language === 'ur' ? product.nameUrdu : product.name}
                </a>
              </h3>
            )}

            <p className="mt-0.5 text-[11px] sm:text-xs text-[#666666] leading-snug line-clamp-1">
              {product.subtitle}
            </p>

            <div className="mt-1.5 flex items-center gap-1 text-[11px] tabular-nums">
              <Star
                className="w-3 h-3 fill-[#C4A568] text-[#C4A568] shrink-0"
                aria-hidden="true"
              />
              <span className="font-semibold text-[#222222]">{product.rating.toFixed(1)}</span>
              <span className="text-[#666666]">({product.reviewCount})</span>
            </div>
          </div>

          {/* Fragrance Size Selector */}
          {product.variants.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className={`grid gap-1 sm:gap-1.5 ${
                product.variants.length === 2
                  ? 'grid-cols-2'
                  : product.variants.length === 3
                  ? 'grid-cols-3'
                  : 'grid-cols-4'
              }`}
            >
              {product.variants.map((variant, idx) => {
                const isSelected = selectedSizeIndex === idx;
                return (
                  <button
                    key={`${product.id}-${variant.size}-${idx}`}
                    type="button"
                    onClick={() => setSelectedSizeIndex(idx)}
                    className={`min-h-[30px] sm:min-h-[32px] px-0.5 sm:px-1.5 py-1 text-[10px] sm:text-[10.5px] font-medium rounded-sm border transition-colors whitespace-nowrap truncate text-center cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C4A568] ${
                      isSelected
                        ? 'bg-[#11100E] text-[#FFFFFF] border-[#11100E] font-semibold'
                        : variant.inStock
                        ? 'bg-[#FAF9F6] text-[#222222] border-[#E8E4DC] hover:border-[#C4A568]'
                        : 'bg-[#F5F4F1] text-[#A39E96] border-[#E8E4DC] line-through'
                    }`}
                  >
                    {variant.size}
                  </button>
                );
              })}
            </div>
          )}

          {/* Price, Discount, Stock Status & Add to Cart */}
          <div className="mt-auto pt-2.5 border-t border-[#E8E4DC] space-y-2.5">
            <div className="space-y-1">
              {/* Price + Original Price + Discount Badge */}
              <div className="flex items-center justify-between gap-1.5">
                <div className="flex items-baseline gap-1.5 min-w-0 flex-wrap">
                  <span className="font-sans text-[14.5px] sm:text-base font-bold text-[#11100E] tabular-nums whitespace-nowrap">
                    {storeConfig.currencySymbol} {activeVariant.price.toLocaleString()}
                  </span>
                  {activeVariant.originalPrice &&
                    activeVariant.originalPrice > activeVariant.price && (
                      <span className="text-[10.5px] sm:text-[11px] text-[#777777] line-through tabular-nums whitespace-nowrap">
                        {storeConfig.currencySymbol} {activeVariant.originalPrice.toLocaleString()}
                      </span>
                    )}
                </div>

                {discountPercent && (
                  <span className="shrink-0 px-1.5 py-0.5 rounded-sm bg-[#FAF5EB] text-[#8F6D2C] border border-[#C4A568]/40 text-[9.5px] sm:text-[10px] font-semibold tabular-nums whitespace-nowrap">
                    -{discountPercent}%
                  </span>
                )}
              </div>

              {/* Stock Status + Selected Size */}
              <div className="flex items-center justify-between gap-2 text-[10.5px] sm:text-[11px]">
                <span
                  className={
                    activeVariant.inStock
                      ? 'font-medium text-emerald-700'
                      : 'inline-block px-1.5 py-0.5 rounded-sm bg-rose-50 text-rose-700 font-medium text-[10px]'
                  }
                >
                  {activeVariant.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
                <span className="text-[#666666] font-medium whitespace-nowrap">
                  {activeVariant.size}
                </span>
              </div>
            </div>

            {/* Full-Width Add to Cart Button */}
            <button
              type="button"
              onClick={handleQuickAdd}
              disabled={!activeVariant.inStock}
              aria-label={`Add ${product.name} (${activeVariant.size}) to cart`}
              className={`w-full h-10 sm:h-11 px-2 sm:px-3 rounded-md text-[10.5px] sm:text-[11px] font-semibold whitespace-nowrap transition-all duration-200 motion-reduce:transition-none flex items-center justify-center gap-1.5 cursor-pointer disabled:bg-[#EAE7E0] disabled:text-[#8A857C] disabled:cursor-not-allowed active:scale-[0.98] motion-reduce:active:scale-100 disabled:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A568] ${
                language === 'ur' ? 'tracking-normal' : 'uppercase tracking-[0.12em]'
              } ${
                justAdded
                  ? 'bg-emerald-800 text-[#FFFFFF]'
                  : 'bg-[#11100E] text-[#FFFFFF] hover:bg-[#2A2722]'
              }`}
            >
              {!activeVariant.inStock ? (
                <span>{language === 'ur' ? 'دستیاب نہیں' : 'Unavailable'}</span>
              ) : justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[2.2] shrink-0" />
                  <span>{language === 'ur' ? 'شامل ہو گیا' : 'Added'}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5 stroke-[1.75] shrink-0" />
                  <span>{language === 'ur' ? 'بیگ میں شامل کریں' : 'Add to Cart'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </article>

      {/* Quick View Modal */}
      {isQuickViewOpen && (
        <div
          onClick={() => setIsQuickViewOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#11100E]/65 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${product.name}`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FFFFFF] border border-[#E8E4DC] rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl grid grid-cols-1 md:grid-cols-2"
          >
            {/* Image */}
            <div className="relative aspect-square bg-[#F7F4EE]">
              <img
                {...getResponsiveImageProps(
                  product.image,
                  '(max-width: 767px) 90vw, 336px'
                )}
                alt={`${product.name} – ${product.subtitle} (${product.fragranceFamily} Attar Oil)`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Details */}
            <div className="p-5 sm:p-6 bg-[#FFFFFF] flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9A7A3A] block">
                      {product.fragranceFamily} · {product.gender}
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-[#11100E] mt-0.5">
                      {language === 'ur' ? product.nameUrdu : product.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsQuickViewOpen(false)}
                    aria-label="Close quick view"
                    className="p-1.5 rounded-full text-[#777777] hover:text-[#11100E] hover:bg-[#F7F4EE] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="text-xs text-[#777777] leading-relaxed line-clamp-3">
                  {product.description}
                </p>

                {/* Price & Stock */}
                <div className="flex items-baseline justify-between border-y border-[#E8E4DC] py-2.5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-[#11100E] tabular-nums">
                      {storeConfig.currencySymbol} {activeVariant.price.toLocaleString()}
                    </span>
                    {activeVariant.originalPrice &&
                      activeVariant.originalPrice > activeVariant.price && (
                        <span className="text-xs text-[#777777] line-through tabular-nums">
                          {storeConfig.currencySymbol} {activeVariant.originalPrice.toLocaleString()}
                        </span>
                      )}
                  </div>
                  <span
                    className={`text-[11px] font-medium ${
                      activeVariant.inStock ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {activeVariant.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>

                {/* Variant Selection */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#777777] block">
                    Select Size
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.variants.map((v, idx) => (
                      <button
                        key={`${product.id}-qv-${v.size}-${idx}`}
                        type="button"
                        onClick={() => setSelectedSizeIndex(idx)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-sm border cursor-pointer transition-colors ${
                          selectedSizeIndex === idx
                            ? 'bg-[#11100E] text-[#FFFFFF] border-[#11100E] font-semibold'
                            : 'bg-[#FAF9F6] text-[#222222] border-[#E8E4DC] hover:border-[#C4A568]'
                        }`}
                      >
                        {v.size}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="text-[11px] text-[#777777] flex items-center gap-1.5 pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C4A568]" />
                  <span>0% Alcohol · {product.longevity.split('/')[0].trim()}</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  disabled={!activeVariant.inStock}
                  onClick={() => {
                    if (!activeVariant.inStock) return;
                    addToCart(product, activeVariant, quickQty);
                    setIsQuickViewOpen(false);
                  }}
                  className="w-full h-11 py-2.5 bg-[#11100E] text-[#FFFFFF] hover:bg-[#2A2722] text-xs font-semibold uppercase tracking-[0.14em] rounded-md transition-colors cursor-pointer disabled:bg-[#EAE7E0] disabled:text-[#8A857C] disabled:cursor-not-allowed"
                >
                  {activeVariant.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>

                <WhatsAppButton
                  variant="productOrder"
                  product={product}
                  selectedVariant={activeVariant}
                  quantity={quickQty}
                />

                <button
                  type="button"
                  onClick={() => {
                    setIsQuickViewOpen(false);
                    navigateTo('product-detail', { slug: product.slug });
                  }}
                  className="w-full py-2 text-xs font-medium text-[#222222] hover:text-[#8E6F30] inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>View Full Fragrance Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
});
