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
  Share2,
  Droplets,
  Clock,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { getResponsiveImageProps } from '../utils/images';
import { prefetchView } from '../utils/routeLoaders';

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
    storeConfig,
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
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [slug]);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-2xl font-semibold text-[#111111]">Fragrance Not Found</h1>
        <button
          onClick={() => navigateTo('shop')}
          className="mt-4 px-6 py-2.5 bg-[#111111] text-[#F5F0E7] rounded-xs text-xs font-semibold uppercase tracking-wider hover:bg-[#C5A15B] hover:text-[#111111] transition-colors cursor-pointer"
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
    if (!selectedVariant.inStock) return;
    addToCart(product, selectedVariant, quantity);
  };

  const handleBuyNow = () => {
    if (!selectedVariant.inStock) return;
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
          text: `Discover ${product.name} on KASHIF Fragrances.`,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard!');
    }
  };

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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 pb-36 sm:pb-16 space-y-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-[#6B6254] flex items-center gap-2">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('home');
          }}
          className="hover:text-[#111111] transition-colors cursor-pointer"
        >
          Home
        </a>
        <span className="text-[#C5BDB0]" aria-hidden="true">/</span>
        <a
          href="/shop"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('shop');
          }}
          className="hover:text-[#111111] transition-colors cursor-pointer"
        >
          Collection
        </a>
        <span className="text-[#C5BDB0]" aria-hidden="true">/</span>
        <span className="text-[#8F6D2C] font-medium">{product.fragranceFamily}</span>
        <span className="text-[#C5BDB0]" aria-hidden="true">/</span>
        <span className="text-[#111111] font-medium truncate max-w-[160px] sm:max-w-none" aria-current="page">
          {product.name}
        </span>
      </nav>

      {/* Main Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div className="relative aspect-square bg-[#EFE9DD] rounded-sm overflow-hidden border border-[#E2D9C9] group">
            <img
              {...getResponsiveImageProps(
                product.galleryImages[selectedImageIndex] || product.image,
                '(max-width: 1023px) 94vw, 550px'
              )}
              alt={`${product.name} – ${product.subtitle} (${product.fragranceFamily} Attar Oil)`}
              className={`w-full h-full object-cover transition-transform duration-500 ${
                isZoomed ? 'scale-150 cursor-zoom-out' : 'group-hover:scale-[1.03] cursor-zoom-in'
              }`}
              onClick={() => setIsZoomed(!isZoomed)}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
            />

            {/* Top-Left Minimal Badge */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
              <span className="px-2.5 py-1 rounded-xs bg-[#111111]/90 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#F5F0E7] border border-[#C5A15B]/40">
                0% Alcohol · Pure Attar
              </span>
              {discountPercent && (
                <span className="px-2.5 py-0.5 rounded-xs bg-[#8B2626] text-white text-[10px] font-semibold tracking-wider self-start">
                  Save {discountPercent}%
                </span>
              )}
            </div>

            {/* Top-Right Share & Wishlist */}
            <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
              <button
                onClick={handleShare}
                className="w-9 h-9 rounded-xs bg-white/95 text-[#111111] hover:bg-[#111111] hover:text-[#F5F0E7] flex items-center justify-center border border-[#DDD4C2] transition-colors cursor-pointer"
                title="Share fragrance"
                aria-label="Share"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className="w-9 h-9 rounded-xs bg-white/95 text-[#111111] hover:bg-[#111111] hover:text-[#F5F0E7] flex items-center justify-center border border-[#DDD4C2] transition-colors cursor-pointer"
                aria-label={isFavorited ? 'Remove from wishlist' : 'Save to wishlist'}
              >
                <Heart
                  className={`w-4 h-4 transition-colors ${
                    isFavorited ? 'fill-[#8B2626] text-[#8B2626]' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {product.galleryImages.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto no-scrollbar py-1">
              {product.galleryImages.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => {
                    setSelectedImageIndex(idx);
                    setIsZoomed(false);
                  }}
                  aria-label={`View ${product.name} image ${idx + 1}`}
                  className={`w-18 h-18 rounded-xs border overflow-hidden shrink-0 transition-all cursor-pointer ${
                    selectedImageIndex === idx
                      ? 'border-[#111111] ring-2 ring-[#C5A15B]'
                      : 'border-[#DDD4C2] opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    {...getResponsiveImageProps(img, '72px')}
                    alt={`${product.name} – ${product.fragranceFamily} bottle view ${idx + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Details & Purchase */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2.5 border-b border-[#E2D9C9] pb-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F6D2C]">
                {product.fragranceFamily} · {product.gender}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-[#5C5549] tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#C5A15B] text-[#C5A15B]" />
                <span className="font-semibold text-[#111111]">{product.rating}</span>
                <span>({product.reviewCount} reviews)</span>
              </div>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111] tracking-tight">
              {language === 'ur' ? product.nameUrdu : product.name}
            </h1>

            {product.subtitle && (
              <p className="text-sm text-[#5C5549] leading-relaxed">{product.subtitle}</p>
            )}

            {/* Price & Availability */}
            <div className="pt-2 flex flex-wrap items-baseline justify-between gap-3">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-semibold text-[#111111] tabular-nums">
                  {storeConfig.currencySymbol} {selectedVariant.price.toLocaleString()}
                </span>
                {selectedVariant.originalPrice &&
                  selectedVariant.originalPrice > selectedVariant.price && (
                    <span className="text-base text-[#8A8172] line-through tabular-nums">
                      {storeConfig.currencySymbol} {selectedVariant.originalPrice.toLocaleString()}
                    </span>
                  )}
              </div>

              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-xs border ${
                  selectedVariant.inStock
                    ? 'text-emerald-900 bg-emerald-50 border-emerald-200'
                    : 'text-[#8B2626] bg-rose-50 border-rose-200'
                }`}
              >
                {selectedVariant.inStock ? 'In Stock · Ready to Dispatch' : 'Currently Out of Stock'}
              </span>
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-[#111111] uppercase tracking-[0.16em] text-[11px]">
                Flacon Size
              </span>
              <span className="text-xs text-[#6B6254]">{selectedVariant.size}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {product.variants.map((v, idx) => {
                const isSelected = selectedVariantIndex === idx;
                return (
                  <button
                    key={`${product.id}-${v.size}-${idx}`}
                    type="button"
                    onClick={() => setSelectedVariantIndex(idx)}
                    className={`py-2.5 px-2.5 rounded-xs text-center transition-colors border cursor-pointer ${
                      isSelected
                        ? 'bg-[#111111] text-[#F5F0E7] border-[#111111]'
                        : 'bg-white text-[#111111] border-[#DDD4C2] hover:border-[#111111]'
                    }`}
                  >
                    <div className={`text-xs font-semibold ${!v.inStock ? 'line-through opacity-60' : ''}`}>
                      {v.size}
                    </div>
                    <div className="text-[11px] opacity-85 tabular-nums mt-0.5">
                      {storeConfig.currencySymbol} {v.price.toLocaleString()}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Olfactory Notes Pyramid */}
          <div className="bg-white border border-[#E2D9C9] rounded-sm p-4 space-y-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F6D2C] block">
              Olfactory Pyramid
            </span>

            <div className="grid grid-cols-3 gap-2.5 text-xs">
              <div className="bg-[#FAF7F2] p-2.5 rounded-xs border border-[#EAE2D3]">
                <span className="text-[10px] font-semibold text-[#8F6D2C] uppercase block tracking-wider">
                  Top
                </span>
                <p className="text-[#111111] font-medium text-[11px] mt-1 line-clamp-2">
                  {product.topNotes.join(', ')}
                </p>
              </div>

              <div className="bg-[#FAF7F2] p-2.5 rounded-xs border border-[#EAE2D3]">
                <span className="text-[10px] font-semibold text-[#8F6D2C] uppercase block tracking-wider">
                  Heart
                </span>
                <p className="text-[#111111] font-medium text-[11px] mt-1 line-clamp-2">
                  {product.heartNotes.join(', ')}
                </p>
              </div>

              <div className="bg-[#FAF7F2] p-2.5 rounded-xs border border-[#EAE2D3]">
                <span className="text-[10px] font-semibold text-[#8F6D2C] uppercase block tracking-wider">
                  Base
                </span>
                <p className="text-[#111111] font-medium text-[11px] mt-1 line-clamp-2">
                  {product.baseNotes.join(', ')}
                </p>
              </div>
            </div>

            <div className="pt-1 flex items-center justify-between text-[11px] text-[#5C5549]">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#8F6D2C]" />
                <span>{product.longevity.split('/')[0].trim()}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Droplets className="w-3.5 h-3.5 text-[#8F6D2C]" />
                <span>{product.gender}</span>
              </span>
            </div>
          </div>

          {/* Desktop / Tablet Purchase Action Bar */}
          <div className="hidden sm:block space-y-3 pt-1">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-[#D4CBB8] rounded-xs bg-white h-12">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3.5 h-full text-[#5C5549] hover:text-[#111111] transition-colors cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-9 text-center text-xs font-semibold tabular-nums text-[#111111]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3.5 h-full text-[#5C5549] hover:text-[#111111] transition-colors cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!selectedVariant.inStock}
                className="flex-1 h-12 bg-[#111111] text-[#F5F0E7] hover:bg-[#C5A15B] hover:text-[#111111] text-xs font-semibold uppercase tracking-[0.14em] rounded-xs transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:bg-[#DDD4C2] disabled:text-[#7A7060] disabled:cursor-not-allowed"
              >
                {selectedVariant.inStock ? (
                  <>
                    <span>Add to Cart</span>
                    <span>·</span>
                    <span className="tabular-nums">
                      {storeConfig.currencySymbol} {(selectedVariant.price * quantity).toLocaleString()}
                    </span>
                  </>
                ) : (
                  <span>Out of Stock</span>
                )}
              </button>

              <button
                onMouseEnter={() => prefetchView('checkout')}
                onTouchStart={() => prefetchView('checkout')}
                onClick={handleBuyNow}
                disabled={!selectedVariant.inStock}
                className="h-12 px-6 bg-[#C5A15B] text-[#111111] hover:bg-[#B28B42] text-xs font-semibold uppercase tracking-[0.14em] rounded-xs transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Buy Now
              </button>
            </div>

            <WhatsAppButton
              variant="productOrder"
              product={product}
              selectedVariant={selectedVariant}
              quantity={quantity}
            />
          </div>

          {/* Mobile Quantity + WhatsApp Option */}
          <div className="sm:hidden space-y-3">
            <div className="flex items-center justify-between bg-white border border-[#E2D9C9] rounded-xs px-3.5 py-2.5">
              <span className="text-xs font-semibold text-[#111111]">Quantity</span>
              <div className="flex items-center border border-[#D4CBB8] rounded-xs">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 text-[#5C5549] hover:text-[#111111]"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-3 text-xs font-semibold tabular-nums">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 text-[#5C5549] hover:text-[#111111]"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <WhatsAppButton
              variant="productOrder"
              product={product}
              selectedVariant={selectedVariant}
              quantity={quantity}
            />
          </div>

          {/* Trust Strip */}
          <div className="grid grid-cols-3 gap-2 py-3.5 border-y border-[#E2D9C9] text-[11px] text-[#5C5549]">
            <div className="flex items-center gap-1.5 justify-center sm:justify-start">
              <ShieldCheck className="w-4 h-4 text-[#8F6D2C] shrink-0" />
              <span>100% Pure Oil</span>
            </div>
            <div className="flex items-center gap-1.5 justify-center">
              <Truck className="w-4 h-4 text-[#8F6D2C] shrink-0" />
              <span>Cash on Delivery</span>
            </div>
            <div className="flex items-center gap-1.5 justify-center sm:justify-end">
              <RotateCcw className="w-4 h-4 text-[#8F6D2C] shrink-0" />
              <span>7-Day Exchange</span>
            </div>
          </div>

          {/* Information Tabs */}
          <div className="space-y-3">
            <div className="flex items-center border-b border-[#E2D9C9] gap-6 text-xs">
              {(
                [
                  { id: 'details', label: 'Description' },
                  { id: 'application', label: 'How to Apply' },
                  { id: 'delivery', label: 'Shipping' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-2.5 font-semibold uppercase tracking-[0.14em] transition-colors relative cursor-pointer ${
                    activeTab === tab.id
                      ? 'text-[#111111]'
                      : 'text-[#7A7060] hover:text-[#111111]'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C5A15B]" />
                  )}
                </button>
              ))}
            </div>

            <div className="text-xs sm:text-sm text-[#4A4338] leading-relaxed pt-1">
              {activeTab === 'details' && (
                <div className="space-y-3">
                  <p>{product.description}</p>
                  <p className="text-xs text-[#6B6254]">
                    <strong className="text-[#111111]">Ingredients:</strong> {product.ingredients}
                  </p>
                  {language === 'ur' && product.urduDescription && (
                    <p className="font-urdu text-sm text-[#5C431B] bg-white p-3 rounded-xs border border-[#E2D9C9]">
                      {product.urduDescription}
                    </p>
                  )}
                </div>
              )}

              {activeTab === 'application' && <p>{product.howToApply}</p>}

              {activeTab === 'delivery' && (
                <p>
                  Dispatched from {storeConfig.cityStudio} ({storeConfig.estimatedDeliveryDays}). Standard shipping is{' '}
                  {storeConfig.currencySymbol} {storeConfig.standardShippingFee}, or complimentary on orders of{' '}
                  {storeConfig.currencySymbol} {storeConfig.freeShippingThreshold.toLocaleString()} and above. Cash on Delivery is available nationwide.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section className="border-t border-[#E2D9C9] pt-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111]">
              Customer Reviews ({product.reviews.length})
            </h2>
            <div className="flex items-center gap-2 mt-1 text-xs text-[#5C5549] tabular-nums">
              <div className="flex items-center text-[#C5A15B]" aria-label={`Rated ${product.rating} out of 5`}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} aria-hidden="true" className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="font-semibold text-[#111111]">{product.rating} / 5.0</span>
            </div>
          </div>

          <button
            onClick={() => setIsReviewModalOpen(true)}
            className="px-4 py-2 border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-[#F5F0E7] text-xs font-semibold uppercase tracking-wider rounded-xs transition-colors self-start sm:self-auto cursor-pointer"
          >
            Write a Review
          </button>
        </div>

        {product.reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.reviews.map((rev, idx) => (
              <div
                key={`${rev.id}-${idx}`}
                className="p-5 bg-white border border-[#E2D9C9] rounded-sm space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-[#C5A15B]" aria-label={`${rev.rating} out of 5 stars`}>
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} aria-hidden="true" className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#7A7060]">{rev.date}</span>
                </div>
                <h3 className="font-serif text-base font-semibold text-[#111111]">
                  &ldquo;{rev.title}&rdquo;
                </h3>
                <p className="text-xs text-[#5C5549] leading-relaxed">{rev.comment}</p>
                <div className="pt-2.5 border-t border-[#EFE9DD] flex items-center justify-between text-xs">
                  <div className="font-medium text-[#111111]">
                    {rev.customerName}{' '}
                    <span className="text-[#7A7060] font-normal">({rev.city})</span>
                  </div>
                  {rev.verifiedPurchase && (
                    <span className="flex items-center gap-1 text-[10px] text-emerald-800 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Verified Purchase</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center bg-white border border-[#E2D9C9] rounded-sm p-6">
            <p className="text-xs text-[#6B6254]">
              No reviews yet. Be the first to review this attar.
            </p>
          </div>
        )}
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-[#E2D9C9] pt-10">
          <div className="mb-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111]">
              You May Also Like
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-6">
            {relatedProducts.map((relProduct, idx) => (
              <ProductCard key={`${relProduct.id}-${idx}`} product={relProduct} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentlyViewed.filter((p) => p.id !== product.id).length > 0 && (
        <section className="border-t border-[#E2D9C9] pt-10">
          <div className="mb-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111]">
              Recently Viewed
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-6">
            {recentlyViewed
              .filter((p) => p.id !== product.id)
              .slice(0, 4)
              .map((rvProduct, idx) => (
                <ProductCard key={`${rvProduct.id}-${idx}`} product={rvProduct} />
              ))}
          </div>
        </section>
      )}

      {/* Mobile Sticky Purchase Dock (positioned cleanly directly above BottomNav) */}
      <div className="fixed bottom-[60px] left-0 right-0 z-30 bg-[#FAF7F2]/98 border-t border-[#DDD4C2] px-3 py-2.5 sm:hidden shadow-lg">
        <div className="flex items-center gap-2 max-w-lg mx-auto">
          <div className="flex flex-col pr-1 min-w-[78px]">
            <span className="text-[10px] text-[#6B6254] font-medium">{selectedVariant.size}</span>
            <span className="text-sm font-semibold text-[#111111] tabular-nums whitespace-nowrap">
              {storeConfig.currencySymbol} {(selectedVariant.price * quantity).toLocaleString()}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!selectedVariant.inStock}
            className="flex-1 min-h-[40px] py-2 bg-[#111111] text-[#F5F0E7] hover:bg-[#C5A15B] hover:text-[#111111] text-[11px] font-semibold uppercase tracking-wider rounded-xs text-center transition-colors disabled:opacity-50"
          >
            {selectedVariant.inStock ? 'Add to Cart' : 'Sold Out'}
          </button>

          <button
            onTouchStart={() => prefetchView('checkout')}
            onClick={handleBuyNow}
            disabled={!selectedVariant.inStock}
            className="flex-1 min-h-[40px] py-2 bg-[#C5A15B] text-[#111111] text-[11px] font-semibold uppercase tracking-wider rounded-xs text-center transition-colors disabled:opacity-50"
          >
            Buy Now
          </button>
        </div>
      </div>

      {/* Review Modal */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-[#F5F0E7] w-full max-w-md rounded-sm shadow-2xl border border-[#DDD4C2] overflow-hidden">
            <div className="p-4 border-b border-[#E2D9C9] flex items-center justify-between bg-white">
              <h2 className="font-serif text-lg font-semibold text-[#111111]">
                Write a Review for {product.name}
              </h2>
              <button
                onClick={() => setIsReviewModalOpen(false)}
                className="text-xs font-semibold text-[#5C5549] hover:text-[#111111] cursor-pointer"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleReviewSubmit} className="p-5 space-y-4 text-xs bg-white">
              <div>
                <label className="block font-semibold text-[#111111] mb-1">
                  Overall Rating
                </label>
                <div className="flex items-center gap-1 text-[#C5A15B]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= reviewRating ? 'fill-current' : 'text-[#DDD4C2]'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-semibold text-[#111111] ml-2">
                    {reviewRating} of 5 Stars
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#111111] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="e.g. Tariq Mehmood"
                    className="w-full p-2.5 bg-[#FAF7F2] border border-[#DDD4C2] rounded-xs focus:outline-none focus:border-[#111111]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#111111] mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewCity}
                    onChange={(e) => setReviewCity(e.target.value)}
                    placeholder="e.g. Karachi / Lahore"
                    className="w-full p-2.5 bg-[#FAF7F2] border border-[#DDD4C2] rounded-xs focus:outline-none focus:border-[#111111]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#111111] mb-1">Headline</label>
                <input
                  type="text"
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="e.g. Exquisite oud drydown"
                  className="w-full p-2.5 bg-[#FAF7F2] border border-[#DDD4C2] rounded-xs focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#111111] mb-1">
                  Your Review *
                </label>
                <textarea
                  required
                  rows={4}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share your experience regarding projection, longevity, and scent notes..."
                  className="w-full p-2.5 bg-[#FAF7F2] border border-[#DDD4C2] rounded-xs focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsReviewModalOpen(false)}
                  className="px-4 py-2 border border-[#DDD4C2] rounded-xs font-semibold text-[#5C5549] hover:bg-[#FAF7F2] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#111111] text-[#F5F0E7] rounded-xs font-semibold uppercase tracking-wider hover:bg-[#C5A15B] hover:text-[#111111] transition-colors cursor-pointer"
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
