import React, { useState, useEffect } from 'react';
import {
  Heart,
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  CheckCircle2,
  Plus,
  Minus,
  Sparkles,
  Share2,
  Check,
  Droplets,
  Clock,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { STORE_CONFIG } from '../data/config';

interface ProductDetailProps {
  slug: string;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ slug }) => {
  const {
    productsList,
    addToCart,
    toggleWishlist,
    isInWishlist,
    navigateTo,
    addRecentlyViewed,
    recentlyViewed,
    addProductReview,
    language,
    showToast,
    setActiveVariantIndex,
    setActiveQuantity,
  } = useStore();

  const product = productsList.find((p) => p.slug === slug) || productsList[0];

  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'application' | 'delivery'>('details');

  // Review Form Modal
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewName, setReviewName] = useState('');
  const [reviewCity, setReviewCity] = useState('');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    setActiveVariantIndex(selectedVariantIndex);
  }, [selectedVariantIndex, setActiveVariantIndex]);

  useEffect(() => {
    setActiveQuantity(quantity);
  }, [quantity, setActiveQuantity]);

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product);
      setSelectedVariantIndex(0);
      setSelectedImageIndex(0);
      setQuantity(1);
      setActiveVariantIndex(0);
      setActiveQuantity(1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [slug]);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="font-serif text-2xl font-bold text-[#1A1A1A]">Fragrance Not Found</h2>
        <button
          onClick={() => navigateTo('shop')}
          className="mt-4 px-6 py-2.5 bg-[#121212] text-[#F5EED8] rounded text-xs font-semibold hover:bg-gold-700 transition-colors"
        >
          Return to Collection
        </button>
      </div>
    );
  }

  const selectedVariant =
    product.variants[selectedVariantIndex] || product.variants[0];
  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedVariant, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedVariant, quantity);
    navigateTo('checkout');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }
    addProductReview(product.id, {
      customerName: reviewName.trim(),
      city: reviewCity.trim() || 'Pakistan',
      rating: reviewRating,
      title: reviewTitle.trim() || 'Exquisite Attar',
      comment: reviewComment.trim(),
    });
    setIsReviewModalOpen(false);
    setReviewTitle('');
    setReviewComment('');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: `${product.name} - KASHIF Fragrances`,
          text: `Discover ${product.name} on KASHIF Artisanal Perfumery.`,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard!');
    }
  };

  // Related products
  const relatedProducts = productsList
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.fragranceFamily === product.fragranceFamily || p.gender === product.gender)
    )
    .slice(0, 4);

  const discountPercent =
    selectedVariant.originalPrice && selectedVariant.originalPrice > selectedVariant.price
      ? Math.round(
          ((selectedVariant.originalPrice - selectedVariant.price) /
            selectedVariant.originalPrice) *
            100
        )
      : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 pb-28 sm:pb-16 space-y-12">
      {/* Minimal Breadcrumb */}
      <div className="text-xs text-[#7A705E] flex items-center gap-2">
        <button onClick={() => navigateTo('home')} className="hover:text-black transition-colors">
          Home
        </button>
        <span className="text-[#C5BDB0]">/</span>
        <button onClick={() => navigateTo('shop')} className="hover:text-black transition-colors">
          Shop
        </button>
        <span className="text-[#C5BDB0]">/</span>
        <span className="text-[#968260] font-medium">{product.fragranceFamily}</span>
        <span className="text-[#C5BDB0]">/</span>
        <span className="text-[#1A1A1A] font-medium truncate max-w-[180px] sm:max-w-none">
          {product.name}
        </span>
      </div>

      {/* Main Product Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-6 space-y-3">
          {/* Main Visual */}
          <div className="relative aspect-4/3 sm:aspect-square bg-[#F5F2EB] rounded-2xl overflow-hidden border border-[#E8E2D5] shadow-xs group">
            <img
              src={product.galleryImages[selectedImageIndex] || product.image}
              alt={product.name}
              className={`w-full h-full object-cover transition-transform duration-500 ${
                isZoomed ? 'scale-150 cursor-zoom-out' : 'group-hover:scale-105 cursor-zoom-in'
              }`}
              onClick={() => setIsZoomed(!isZoomed)}
              loading="eager"
              referrerPolicy="no-referrer"
            />

            {/* Top Badges */}
            <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 z-10">
              <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-bold tracking-wider uppercase text-[#1B1B1B] shadow-xs border border-white/60">
                Pure Attar
              </span>
              {discountPercent && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#8B2626] text-white text-[10px] font-bold tracking-wide shadow-xs self-start">
                  {discountPercent}% OFF
                </span>
              )}
            </div>

            {/* Action Buttons: Wishlist & Share */}
            <div className="absolute top-3.5 right-3.5 flex items-center gap-2 z-10">
              <button
                onClick={handleShare}
                className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-[#444] hover:text-black flex items-center justify-center shadow-xs border border-white/80 transition-transform active:scale-95"
                title="Share product"
                aria-label="Share"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-[#444] flex items-center justify-center shadow-xs border border-white/80 transition-transform active:scale-95"
                aria-label={isFavorited ? 'Remove from wishlist' : 'Save to wishlist'}
              >
                <Heart
                  className={`w-4 h-4 transition-colors ${
                    isFavorited ? 'fill-[#8B2626] text-[#8B2626]' : 'text-[#444]'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Thumbnail Strip */}
          {product.galleryImages.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto no-scrollbar py-1">
              {product.galleryImages.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-16 h-16 rounded-xl border overflow-hidden shrink-0 transition-all ${
                    selectedImageIndex === idx
                      ? 'border-[#121212] ring-2 ring-gold-600/60 shadow-xs'
                      : 'border-[#E2DBCF] opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} ${idx + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Modern Luxury Details & Purchase */}
        <div className="lg:col-span-6 space-y-6">
          {/* Header Title & Rating */}
          <div className="space-y-2 border-b border-[#EAE4D7] pb-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#8C6D2C]">
                {product.fragranceFamily}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-[#555]">
                <div className="flex items-center text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-current" />
                </div>
                <span className="font-bold text-[#141414]">{product.rating}</span>
                <span className="text-[#888]">({product.reviewCount})</span>
              </div>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#141414] tracking-tight">
              {language === 'ur' ? product.nameUrdu : product.name}
            </h1>

            {product.subtitle && (
              <p className="text-sm text-[#706450] font-normal leading-relaxed">
                {product.subtitle}
              </p>
            )}

            {/* Price block with authentic Pakistani Rupee symbol */}
            <div className="pt-2 flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-bold text-[#141414] tabular-nums flex items-baseline">
                <span className="font-serif font-bold text-[#8C6D2C] mr-1.5 text-[0.85em]">₨</span>
                <span>{selectedVariant.price.toLocaleString()}</span>
              </span>

              {selectedVariant.originalPrice && selectedVariant.originalPrice > selectedVariant.price && (
                <span className="text-base text-[#8F887C] line-through tabular-nums flex items-baseline">
                  <span className="font-serif mr-1 text-[0.9em]">₨</span>
                  <span>{selectedVariant.originalPrice.toLocaleString()}</span>
                </span>
              )}
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-[#181818] uppercase tracking-wider text-[11px]">
                Size
              </span>
              <span className="text-xs text-[#7A705E]">
                {selectedVariant.size}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {product.variants.map((v, idx) => {
                const isSelected = selectedVariantIndex === idx;
                return (
                  <button
                    key={`${product.id}-${v.size}-${idx}`}
                    type="button"
                    onClick={() => setSelectedVariantIndex(idx)}
                    className={`py-2.5 px-2 rounded-xl text-center transition-all border ${
                      isSelected
                        ? 'bg-[#121212] text-[#FAF6EE] border-[#121212] shadow-sm ring-1 ring-gold-500'
                        : 'bg-white text-[#2C2C2C] border-[#DDD7CA] hover:border-gold-600/60'
                    }`}
                  >
                    <div className="text-xs font-bold">{v.size}</div>
                    <div className="text-[11px] opacity-85 tabular-nums mt-0.5 font-medium flex items-center justify-center">
                      <span className="font-serif mr-0.5 text-[0.9em]">₨</span>
                      <span>{v.price.toLocaleString()}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scent Evolution (Olfactory Pyramid) */}
          <div className="bg-[#FAF8F3] border border-[#E8E2D5] rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#8C6D2C]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Fragrance Notes</span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-xs">
              <div className="bg-white/80 p-2.5 rounded-lg border border-[#EDE7DB]">
                <span className="text-[10px] font-bold text-[#8C7B5E] uppercase block tracking-wider">
                  Top
                </span>
                <p className="text-[#1A1A1A] font-medium text-[11px] mt-1 line-clamp-2">
                  {product.topNotes.join(', ')}
                </p>
              </div>

              <div className="bg-white/80 p-2.5 rounded-lg border border-[#EDE7DB]">
                <span className="text-[10px] font-bold text-[#8C7B5E] uppercase block tracking-wider">
                  Heart
                </span>
                <p className="text-[#1A1A1A] font-medium text-[11px] mt-1 line-clamp-2">
                  {product.heartNotes.join(', ')}
                </p>
              </div>

              <div className="bg-white/80 p-2.5 rounded-lg border border-[#EDE7DB]">
                <span className="text-[10px] font-bold text-[#8C7B5E] uppercase block tracking-wider">
                  Base
                </span>
                <p className="text-[#1A1A1A] font-medium text-[11px] mt-1 line-clamp-2">
                  {product.baseNotes.join(', ')}
                </p>
              </div>
            </div>

            {/* Quick Sillage Details */}
            <div className="pt-0.5 flex items-center justify-between text-[11px] text-[#635A4B]">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-[#8C6D2C]" />
                <span>{product.longevity.split('/')[0].trim()}</span>
              </span>
              <span className="flex items-center gap-1">
                <Droplets className="w-3 h-3 text-[#8C6D2C]" />
                <span>{product.gender}</span>
              </span>
            </div>
          </div>

          {/* Desktop Purchase Action Bar */}
          <div className="hidden sm:block space-y-3 pt-1">
            <div className="flex items-center gap-3">
              {/* Quantity Stepper */}
              <div className="flex items-center border border-[#DDD7CA] rounded-xl bg-white h-12">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 h-full text-[#555] hover:text-black transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-xs font-bold tabular-nums">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 h-full text-[#555] hover:text-black transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                className="flex-1 h-12 bg-[#121212] text-[#F5EED8] hover:bg-gold-700 text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-xs flex items-center justify-center gap-2"
              >
                <span>Add to Cart</span>
                <span>·</span>
                <span className="tabular-nums flex items-baseline">
                  <span className="font-serif mr-0.5 text-[0.9em]">₨</span>
                  <span>{(selectedVariant.price * quantity).toLocaleString()}</span>
                </span>
              </button>

              {/* Buy Now */}
              <button
                onClick={handleBuyNow}
                className="h-12 px-6 bg-gold-700 text-white hover:bg-gold-800 text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-xs"
              >
                Buy Now
              </button>
            </div>

            {/* Direct WhatsApp Ordering */}
            <WhatsAppButton
              variant="productOrder"
              product={product}
              selectedVariant={selectedVariant}
              quantity={quantity}
            />
          </div>

          {/* Clean Trust Strip */}
          <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#EAE4D7] text-[11px] text-[#635A4B]">
            <div className="flex items-center gap-1.5 justify-center sm:justify-start">
              <ShieldCheck className="w-4 h-4 text-[#8C6D2C] shrink-0" />
              <span>100% Pure Attar</span>
            </div>
            <div className="flex items-center gap-1.5 justify-center">
              <Truck className="w-4 h-4 text-[#8C6D2C] shrink-0" />
              <span>Cash on Delivery</span>
            </div>
            <div className="flex items-center gap-1.5 justify-center sm:justify-end">
              <RotateCcw className="w-4 h-4 text-[#8C6D2C] shrink-0" />
              <span>Express Delivery</span>
            </div>
          </div>

          {/* Clean Modern Tabs */}
          <div className="space-y-3">
            <div className="flex items-center border-b border-[#E6E0D3] gap-6 text-xs">
              <button
                onClick={() => setActiveTab('details')}
                className={`pb-2.5 font-bold uppercase tracking-wider transition-colors relative ${
                  activeTab === 'details'
                    ? 'text-[#121212]'
                    : 'text-[#888] hover:text-[#444]'
                }`}
              >
                Description
                {activeTab === 'details' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#121212]" />
                )}
              </button>
              <button
                onClick={() => setActiveTab('application')}
                className={`pb-2.5 font-bold uppercase tracking-wider transition-colors relative ${
                  activeTab === 'application'
                    ? 'text-[#121212]'
                    : 'text-[#888] hover:text-[#444]'
                }`}
              >
                How to Apply
                {activeTab === 'application' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#121212]" />
                )}
              </button>
              <button
                onClick={() => setActiveTab('delivery')}
                className={`pb-2.5 font-bold uppercase tracking-wider transition-colors relative ${
                  activeTab === 'delivery'
                    ? 'text-[#121212]'
                    : 'text-[#888] hover:text-[#444]'
                }`}
              >
                Shipping
                {activeTab === 'delivery' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#121212]" />
                )}
              </button>
            </div>

            <div className="text-xs text-[#5A5243] leading-relaxed pt-1">
              {activeTab === 'details' && (
                <div className="space-y-2">
                  <p>{product.description}</p>
                  {language === 'ur' && product.urduDescription && (
                    <p className="font-urdu text-sm text-[#735F3A] bg-[#FAF8F3] p-2.5 rounded-lg border border-[#EDE6D8]">
                      {product.urduDescription}
                    </p>
                  )}
                </div>
              )}

              {activeTab === 'application' && (
                <p>{product.howToApply}</p>
              )}

              {activeTab === 'delivery' && (
                <p>
                  Nationwide delivery within 2–4 business days across Pakistan. Cash on delivery available.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section className="border-t border-[#EAE4D7] pt-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#141414]">
              Customer Reviews ({product.reviews.length})
            </h2>
            <div className="flex items-center gap-2 mt-1 text-xs text-[#7A7060]">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="font-bold text-[#141414]">{product.rating} / 5.0</span>
            </div>
          </div>

          <button
            onClick={() => setIsReviewModalOpen(true)}
            className="px-4 py-2 border border-[#B89033] text-[#7B5722] hover:bg-gold-50 text-xs font-semibold rounded-lg transition-colors self-start sm:self-auto"
          >
            Write a Review
          </button>
        </div>

        {/* Review Cards */}
        {product.reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.reviews.map((rev, idx) => (
              <div
                key={`${rev.id}-${idx}`}
                className="p-4 bg-white border border-[#EAE4D7] rounded-xl shadow-xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] text-[#888]">{rev.date}</span>
                </div>
                <h4 className="font-serif text-sm font-semibold text-[#181818]">
                  &ldquo;{rev.title}&rdquo;
                </h4>
                <p className="text-xs text-[#665E50] leading-relaxed">
                  {rev.comment}
                </p>
                <div className="pt-2 border-t border-[#F2EEE4] flex items-center justify-between text-xs">
                  <div className="font-medium text-[#1A1A1A]">
                    {rev.customerName} <span className="text-[#888] font-normal">({rev.city})</span>
                  </div>
                  {rev.verifiedPurchase && (
                    <span className="flex items-center gap-1 text-[10px] text-emerald-800 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Verified Purchase</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center bg-white border border-[#EAE5D8] rounded-xl p-6">
            <p className="text-xs text-[#7A705E]">
              No reviews yet. Be the first to review this attar.
            </p>
          </div>
        )}
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-[#EAE4D7] pt-10">
          <div className="mb-6">
            <h2 className="font-serif text-2xl font-bold text-[#141414]">
              You May Also Like
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            {relatedProducts.map((relProduct, idx) => (
              <ProductCard key={`${relProduct.id}-${idx}`} product={relProduct} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentlyViewed.filter((p) => p.id !== product.id).length > 0 && (
        <section className="border-t border-[#EAE4D7] pt-10">
          <div className="mb-6">
            <h2 className="font-serif text-2xl font-bold text-[#141414]">
              Recently Viewed
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            {recentlyViewed
              .filter((p) => p.id !== product.id)
              .slice(0, 4)
              .map((rvProduct, idx) => (
                <ProductCard key={`${rvProduct.id}-${idx}`} product={rvProduct} />
              ))}
          </div>
        </section>
      )}

      {/* Modern Mobile Floating Purchase Dock */}
      <div className="fixed bottom-16 left-0 right-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-md border-t border-[#E0D8C8] p-3 sm:hidden shadow-lg safe-area-pb">
        <div className="flex items-center gap-2.5 max-w-lg mx-auto">
          <div className="flex flex-col pr-1 min-w-[75px]">
            <span className="text-[10px] text-[#7A705E] font-medium">{selectedVariant.size}</span>
            <span className="text-sm font-bold text-[#111] tabular-nums whitespace-nowrap flex items-baseline">
              <span className="font-serif font-bold text-[#8C6D2C] mr-0.5">₨</span>
              <span>{selectedVariant.price.toLocaleString()}</span>
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            className="flex-1 py-2.5 bg-[#121212] text-[#F5EED8] hover:bg-gold-700 text-xs font-bold uppercase tracking-wider rounded-xl text-center transition-colors"
          >
            Add to Cart
          </button>

          <button
            onClick={handleBuyNow}
            className="flex-1 py-2.5 bg-gold-700 text-white hover:bg-gold-800 text-xs font-bold uppercase tracking-wider rounded-xl text-center transition-colors"
          >
            Buy Now
          </button>
        </div>
      </div>

      {/* Review Modal */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-[#FAF9F6] w-full max-w-md rounded-2xl shadow-2xl border border-[#DDD7C9] overflow-hidden">
            <div className="p-4 border-b border-[#E8E4DA] flex items-center justify-between bg-white">
              <h3 className="font-serif text-base font-bold text-[#141414]">
                Write a Review for {product.name}
              </h3>
              <button
                onClick={() => setIsReviewModalOpen(false)}
                className="text-xs font-semibold text-[#666] hover:text-black"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleReviewSubmit} className="p-4 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#333] mb-1">
                  Overall Rating
                </label>
                <div className="flex items-center gap-1.5 text-amber-500">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="p-1"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= reviewRating ? 'fill-current' : 'text-[#DDD]'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-bold text-[#333] ml-2">
                    {reviewRating} of 5 Stars
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#333] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="e.g. Tariq Mehmood"
                    className="w-full p-2.5 bg-white border border-[#DDD7C9] rounded-lg focus:outline-none focus:ring-1 focus:ring-gold-600"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#333] mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewCity}
                    onChange={(e) => setReviewCity(e.target.value)}
                    placeholder="e.g. Lahore / Karachi"
                    className="w-full p-2.5 bg-white border border-[#DDD7C9] rounded-lg focus:outline-none focus:ring-1 focus:ring-gold-600"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#333] mb-1">
                  Headline
                </label>
                <input
                  type="text"
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="e.g. Exquisite oud drydown"
                  className="w-full p-2.5 bg-white border border-[#DDD7C9] rounded-lg focus:outline-none focus:ring-1 focus:ring-gold-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#333] mb-1">
                  Your Review *
                </label>
                <textarea
                  required
                  rows={4}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share your experience regarding projection, longevity, and scent notes..."
                  className="w-full p-2.5 bg-white border border-[#DDD7C9] rounded-lg focus:outline-none focus:ring-1 focus:ring-gold-600"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsReviewModalOpen(false)}
                  className="px-4 py-2 border border-[#DDD7C9] rounded-lg font-semibold text-[#555] hover:bg-[#F2ECE1]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#121212] text-[#F5EED8] rounded-lg font-semibold hover:bg-gold-700 transition-colors"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
