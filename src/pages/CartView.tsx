import React, { useState } from 'react';
import {
  ShoppingBag,
  ArrowRight,
  Trash2,
  Plus,
  Minus,
  Tag,
  Truck,
  ShieldCheck,
  MessageSquare,
  ArrowLeft,
  Heart,
  CheckCircle2,
  Lock,
  Check,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  generateCartWhatsAppMessage,
  getWhatsAppUrl,
} from '../utils/whatsapp';
import { getResponsiveImageProps } from '../utils/images';
import { prefetchView } from '../utils/routeLoaders';

export const CartView: React.FC = () => {
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    cartSubtotal,
    deliveryFee,
    cartDiscount,
    cartTotal,
    appliedCoupon,
    applyCouponCode,
    removeCoupon,
    navigateTo,
    language,
    isInWishlist,
    toggleWishlist,
    showToast,
    storeConfig,
  } = useStore();

  const [couponCode, setCouponCode] = useState('');
  const [feedback, setFeedback] = useState<{ text: string; isError: boolean } | null>(null);
  const [copiedCoupon, setCopiedCoupon] = useState(false);

  const handleCopyVoucher = () => {
    navigator.clipboard?.writeText('ATTAR10');
    setCopiedCoupon(true);
    showToast(
      language === 'ur'
        ? 'کوپن کوڈ ATTAR10 کاپی ہو گیا! ۱۰٪ رعایت حاصل کریں'
        : 'Coupon code ATTAR10 copied!'
    );
    setTimeout(() => setCopiedCoupon(false), 2000);
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    const res = applyCouponCode(couponCode);
    setFeedback({ text: res.message, isError: !res.success });
    if (res.success) setCouponCode('');
  };

  const totalItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-12 sm:py-20 text-center">
        <div className="bg-white border border-[#E2D9C9] rounded-sm p-6 sm:p-10 space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#FAF7F2] border border-[#DDD4C2] flex items-center justify-center text-[#8F6D2C] mx-auto">
            <ShoppingBag className="w-7 h-7 stroke-[1.4]" />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8F6D2C] block">
              {language === 'ur' ? 'کاشف فریگرینسز' : 'KASHIF FRAGRANCES'}
            </span>
            <h1 className="font-serif text-3xl font-semibold text-[#111111]">
              {language === 'ur'
                ? 'آپ کا شاپنگ بیگ فی الوقت خالی ہے'
                : 'Your Shopping Bag is Empty'}
            </h1>
            <p className="text-xs sm:text-sm text-[#5C5549] leading-relaxed max-w-sm mx-auto">
              {language === 'ur'
                ? 'ہمارے خالص اور الکحل سے پاک روایتی شاہی عطریات دریافت کریں۔'
                : 'Discover our collection of 100% alcohol-free pure perfume oils.'}
            </p>
          </div>

          <div className="bg-[#111111] border border-[#2C2820] rounded-sm p-4 text-[#F5F0E7] text-left flex items-center justify-between gap-3">
            <div className="space-y-0.5">
              <span className="text-[10px] font-semibold text-[#C5A15B] uppercase tracking-[0.16em] block">
                {language === 'ur' ? 'پہلے آرڈر کا تحفہ' : 'First Order Privilege'}
              </span>
              <p className="font-serif text-base text-white">
                {language === 'ur'
                  ? 'پہلے آرڈر پر ۱۰٪ کی خصوصی رعایت'
                  : '10% OFF orders above ₨ 2,000'}
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyVoucher}
              className="shrink-0 flex items-center gap-1.5 px-3 py-2 bg-[#C5A15B] hover:bg-[#F5F0E7] text-[#111111] rounded-xs text-xs font-semibold font-mono uppercase tracking-wider transition-colors cursor-pointer"
            >
              {copiedCoupon ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>{language === 'ur' ? 'کاپی شدہ' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Tag className="w-3.5 h-3.5" />
                  <span>ATTAR10</span>
                </>
              )}
            </button>
          </div>

          <div>
            <a
              href="/shop"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('shop');
              }}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#111111] text-[#F5F0E7] hover:bg-[#C5A15B] hover:text-[#111111] text-xs font-semibold uppercase tracking-[0.16em] rounded-xs transition-colors cursor-pointer w-full sm:w-auto"
            >
              <span>Explore Fragrances</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="pt-5 border-t border-[#EFE9DD] grid grid-cols-1 sm:grid-cols-3 gap-3 text-left text-xs">
            <div className="bg-[#FAF7F2] border border-[#E2D9C9] rounded-xs p-3">
              <span className="font-semibold text-[#111111] block">0% Alcohol</span>
              <span className="text-[11px] text-[#5C5549]">Concentrated perfume oil</span>
            </div>
            <div className="bg-[#FAF7F2] border border-[#E2D9C9] rounded-xs p-3">
              <span className="font-semibold text-[#111111] block">Nationwide Dispatch</span>
              <span className="text-[11px] text-[#5C5549]">{storeConfig.estimatedDeliveryDays}</span>
            </div>
            <div className="bg-[#FAF7F2] border border-[#E2D9C9] rounded-xs p-3">
              <span className="font-semibold text-[#111111] block">Cash on Delivery</span>
              <span className="text-[11px] text-[#5C5549]">Pay upon package receipt</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-24 sm:pb-16 space-y-8">
      {/* Header & Step Tracker */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2D9C9] pb-5">
        <div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#6B6254] mb-1">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('home');
              }}
              className="hover:text-[#111111] transition-colors flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{language === 'ur' ? 'ہوم' : 'Home'}</span>
            </a>
            <span className="text-[#C5BDB0]" aria-hidden="true">/</span>
            <span className="text-[#111111] font-medium" aria-current="page">
              {language === 'ur' ? 'شاپنگ بیگ' : 'Shopping Bag'}
            </span>
          </nav>
          <div className="flex items-baseline gap-3">
            <h1 className="font-serif text-3xl font-semibold text-[#111111]">
              {language === 'ur' ? 'آپ کا شاپنگ بیگ' : 'Shopping Bag'}
            </h1>
            <span className="text-xs font-medium text-[#5C5549] tabular-nums">
              ({totalItemCount} {totalItemCount === 1 ? 'item' : 'items'})
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="text-[#111111] border-b-2 border-[#C5A15B] pb-1">1. Bag</span>
          <span className="text-[#B8AE9D]">→</span>
          <span className="text-[#7A7060] pb-1">2. Checkout</span>
          <span className="text-[#B8AE9D]">→</span>
          <span className="text-[#7A7060] pb-1">3. Confirmation</span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-3">
          {cart.map((item, idx) => {
            const isFav = isInWishlist(item.product.id);
            const itemTotal = item.selectedVariant.price * item.quantity;

            return (
              <div
                key={`${item.product.id}-${item.selectedVariant.size}-${idx}`}
                className="bg-white border border-[#E2D9C9] rounded-sm p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <a
                    href={`/product/${item.product.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('product-detail', { slug: item.product.slug });
                    }}
                    className="w-20 h-24 rounded-xs overflow-hidden bg-[#EFE9DD] border border-[#DDD4C2] shrink-0 cursor-pointer block"
                  >
                    <img
                      {...getResponsiveImageProps(item.product.image, '80px')}
                      alt={`${item.product.name} (${item.selectedVariant.size}) – Pure Attar Oil`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </a>

                  <div className="min-w-0 space-y-1">
                    <span className="text-[10px] font-semibold text-[#8F6D2C] uppercase tracking-[0.16em] block">
                      {item.product.fragranceFamily} · {item.product.gender}
                    </span>
                    <h2 className="font-serif text-lg font-semibold text-[#111111]">
                      <a
                        href={`/product/${item.product.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo('product-detail', { slug: item.product.slug });
                        }}
                        className="hover:text-[#8F6D2C] cursor-pointer transition-colors"
                      >
                        {language === 'ur' && item.product.nameUrdu
                          ? item.product.nameUrdu
                          : item.product.name}
                      </a>
                    </h2>
                    <div className="flex items-center gap-2 text-xs text-[#5C5549]">
                      <span className="px-2 py-0.5 bg-[#FAF7F2] border border-[#DDD4C2] rounded-xs text-[#111111] font-medium">
                        {item.selectedVariant.size}
                      </span>
                      <span className="tabular-nums">
                        {storeConfig.currencySymbol} {item.selectedVariant.price.toLocaleString()} each
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:flex-col sm:items-end gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#EFE9DD]">
                  <div className="flex items-center border border-[#D4CBB8] rounded-xs bg-[#FAF7F2]">
                    <button
                      onClick={() =>
                        updateCartQuantity(
                          item.product.id,
                          item.selectedVariant.size,
                          item.quantity - 1
                        )
                      }
                      aria-label="Decrease quantity"
                      className="p-2 text-[#5C5549] hover:text-[#111111] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-semibold text-[#111111] tabular-nums min-w-[28px] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateCartQuantity(
                          item.product.id,
                          item.selectedVariant.size,
                          item.quantity + 1
                        )
                      }
                      aria-label="Increase quantity"
                      className="p-2 text-[#5C5549] hover:text-[#111111] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-base text-[#111111] tabular-nums">
                      {storeConfig.currencySymbol} {itemTotal.toLocaleString()}
                    </span>

                    <div className="flex items-center gap-1 border-l border-[#E2D9C9] pl-2">
                      <button
                        onClick={() => toggleWishlist(item.product.id)}
                        aria-label="Save to wishlist"
                        className="p-1.5 text-[#7A7060] hover:text-[#8B2626] cursor-pointer"
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-[#8B2626] text-[#8B2626]' : ''}`} />
                      </button>
                      <button
                        onClick={() =>
                          removeFromCart(item.product.id, item.selectedVariant.size)
                        }
                        aria-label="Remove item"
                        className="p-1.5 text-[#7A7060] hover:text-[#8B2626] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="pt-2">
            <a
              href="/shop"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('shop');
              }}
              className="text-xs font-semibold text-[#111111] hover:text-[#8F6D2C] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{language === 'ur' ? 'مزید دیکھئے' : 'Continue Shopping'}</span>
            </a>
          </div>
        </div>

        {/* Summary Card */}
        <aside aria-label="Order Summary" className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="bg-white border border-[#E2D9C9] rounded-sm p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-[#EFE9DD] pb-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-[#8F6D2C]" />
                <h2 className="font-serif text-xl font-semibold text-[#111111]">
                  {language === 'ur' ? 'آرڈر کا خلاصہ' : 'Order Summary'}
                </h2>
              </div>
              <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-800">
                <Lock className="w-3 h-3" />
                <span>Guest Checkout</span>
              </span>
            </div>

            {/* Coupon */}
            <div>
              {appliedCoupon ? (
                <div className="flex items-center justify-between p-3 bg-emerald-50 border border-emerald-200 rounded-xs text-xs text-emerald-900">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <div>
                      <span className="font-semibold uppercase tracking-wider">{appliedCoupon.code}</span>
                      <span className="block text-[11px] text-emerald-800">
                        {appliedCoupon.description}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs font-semibold text-emerald-900 underline ml-2 cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <form onSubmit={handleApply} className="flex gap-2">
                    <input
                      type="text"
                      aria-label={language === 'ur' ? 'کوپن کوڈ' : 'Promo code'}
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder={language === 'ur' ? 'کوپن کوڈ درج کریں' : 'Promo code (e.g. ATTAR10)'}
                      className="flex-1 px-3 py-2.5 text-xs uppercase bg-[#FAF7F2] border border-[#D4CBB8] rounded-xs focus:outline-none focus:border-[#111111]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 bg-[#111111] text-[#F5F0E7] text-xs font-semibold uppercase tracking-wider rounded-xs hover:bg-[#C5A15B] hover:text-[#111111] transition-colors cursor-pointer shrink-0"
                    >
                      Apply
                    </button>
                  </form>

                  <div className="flex items-center justify-between text-[11px] text-[#5C5549]">
                    <span>Available offer:</span>
                    <button
                      type="button"
                      onClick={() => {
                        setCouponCode('ATTAR10');
                        const res = applyCouponCode('ATTAR10');
                        setFeedback({ text: res.message, isError: !res.success });
                      }}
                      className="text-[#8F6D2C] font-semibold hover:underline cursor-pointer"
                    >
                      Apply ATTAR10 (10% OFF)
                    </button>
                  </div>

                  {feedback && (
                    <p
                      className={`text-[11px] ${
                        feedback.isError ? 'text-[#8B2626]' : 'text-emerald-800 font-medium'
                      }`}
                    >
                      {feedback.text}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-2.5 text-xs text-[#5C5549] border-t border-[#EFE9DD] pt-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-[#111111] font-medium tabular-nums">
                  {storeConfig.currencySymbol} {cartSubtotal.toLocaleString()}
                </span>
              </div>

              {cartDiscount > 0 && (
                <div className="flex justify-between text-emerald-800">
                  <span>Discount ({appliedCoupon?.code})</span>
                  <span className="tabular-nums font-semibold">
                    - {storeConfig.currencySymbol} {cartDiscount.toLocaleString()}
                  </span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Nationwide Delivery</span>
                <span className="text-[#111111] font-medium tabular-nums">
                  {deliveryFee === 0 ? (
                    <span className="text-emerald-800 font-semibold">FREE</span>
                  ) : (
                    `${storeConfig.currencySymbol} ${deliveryFee.toLocaleString()}`
                  )}
                </span>
              </div>

              <div className="pt-3 border-t border-[#E2D9C9] flex justify-between items-baseline">
                <span className="text-sm font-semibold text-[#111111]">Total Payable</span>
                <span className="font-semibold text-2xl text-[#111111] tabular-nums">
                  {storeConfig.currencySymbol} {cartTotal.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                onMouseEnter={() => prefetchView('checkout')}
                onTouchStart={() => prefetchView('checkout')}
                onClick={() => navigateTo('checkout')}
                className="w-full min-h-[46px] py-3.5 bg-[#111111] text-[#F5F0E7] hover:bg-[#C5A15B] hover:text-[#111111] text-xs font-semibold uppercase tracking-[0.16em] rounded-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {(() => {
                const cartMsg = generateCartWhatsAppMessage(cart, cartTotal, language);
                const whatsappCartUrl = getWhatsAppUrl(cartMsg, storeConfig.whatsappNumber);
                return (
                  <a
                    href={whatsappCartUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[42px] py-3 bg-white border border-[#25D366] text-[#155E2A] hover:bg-[#F3FAF4] text-xs font-semibold rounded-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#25D366]" />
                    <span>{language === 'ur' ? 'واٹس ایپ پر آرڈر کریں' : 'Order on WhatsApp'}</span>
                  </a>
                );
              })()}
            </div>

            <div className="pt-2 border-t border-[#EFE9DD] flex items-center justify-center gap-3 text-[11px] text-[#6B6254]">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8F6D2C]" />
                Pure Attar Oils
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-[#8F6D2C]" />
                Cash on Delivery
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
