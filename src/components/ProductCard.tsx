import React, { useState, useEffect } from 'react';
import { Heart, Star, Plus, Check, Eye, X, ShieldCheck, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { WhatsAppButton } from './WhatsAppButton';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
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
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsQuickViewOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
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
        className="group relative flex flex-col bg-white border border-[#E4DDD0] rounded-sm overflow-hidden hover:border-[#C5A15B] transition-colors duration-300 cursor-pointer"
      >
        {/* Product Image Stage — consistent 4:5 portrait ratio, zero stretching */}
        <div className="relative aspect-4/5 w-full bg-[#EFE9DD] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
          />

          {/* Top-Left Editorial Tag (Single clean badge) */}
          <div className="absolute top-2.5 left-2.5 z-10 pointer-events-none">
            {!anyVariantInStock ? (
              <span className="text-[9px] uppercase tracking-[0.16em] font-semibold bg-[#111111]/90 text-[#E5DFD2] px-2 py-1 rounded-xs">
                Out of Stock
              </span>
            ) : product.bestSeller ? (
              <span className="text-[9px] uppercase tracking-[0.16em] font-semibold bg-[#111111]/90 text-[#F5F0E7] border border-[#C5A15B]/40 px-2 py-1 rounded-xs">
                {language === 'ur' ? 'بہترین انتخاب' : 'Best Seller'}
              </span>
            ) : product.isNewArrival ? (
              <span className="text-[9px] uppercase tracking-[0.16em] font-semibold bg-[#F5F0E7]/95 text-[#111111] border border-[#D4CBB8] px-2 py-1 rounded-xs">
                {language === 'ur' ? 'نیا عطر' : 'New Arrival'}
              </span>
            ) : product.isDiscoverySet ? (
              <span className="text-[9px] uppercase tracking-[0.16em] font-semibold bg-[#111111]/90 text-[#C5A15B] border border-[#C5A15B]/40 px-2 py-1 rounded-xs">
                Discovery Set
              </span>
            ) : null}
          </div>

          {/* Top-Right Action Controls: Wishlist & Quick View */}
          <div className="absolute top-2.5 right-2.5 z-10 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleWishlist(product.id);
              }}
              aria-label={isFavorited ? 'Remove from wishlist' : 'Save to wishlist'}
              className="w-8 h-8 rounded-xs bg-white/95 text-[#111111] hover:bg-[#111111] hover:text-[#F5F0E7] transition-colors border border-[#DDD4C2] flex items-center justify-center cursor-pointer"
            >
              <Heart
                className={`w-3.5 h-3.5 transition-colors ${
                  isFavorited ? 'fill-[#8B2626] text-[#8B2626]' : 'stroke-[1.75]'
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
              className="w-8 h-8 rounded-xs bg-white/95 text-[#111111] hover:bg-[#111111] hover:text-[#F5F0E7] transition-colors border border-[#DDD4C2] flex items-center justify-center cursor-pointer opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
            >
              <Eye className="w-3.5 h-3.5 stroke-[1.75]" />
            </button>
          </div>
        </div>

        {/* Product Content Body */}
        <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between gap-2.5">
          <div>
            {/* Metadata Row */}
            <div className="flex items-center justify-between gap-2 text-[10px]">
              <span className="uppercase tracking-[0.15em] font-semibold text-[#8F6D2C] truncate">
                {product.fragranceFamily} · {product.gender}
              </span>
              <div className="flex items-center gap-0.5 shrink-0 text-[#5C5549] tabular-nums">
                <Star className="w-3 h-3 fill-[#C5A15B] text-[#C5A15B]" />
                <span className="font-semibold text-[#111111]">{product.rating}</span>
                <span className="text-[#887F72]">({product.reviewCount})</span>
              </div>
            </div>

            {/* Product Title */}
            <h3 className="font-serif text-base sm:text-[18px] font-semibold text-[#111111] group-hover:text-[#76561F] transition-colors mt-1 leading-snug line-clamp-1">
              {language === 'ur' ? product.nameUrdu : product.name}
            </h3>

            {/* Scent Subtitle */}
            <p className="text-[11px] text-[#6B6254] line-clamp-1 mt-0.5">
              {product.subtitle}
            </p>
          </div>

          {/* Size Variant Tabs */}
          {product.variants.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1 overflow-x-auto no-scrollbar pt-0.5"
            >
              {product.variants.map((variant, idx) => {
                const isSelected = selectedSizeIndex === idx;
                return (
                  <button
                    key={`${product.id}-${variant.size}-${idx}`}
                    type="button"
                    onClick={() => setSelectedSizeIndex(idx)}
                    className={`px-2 py-1 text-[10px] font-medium rounded-xs transition-colors whitespace-nowrap border cursor-pointer ${
                      isSelected
                        ? 'bg-[#111111] text-[#F5F0E7] border-[#111111]'
                        : variant.inStock
                        ? 'bg-[#FAF7F2] text-[#4A4338] border-[#E2D9C9] hover:border-[#111111]'
                        : 'bg-[#F5F2EC] text-[#A2998A] border-[#E8E2D6] line-through'
                    }`}
                  >
                    {variant.size}
                  </button>
                );
              })}
            </div>
          )}

          {/* Pricing & Availability Row */}
          <div className="pt-2 border-t border-[#EFE9DD] space-y-2.5 mt-auto">
            <div className="flex items-baseline justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-baseline gap-1.5 flex-wrap">
                  <span className="font-sans text-sm sm:text-base font-semibold text-[#111111] tabular-nums">
                    {storeConfig.currencySymbol} {activeVariant.price.toLocaleString()}
                  </span>
                  {activeVariant.originalPrice &&
                    activeVariant.originalPrice > activeVariant.price && (
                      <span className="text-[11px] text-[#8A8172] line-through tabular-nums">
                        {storeConfig.currencySymbol} {activeVariant.originalPrice.toLocaleString()}
                      </span>
                    )}
                </div>
                <div className="flex items-center gap-2 text-[10px] mt-0.5">
                  <span
                    className={
                      activeVariant.inStock
                        ? 'text-emerald-800 font-medium'
                        : 'text-[#8B2626] font-medium'
                    }
                  >
                    {activeVariant.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                  {discountPercent && (
                    <>
                      <span className="text-[#C5BDB0]">·</span>
                      <span className="text-[#8B2626] font-semibold">
                        Save {discountPercent}%
                      </span>
                    </>
                  )}
                </div>
              </div>

              <span className="text-[10px] text-[#6B6254] font-medium shrink-0">
                {activeVariant.size}
              </span>
            </div>

            <button
              type="button"
              onClick={handleQuickAdd}
              disabled={!activeVariant.inStock}
              aria-label={`Add ${product.name} (${activeVariant.size}) to cart`}
              className={`w-full min-h-[38px] py-2 px-3 text-[11px] font-semibold uppercase tracking-[0.12em] rounded-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:bg-[#E4DDD0] disabled:text-[#7A7060] disabled:cursor-not-allowed ${
                justAdded
                  ? 'bg-emerald-800 text-white'
                  : 'bg-[#111111] text-[#F5F0E7] hover:bg-[#C5A15B] hover:text-[#111111]'
              }`}
            >
              {!activeVariant.inStock ? (
                <span>{language === 'ur' ? 'دستیاب نہیں' : 'Unavailable'}</span>
              ) : justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[2.2]" />
                  <span>{language === 'ur' ? 'شامل ہو گیا' : 'Added'}</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 stroke-[2]" />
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${product.name}`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#F5F0E7] border border-[#DDD4C2] rounded-sm max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl grid grid-cols-1 md:grid-cols-2"
          >
            {/* Image */}
            <div className="relative aspect-square bg-[#EFE9DD]">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Details */}
            <div className="p-5 sm:p-6 bg-white flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F6D2C] block">
                      {product.fragranceFamily} · {product.gender}
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-[#111111] mt-0.5">
                      {language === 'ur' ? product.nameUrdu : product.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsQuickViewOpen(false)}
                    aria-label="Close quick view"
                    className="p-1.5 text-[#5C5549] hover:text-[#111111] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="text-xs text-[#5C5549] leading-relaxed line-clamp-3">
                  {product.description}
                </p>

                {/* Price & Stock */}
                <div className="flex items-baseline justify-between border-y border-[#EFE9DD] py-2.5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-semibold text-[#111111] tabular-nums">
                      {storeConfig.currencySymbol} {activeVariant.price.toLocaleString()}
                    </span>
                    {activeVariant.originalPrice &&
                      activeVariant.originalPrice > activeVariant.price && (
                        <span className="text-xs text-[#8A8172] line-through tabular-nums">
                          {storeConfig.currencySymbol} {activeVariant.originalPrice.toLocaleString()}
                        </span>
                      )}
                  </div>
                  <span
                    className={`text-[11px] font-medium ${
                      activeVariant.inStock ? 'text-emerald-800' : 'text-[#8B2626]'
                    }`}
                  >
                    {activeVariant.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>

                {/* Variant Selection */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B6254] block">
                    Select Size
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.variants.map((v, idx) => (
                      <button
                        key={`${product.id}-qv-${v.size}-${idx}`}
                        type="button"
                        onClick={() => setSelectedSizeIndex(idx)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-xs border cursor-pointer transition-colors ${
                          selectedSizeIndex === idx
                            ? 'bg-[#111111] text-[#F5F0E7] border-[#111111]'
                            : 'bg-[#FAF7F2] text-[#3B352C] border-[#DDD4C2] hover:border-[#111111]'
                        }`}
                      >
                        {v.size}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="text-[11px] text-[#5C5549] flex items-center gap-1.5 pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#8F6D2C]" />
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
                  className="w-full min-h-[42px] py-2.5 bg-[#111111] text-[#F5F0E7] hover:bg-[#C5A15B] hover:text-[#111111] text-xs font-semibold uppercase tracking-[0.14em] rounded-xs transition-colors cursor-pointer disabled:opacity-50"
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
                  className="w-full py-2 text-xs font-medium text-[#111111] hover:text-[#8F6D2C] inline-flex items-center justify-center gap-1 cursor-pointer"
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
};
