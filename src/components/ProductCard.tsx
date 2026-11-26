import React, { useState } from 'react';
import { Heart, Star, Plus, Check } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { CurrencyIcon } from './CurrencyIcon';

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
  } = useStore();

  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const isFavorited = isInWishlist(product.id);
  const activeVariant = product.variants[selectedSizeIndex] || product.variants[0];

  const discountPercent =
    activeVariant.originalPrice && activeVariant.originalPrice > activeVariant.price
      ? Math.round(
          ((activeVariant.originalPrice - activeVariant.price) / activeVariant.originalPrice) * 100
        )
      : null;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, activeVariant, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  const handleCardClick = () => {
    navigateTo('product-detail', { slug: product.slug });
  };

  return (
    <div
      onClick={handleCardClick}
      className="group relative flex flex-col bg-white border border-[#EBE6DC] rounded-2xl overflow-hidden hover:border-[#C8B896] hover:shadow-[0_12px_28px_rgba(20,16,10,0.07)] transition-all duration-300 cursor-pointer"
    >
      {/* Product Image Stage */}
      <div className="relative aspect-4/3 sm:aspect-square w-full bg-[#F7F5F0] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Ambient Subtle Hover Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Wishlist Glassmorphic Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={isFavorited ? 'Remove from wishlist' : 'Save to wishlist'}
          className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md text-[#2B2B2B] hover:bg-white transition-all shadow-xs border border-black/5 flex items-center justify-center hover:scale-108 active:scale-95"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isFavorited ? 'fill-[#9E2A2B] text-[#9E2A2B]' : 'stroke-[1.8] text-[#555]'
            }`}
          />
        </button>

        {/* Top-Left Status Badge */}
        <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1 items-start pointer-events-none">
          {product.bestSeller && (
            <span className="text-[9px] uppercase tracking-[0.16em] font-bold bg-[#141414]/90 text-[#F5EED8] backdrop-blur-xs px-2.5 py-0.5 rounded-full shadow-xs border border-white/15">
              {language === 'ur' ? 'بہترین انتخاب' : 'Best Seller'}
            </span>
          )}
          {!product.bestSeller && product.isNewArrival && (
            <span className="text-[9px] uppercase tracking-[0.16em] font-bold bg-[#332A1C]/90 text-[#FAF6EE] backdrop-blur-xs px-2.5 py-0.5 rounded-full shadow-xs border border-white/15">
              {language === 'ur' ? 'نیا عطر' : 'New Arrival'}
            </span>
          )}
          {!product.bestSeller && !product.isNewArrival && product.isDiscoverySet && (
            <span className="text-[9px] uppercase tracking-[0.16em] font-bold bg-[#1B3622]/90 text-white backdrop-blur-xs px-2.5 py-0.5 rounded-full shadow-xs border border-white/15">
              Discovery Set
            </span>
          )}
        </div>

        {/* Discount Badge */}
        {discountPercent && (
          <div className="absolute bottom-2.5 left-2.5 z-10 text-[10px] font-bold text-[#8F2626] bg-white/95 backdrop-blur-md border border-[#F3D6D6] px-2 py-0.5 rounded-full shadow-xs">
            Save {discountPercent}%
          </div>
        )}
      </div>

      {/* Product Content Body */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between gap-2.5">
        <div>
          {/* Metadata Row: Category & Rating */}
          <div className="flex items-center justify-between text-[11px] text-[#7A6F5D]">
            <span className="uppercase tracking-[0.16em] text-[10px] font-bold text-[#947438]">
              {product.fragranceFamily} · {product.gender}
            </span>
            <div className="flex items-center text-amber-500 gap-0.5">
              <Star className="w-3 h-3 fill-current inline" />
              <span className="font-semibold text-[#181818] text-[11px]">{product.rating}</span>
              <span className="text-[#8C8474] text-[10px]">({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3 className="font-serif text-base sm:text-lg font-bold text-[#141414] group-hover:text-[#8C6D2C] transition-colors mt-0.5 leading-snug">
            {language === 'ur' ? product.nameUrdu : product.name}
          </h3>

          {/* Scent Subtitle */}
          <p className="text-[11px] text-[#7A7264] line-clamp-1 mt-0.5 italic font-serif">
            {product.subtitle}
          </p>
        </div>

        {/* Size Selector Pills */}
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
                  onClick={() => setSelectedSizeIndex(idx)}
                  className={`px-1.5 sm:px-2 py-0.5 text-[10px] font-semibold rounded-full transition-all whitespace-nowrap border cursor-pointer ${
                    isSelected
                      ? 'bg-[#141414] text-[#F5EED8] border-[#141414] shadow-xs'
                      : 'bg-[#FAF8F3] text-[#555] border-[#E5E0D4] hover:border-[#BBB] hover:bg-white'
                  }`}
                >
                  {variant.size}
                </button>
              );
            })}
          </div>
        )}

        {/* Pricing & Quick Add Row */}
        <div className="pt-2 border-t border-[#F2EEE4] flex items-end justify-between gap-1.5 mt-auto">
          <div className="flex flex-col min-w-0">
            {activeVariant.originalPrice && activeVariant.originalPrice > activeVariant.price && (
              <span className="text-[10px] sm:text-[11px] text-[#8E8779] line-through tabular-nums leading-tight font-medium block">
                Rs {activeVariant.originalPrice.toLocaleString()}
              </span>
            )}
            <div className="flex items-baseline gap-1">
              <span className="font-sans text-sm sm:text-base font-bold text-[#141414] tabular-nums whitespace-nowrap flex items-baseline">
                <span className="text-xs text-[#8C6D2C] font-bold mr-0.5">Rs</span>
                <span>{activeVariant.price.toLocaleString()}</span>
              </span>
              <span className="text-[10px] text-[#8C8271] font-medium whitespace-nowrap">
                · {activeVariant.size}
              </span>
            </div>
          </div>

          <div className="flex items-center shrink-0">
            <button
              onClick={handleQuickAdd}
              disabled={!activeVariant.inStock}
              aria-label={`Add ${product.name} to cart`}
              className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all flex items-center gap-1 shrink-0 shadow-xs cursor-pointer ${
                justAdded
                  ? 'bg-emerald-800 text-white'
                  : 'bg-[#141414] text-[#F5EED8] hover:bg-[#8C6D2C] hover:text-white active:scale-95'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span className="text-[11px]">{language === 'ur' ? 'شامل ہو گیا' : 'Added'}</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>{language === 'ur' ? 'شامل کریں' : 'Add'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

