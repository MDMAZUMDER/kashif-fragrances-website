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
  Sparkles,
  ArrowLeft,
  Heart,
  Droplet,
  CheckCircle2,
  Lock,
  Gift,
  Copy,
  Check,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_CONFIG } from '../data/config';
import {
  generateCartWhatsAppMessage,
  getWhatsAppUrl,
} from '../utils/whatsapp';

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
    t,
    addToCart,
    productsList,
    isInWishlist,
    toggleWishlist,
    showToast,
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
        : 'Coupon code ATTAR10 copied! 10% discount activated'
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

  // If bag is empty: Minimalist & Elegant with a Tasteful Promotional Privilege
  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-12 sm:py-20 text-center">
        <div className="bg-white border border-[#EBE5D8] rounded-3xl p-6 sm:p-12 shadow-xs space-y-6">
          {/* Subtle Aesthetic Icon */}
          <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-gradient-to-b from-[#FAF7F0] to-[#EFE8D8] border border-[#DDD3BE] flex items-center justify-center text-[#8C6D2C] mx-auto shadow-inner">
            <ShoppingBag className="w-8 h-8 sm:w-9 sm:h-9 stroke-[1.3] text-[#8C6D2C]" />
          </div>

          {/* Heading & Subtitle */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#8C6D2C] block">
              {language === 'ur' ? 'کاشف پرفیومز لاہور' : 'KASHIF ATELIER'}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141414]">
              {language === 'ur'
                ? 'آپ کا شاپنگ بیگ فی الوقت خالی ہے'
                : 'Your Shopping Bag is Empty'}
            </h2>
            <p className="text-xs sm:text-sm text-[#736855] leading-relaxed max-w-sm mx-auto">
              {language === 'ur'
                ? 'لاہور کے خالص اور الکحل سے پاک روایتی شاہی عطریات دریافت کریں۔'
                : 'Discover our collection of 100% alcohol-free pure perfume oils.'}
            </p>
          </div>

          {/* Tasteful Promotional Privilege Ticket */}
          <div className="bg-gradient-to-r from-[#211B13] via-[#1B160E] to-[#261F15] border border-[#DFC47F]/40 rounded-2xl p-4 sm:p-5 text-[#F5EED8] text-left relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 -mt-6 -mr-6 w-24 h-24 bg-radial from-[#DFC47F]/20 to-transparent rounded-full pointer-events-none" />

            <div className="flex items-center justify-between gap-3 relative z-10">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1 text-[10px] font-bold text-[#DFC47F] uppercase tracking-wider">
                  <Sparkles className="w-3 h-3 text-[#DFC47F]" />
                  <span>
                    {language === 'ur' ? 'پہلے آرڈر کا تحفہ' : 'First Order Privilege'}
                  </span>
                </div>
                <h4 className="font-serif text-sm sm:text-base font-bold text-white tracking-tight">
                  {language === 'ur'
                    ? 'پہلے آرڈر پر ۱۰٪ کی خصوصی رعایت'
                    : 'Get 10% OFF Your First Order'}
                </h4>
                <p className="text-[11px] text-[#CFC4AE]">
                  {language === 'ur'
                    ? 'چیک آؤٹ پر کوڈ لگائیں اور رعایت پائیں'
                    : 'Use code at checkout on any artisanal attar'}
                </p>
              </div>

              {/* Coupon Code Pill */}
              <button
                type="button"
                onClick={handleCopyVoucher}
                className="shrink-0 flex items-center gap-1.5 px-3 py-2 bg-[#DFC47F] hover:bg-[#F0D896] text-[#141414] rounded-xl text-xs font-bold font-mono uppercase tracking-wider transition-all shadow-xs cursor-pointer active:scale-95"
                title="Click to copy voucher code"
              >
                {copiedCoupon ? (
                  <>
                    <Check className="w-3.5 h-3.5 stroke-[2.5] text-[#141414]" />
                    <span className="font-sans font-bold text-[11px]">
                      {language === 'ur' ? 'کاپی شدہ!' : 'Copied!'}
                    </span>
                  </>
                ) : (
                  <>
                    <Tag className="w-3.5 h-3.5" />
                    <span>ATTAR10</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Clean Primary Action */}
          <div className="pt-1">
            <button
              onClick={() => navigateTo('shop')}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#141414] text-[#F5EED8] hover:bg-[#8C6D2C] hover:text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md active:scale-98 cursor-pointer w-full sm:w-auto"
            >
              <span>Add more fragrances to your order</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[11px] text-[#7A705E] mt-2">
              All bottles packaged with wax seals & cushioning
            </p>
          </div>

          {/* Requested Trust Perks (Shown ONLY when bag is empty) */}
          <div className="pt-5 border-t border-[#F2ECE1] grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
            <div className="bg-[#FAF8F5] border border-[#ECE5D8] rounded-xl p-3 flex flex-col justify-center">
              <span className="text-xs font-bold text-[#141414] block">
                100% Pure & Alcohol Free
              </span>
              <span className="text-[11px] text-[#736855]">
                Concentrated pure perfume oil
              </span>
            </div>

            <div className="bg-[#FAF8F5] border border-[#ECE5D8] rounded-xl p-3 flex flex-col justify-center">
              <span className="text-xs font-bold text-[#141414] block">
                Nationwide Delivery
              </span>
              <span className="text-[11px] text-[#736855]">
                TCS / Leopards courier (2-4 days)
              </span>
            </div>

            <div className="bg-[#FAF8F5] border border-[#ECE5D8] rounded-xl p-3 flex flex-col justify-center">
              <span className="text-xs font-bold text-[#141414] block">
                Cash on Delivery
              </span>
              <span className="text-[11px] text-[#736855]">
                Pay safely upon package delivery
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Active Cart View
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
      {/* Sleek Breadcrumb & Step Tracker */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAE4D7] pb-5">
        <div>
          <nav className="flex items-center gap-2 text-xs text-[#7A705E] mb-1">
            <button
              onClick={() => navigateTo('home')}
              className="hover:text-[#121212] transition-colors flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{language === 'ur' ? 'ہوم' : 'Home'}</span>
            </button>
            <span className="text-[#CCC]">/</span>
            <span className="text-[#141414] font-semibold">
              {language === 'ur' ? 'شاپنگ بیگ' : 'Shopping Bag'}
            </span>
          </nav>
          <div className="flex items-baseline gap-3">
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#141414] tracking-tight">
              {language === 'ur' ? 'آپ کا شاپنگ بیگ' : 'Shopping Bag'}
            </h1>
            <span className="px-2.5 py-0.5 bg-[#F2EDE1] text-[#7A673B] text-xs font-bold rounded-full border border-[#DFD6C2] tabular-nums">
              {totalItemCount} {language === 'ur' ? 'اشیاء' : totalItemCount === 1 ? 'item' : 'items'}
            </span>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-2 text-xs font-semibold">
          <div className="flex items-center gap-1.5 text-[#141414] bg-[#F4EFE3] px-3 py-1.5 rounded-full border border-[#DECFA9]">
            <span className="w-4 h-4 rounded-full bg-[#8C6D2C] text-white flex items-center justify-center text-[10px] font-bold">
              1
            </span>
            <span>{language === 'ur' ? 'بیگ' : 'Bag'}</span>
          </div>
          <span className="text-[#CCC]">→</span>
          <div className="flex items-center gap-1.5 text-[#888] px-2 py-1">
            <span className="w-4 h-4 rounded-full bg-[#E5DFD0] text-[#777] flex items-center justify-center text-[10px]">
              2
            </span>
            <span>{language === 'ur' ? 'چیک آؤٹ' : 'Checkout'}</span>
          </div>
          <span className="text-[#CCC]">→</span>
          <div className="flex items-center gap-1.5 text-[#888] px-2 py-1">
            <span className="w-4 h-4 rounded-full bg-[#E5DFD0] text-[#777] flex items-center justify-center text-[10px]">
              3
            </span>
            <span>{language === 'ur' ? 'تصدیق' : 'Confirmation'}</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Items (7 cols) + Order Summary (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column: Cart Items (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="space-y-3">
            {cart.map((item, idx) => {
              const isFav = isInWishlist(item.product.id);
              const itemTotal = item.selectedVariant.price * item.quantity;

              return (
                <div
                  key={`${item.product.id}-${item.selectedVariant.size}-${idx}`}
                  className="bg-white border border-[#E9E3D6] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-5 items-start sm:items-center justify-between hover:shadow-xs transition-shadow relative overflow-hidden"
                >
                  {/* Product Image & Badges */}
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    <div
                      onClick={() =>
                        navigateTo('product-detail', { slug: item.product.slug })
                      }
                      className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-[#F7F3E9] border border-[#E5DEC7] shrink-0 cursor-pointer group"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute bottom-1 left-1 bg-black/75 text-white text-[8px] font-bold uppercase px-1.5 py-0.5 rounded tracking-wider">
                        Pure Oil
                      </span>
                    </div>

                    {/* Title & Info on mobile */}
                    <div className="flex-1 min-w-0 sm:hidden">
                      <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#8C6D2C] uppercase tracking-wider">
                        <span>{item.product.fragranceFamily}</span>
                      </div>
                      <h3
                        onClick={() =>
                          navigateTo('product-detail', { slug: item.product.slug })
                        }
                        className="font-serif text-base font-bold text-[#141414] hover:text-[#8C6D2C] cursor-pointer transition-colors truncate"
                      >
                        {language === 'ur' && item.product.nameUrdu
                          ? item.product.nameUrdu
                          : item.product.name}
                      </h3>
                      <span className="inline-block mt-0.5 px-2 py-0.5 bg-[#FAF6EC] border border-[#E7DECB] text-[#555] rounded text-[11px] font-medium">
                        {item.selectedVariant.size}
                      </span>
                      <div className="text-xs font-bold text-[#141414] tabular-nums font-mono mt-1">
                        <span className="font-serif text-[#8C6D2C] mr-0.5">₨</span>
                        {item.selectedVariant.price.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* Middle Column: Details (Tablet / Desktop) */}
                  <div className="hidden sm:block flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-[#8C6D2C] uppercase tracking-wider">
                      <span>{item.product.fragranceFamily}</span>
                      <span>·</span>
                      <span className="text-[#888] font-normal normal-case">
                        {item.product.gender}
                      </span>
                    </div>

                    <h3
                      onClick={() =>
                        navigateTo('product-detail', { slug: item.product.slug })
                      }
                      className="font-serif text-base sm:text-lg font-bold text-[#141414] hover:text-[#8C6D2C] cursor-pointer transition-colors"
                    >
                      {language === 'ur' && item.product.nameUrdu
                        ? item.product.nameUrdu
                        : item.product.name}
                    </h3>

                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-[#FAF6EC] border border-[#E7DECB] text-[#555] rounded text-[11px] font-medium">
                        {item.selectedVariant.size}
                      </span>
                      <span className="text-xs text-[#7A705E] tabular-nums font-mono">
                        ₨ {item.selectedVariant.price.toLocaleString()} each
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Quantity Stepper & Price */}
                  <div className="w-full sm:w-auto flex items-center justify-between sm:flex-col sm:items-end gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#F4EFE6]">
                    {/* Stepper */}
                    <div className="flex items-center border border-[#DDD5C5] rounded-xl bg-[#FAF9F5] shadow-2xs overflow-hidden">
                      <button
                        onClick={() =>
                          updateCartQuantity(
                            item.product.id,
                            item.selectedVariant.size,
                            item.quantity - 1
                          )
                        }
                        aria-label="Decrease quantity"
                        className="p-2 text-[#555] hover:text-black hover:bg-[#EFECE5] transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold text-[#141414] tabular-nums select-none min-w-[28px] text-center">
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
                        className="p-2 text-[#555] hover:text-black hover:bg-[#EFECE5] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Subtotal & Action icons */}
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="text-right">
                        <span className="font-sans font-bold text-base sm:text-lg text-[#141414] tabular-nums flex items-baseline">
                          <span className="font-serif font-bold text-[#8C6D2C] mr-0.5">₨</span>
                          <span>{itemTotal.toLocaleString()}</span>
                        </span>
                      </div>

                      <div className="flex items-center gap-1 border-l border-[#EAE3D6] pl-2 sm:pl-3">
                        <button
                          onClick={() => toggleWishlist(item.product.id)}
                          title={isFav ? 'Remove from wishlist' : 'Save for later'}
                          aria-label="Save for later"
                          className="p-1.5 text-[#888] hover:text-[#B53A3A] transition-colors rounded hover:bg-[#F7F3E9] cursor-pointer"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              isFav ? 'fill-[#B53A3A] text-[#B53A3A]' : ''
                            }`}
                          />
                        </button>
                        <button
                          onClick={() =>
                            removeFromCart(item.product.id, item.selectedVariant.size)
                          }
                          title="Remove item"
                          aria-label="Remove item"
                          className="p-1.5 text-[#888] hover:text-[#B53A3A] transition-colors rounded hover:bg-[#FDF2F2] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Simple Back to Shop Link */}
          <div className="pt-2">
            <button
              onClick={() => navigateTo('shop')}
              className="text-xs font-semibold text-[#141414] hover:text-[#8C6D2C] inline-flex items-center gap-1.5 transition-colors cursor-pointer group"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <span>
                {language === 'ur' ? 'مزید دیکھئے' : 'Continue Shopping'}
              </span>
            </button>
          </div>
        </div>

        {/* Right Column: Order Summary Card (5 cols - Sticky) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <div className="bg-white border border-[#E8E2D5] rounded-3xl p-6 sm:p-7 space-y-6 shadow-sm">
            {/* Card Header */}
            <div className="flex items-center justify-between border-b border-[#EFEBE1] pb-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#8C6D2C]" />
                <h2 className="font-serif text-lg sm:text-xl font-bold text-[#141414]">
                  {language === 'ur' ? 'آرڈر کا خلاصہ' : 'Order Summary'}
                </h2>
              </div>
              <div className="flex items-center gap-1 text-[10px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                <Lock className="w-3 h-3" />
                <span>{language === 'ur' ? 'محفوظ چیک آؤٹ' : 'Secure Checkout'}</span>
              </div>
            </div>

            {/* Coupon Code Section */}
            <div>
              {appliedCoupon ? (
                <div className="flex items-center justify-between p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div>
                      <span className="font-bold uppercase tracking-wider">{appliedCoupon.code}</span>
                      <span className="block text-[11px] text-emerald-700">
                        {appliedCoupon.description}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs font-bold text-emerald-800 hover:text-emerald-950 underline ml-2 cursor-pointer"
                  >
                    {language === 'ur' ? 'ہٹائیں' : 'Remove'}
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <form onSubmit={handleApply} className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder={language === 'ur' ? 'کوپن کوڈ درج کریں' : 'Coupon code (e.g. ATTAR10)'}
                        className="w-full px-3.5 py-2.5 text-xs uppercase bg-[#FAF9F6] border border-[#DDD6C6] rounded-xl focus:outline-none focus:border-[#8C6D2C] focus:ring-1 focus:ring-[#8C6D2C] transition-all"
                      />
                      <Tag className="w-3.5 h-3.5 text-[#AAA] absolute right-3 top-3 pointer-events-none" />
                    </div>
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-[#141414] text-[#F5EED8] text-xs font-bold uppercase rounded-xl hover:bg-[#8C6D2C] hover:text-white transition-colors cursor-pointer shrink-0 shadow-xs"
                    >
                      {language === 'ur' ? 'لاگو کریں' : 'Apply'}
                    </button>
                  </form>

                  {/* Suggest ATTAR10 Chip */}
                  <div className="flex items-center justify-between text-[11px] text-[#7A705E] px-1">
                    <span>{language === 'ur' ? 'خصوصی پیشکش:' : 'Special Offer:'}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setCouponCode('ATTAR10');
                        applyCouponCode('ATTAR10');
                      }}
                      className="text-[#8C6D2C] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3 text-gold-600" />
                      <span>{language === 'ur' ? 'ATTAR10 سے ۱۰٪ رعایت لیں' : 'Use ATTAR10 for 10% OFF'}</span>
                    </button>
                  </div>

                  {feedback && (
                    <p
                      className={`text-[11px] px-1 ${
                        feedback.isError ? 'text-[#B53A3A]' : 'text-emerald-700 font-medium'
                      }`}
                    >
                      {feedback.text}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Financial Breakdown */}
            <div className="space-y-3 text-xs text-[#555] border-t border-[#EFEBE1] pt-4">
              <div className="flex justify-between items-center">
                <span>{language === 'ur' ? 'اشیاء کی کل قیمت' : 'Items Subtotal'}</span>
                <span className="text-[#141414] font-medium tabular-nums font-mono">
                  ₨ {cartSubtotal.toLocaleString()}
                </span>
              </div>

              {cartDiscount > 0 && (
                <div className="flex justify-between items-center text-emerald-800 bg-emerald-50/70 px-2 py-1 rounded-md">
                  <span>
                    {language === 'ur'
                      ? `کوپن رعایت (${appliedCoupon?.code})`
                      : `Coupon Discount (${appliedCoupon?.code})`}
                  </span>
                  <span className="font-mono tabular-nums font-bold">
                    - ₨ {cartDiscount.toLocaleString()}
                  </span>
                </div>
              )}

              <div className="flex justify-between items-center">
                <span>{language === 'ur' ? 'ملک گیر ترسیل (ڈیلیوری)' : 'Nationwide Delivery'}</span>
                <span className="text-[#141414] font-medium tabular-nums font-mono">
                  {deliveryFee === 0 ? (
                    <span className="text-emerald-700 font-bold uppercase tracking-wider">
                      {language === 'ur' ? 'مفت' : 'FREE'}
                    </span>
                  ) : (
                    `₨ ${deliveryFee.toLocaleString()}`
                  )}
                </span>
              </div>

              <div className="pt-3 border-t border-[#EAE3D4] flex justify-between items-baseline">
                <div>
                  <span className="text-sm font-bold text-[#141414] block">
                    {language === 'ur' ? 'کل قابل ادائیگی رقم' : 'Total Payable'}
                  </span>
                  <span className="text-[10px] text-[#7A705E]">
                    {language === 'ur' ? 'تمام ٹیکس و پیکنگ شامل ہے' : 'All taxes & packaging included'}
                  </span>
                </div>
                <div className="text-right">
                  <span className="font-sans font-bold text-xl sm:text-2xl text-[#141414] tabular-nums flex items-baseline justify-end">
                    <span className="font-serif font-bold text-[#8C6D2C] mr-1">₨</span>
                    <span>{cartTotal.toLocaleString()}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Action CTA Buttons */}
            <div className="space-y-2.5 pt-2">
              {/* Primary: Proceed to Checkout */}
              <button
                onClick={() => navigateTo('checkout')}
                className="w-full py-4 bg-[#141414] text-[#F5EED8] hover:bg-[#8C6D2C] hover:text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer group active:scale-98"
              >
                <span>
                  {language === 'ur'
                    ? 'چیک آؤٹ کے لیے آگے بڑھیں'
                    : 'PROCEED TO GUEST CHECKOUT'}
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Direct 1-Click WhatsApp Order */}
              {(() => {
                const cartMsg = generateCartWhatsAppMessage(cart, cartTotal, language);
                const whatsappCartUrl = getWhatsAppUrl(cartMsg);
                return (
                  <a
                    href={whatsappCartUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 bg-white border-2 border-[#25D366] text-[#1E7E34] hover:bg-[#F2FAF4] text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-xs"
                  >
                    <MessageSquare className="w-4 h-4 text-[#25D366] fill-current" />
                    <span>
                      {language === 'ur'
                        ? 'واٹس ایپ پر آرڈر کریں'
                        : 'Order on WhatsApp'}
                    </span>
                  </a>
                );
              })()}
            </div>

            {/* Micro Trust Seals */}
            <div className="pt-2 border-t border-[#F2ECE1] flex items-center justify-center gap-3 text-[11px] text-[#7A705E]">
              <span className="flex items-center gap-1 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8C6D2C]" />
                {language === 'ur' ? 'اصلی پاکستانی عطریات' : '100% Authentic'}
              </span>
              <span>·</span>
              <span className="flex items-center gap-1 font-medium">
                <Truck className="w-3.5 h-3.5 text-[#8C6D2C]" />
                {language === 'ur' ? 'کیش آن ڈیلیوری' : 'Cash on Delivery'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
