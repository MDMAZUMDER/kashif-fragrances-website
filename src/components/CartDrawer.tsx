import React from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  MessageSquare,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { generateCartWhatsAppMessage, getWhatsAppUrl } from '../utils/whatsapp';
import { getResponsiveImageProps } from '../utils/images';
import { prefetchView } from '../utils/routeLoaders';

export const CartDrawer: React.FC = () => {
  const {
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    cart,
    removeFromCart,
    updateCartQuantity,
    cartSubtotal,
    deliveryFee,
    cartDiscount,
    cartTotal,
    appliedCoupon,
    navigateTo,
    language,
    t,
    storeConfig,
  } = useStore();

  if (!isCartDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag Drawer"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0"
        onClick={() => setIsCartDrawerOpen(false)}
      />

      {/* Slide-over Drawer */}
      <div className="relative w-full max-w-md bg-[#F5F0E7] h-full shadow-2xl z-10 flex flex-col justify-between overflow-hidden border-l border-[#DDD4C2]">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-[#E2D9C9] flex items-center justify-between bg-[#FAF7F2]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#8F6D2C]" aria-hidden="true" />
            <h2 className="font-serif text-xl font-semibold text-[#111111]">
              {language === 'ur' ? 'آپ کا شاپنگ بیگ' : 'Shopping Bag'}
            </h2>
            <span className="text-xs text-[#6B6254] tabular-nums">
              ({cart.reduce((s, i) => s + i.quantity, 0)})
            </span>
          </div>
          <button
            onClick={() => setIsCartDrawerOpen(false)}
            aria-label="Close shopping bag"
            className="min-w-[36px] min-h-[36px] flex items-center justify-center text-[#5C5549] hover:text-[#111111] hover:bg-[#EAE2D3] rounded-sm cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-5 divide-y divide-[#E4DDD0]">
          {cart.length === 0 ? (
            <div className="h-full py-12 px-2 flex flex-col items-center justify-center text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-white border border-[#DDD4C2] flex items-center justify-center text-[#8F6D2C]">
                <ShoppingBag className="w-7 h-7 stroke-[1.4]" />
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F6D2C] block">
                  {language === 'ur' ? 'کاشف فریگرینسز' : 'KASHIF FRAGRANCES'}
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#111111]">
                  {language === 'ur' ? 'آپ کا شاپنگ بیگ خالی ہے' : 'Your Bag is Empty'}
                </h3>
                <p className="text-xs text-[#6B6254] max-w-xs mx-auto leading-relaxed">
                  {language === 'ur'
                    ? 'ہمارے خالص اور الکحل سے پاک روایتی عطریات دریافت کریں۔'
                    : 'Explore pure, 100% alcohol-free artisanal perfume oils.'}
                </p>
              </div>

              <div className="w-full bg-[#111111] border border-[#2C2820] rounded-sm p-3.5 text-[#F5F0E7] text-left flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-semibold text-[#C5A15B] uppercase tracking-[0.16em] block">
                    {language === 'ur' ? 'پہلا آرڈر پیشکش' : 'First Order Privilege'}
                  </span>
                  <strong className="text-xs font-medium text-white">
                    {language === 'ur' ? '۱۰٪ رعایت کے لیے کوڈ' : '10% OFF with code '}
                    <span className="font-mono text-[#C5A15B]">ATTAR10</span>
                  </strong>
                </div>
                <span className="px-2 py-1 border border-[#C5A15B]/40 text-[#C5A15B] rounded-xs text-[10px] font-semibold">
                  10% OFF
                </span>
              </div>

              <div className="w-full pt-1 space-y-2 text-center">
                <button
                  onClick={() => {
                    setIsCartDrawerOpen(false);
                    navigateTo('shop');
                  }}
                  className="w-full min-h-[44px] py-3 bg-[#111111] text-[#F5F0E7] hover:bg-[#C5A15B] hover:text-[#111111] text-xs font-semibold uppercase tracking-[0.14em] rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Explore Fragrances</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[11px] text-[#6B6254]">
                  Wax-sealed glass flacons · Nationwide Cash on Delivery
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item, idx) => (
                <div
                  key={`${item.product.id}-${item.selectedVariant.size}-${idx}`}
                  className="pt-4 first:pt-0 flex gap-3.5 items-center"
                >
                  <img
                    {...getResponsiveImageProps(item.product.image, '64px')}
                    alt={`${item.product.name} (${item.selectedVariant.size}) – Pure Attar Oil`}
                    loading="lazy"
                    decoding="async"
                    className="w-16 h-20 object-cover rounded-xs bg-[#EDE6D8] shrink-0 border border-[#DDD4C2]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-base font-semibold text-[#111111] truncate">
                      {language === 'ur' ? item.product.nameUrdu : item.product.name}
                    </h3>
                    <span className="text-xs text-[#6B6254] block">
                      {item.selectedVariant.size} · Pure Oil
                    </span>
                    <div className="text-xs font-semibold text-[#111111] mt-0.5 tabular-nums">
                      {storeConfig.currencySymbol} {item.selectedVariant.price.toLocaleString()}
                    </div>

                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-[#D4CBB8] rounded-xs bg-white">
                        <button
                          onClick={() =>
                            updateCartQuantity(
                              item.product.id,
                              item.selectedVariant.size,
                              item.quantity - 1
                            )
                          }
                          aria-label="Decrease quantity"
                          className="p-1.5 text-[#5C5549] hover:text-[#111111] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold tabular-nums text-[#111111]">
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
                          className="p-1.5 text-[#5C5549] hover:text-[#111111] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() =>
                          removeFromCart(item.product.id, item.selectedVariant.size)
                        }
                        className="text-[#7A7060] hover:text-[#8B2626] transition-colors p-1.5 cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-semibold text-xs sm:text-sm text-[#111111] tabular-nums">
                      {storeConfig.currencySymbol}{' '}
                      {(item.selectedVariant.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Summary */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-[#E2D9C9] bg-white space-y-3.5">
            <div className="space-y-1.5 text-xs text-[#5C5549]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-[#111111] font-medium tabular-nums">
                  {storeConfig.currencySymbol} {cartSubtotal.toLocaleString()}
                </span>
              </div>
              {cartDiscount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount ({appliedCoupon?.code})</span>
                  <span className="tabular-nums font-semibold">
                    - {storeConfig.currencySymbol} {cartDiscount.toLocaleString()}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Nationwide Shipping</span>
                <span className="text-[#111111] font-medium tabular-nums">
                  {deliveryFee === 0 ? (
                    <span className="text-emerald-700 font-semibold">FREE</span>
                  ) : (
                    `${storeConfig.currencySymbol} ${deliveryFee.toLocaleString()}`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-[#111111] pt-2 border-t border-[#EDE6D8]">
                <span>Total</span>
                <span className="tabular-nums">
                  {storeConfig.currencySymbol} {cartTotal.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onMouseEnter={() => prefetchView('checkout')}
                onTouchStart={() => prefetchView('checkout')}
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  navigateTo('checkout');
                }}
                className="w-full min-h-[44px] py-3 bg-[#111111] text-[#F5F0E7] hover:bg-[#C5A15B] hover:text-[#111111] text-xs font-semibold tracking-[0.14em] uppercase rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>
                  {t.checkout} ({storeConfig.currencySymbol} {cartTotal.toLocaleString()})
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onMouseEnter={() => prefetchView('cart')}
                onTouchStart={() => prefetchView('cart')}
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  navigateTo('cart');
                }}
                className="w-full py-2 text-xs font-medium text-[#5C5549] hover:text-[#111111] underline underline-offset-4 cursor-pointer"
              >
                View Full Shopping Bag & Coupons
              </button>

              {(() => {
                const cartMsg = generateCartWhatsAppMessage(cart, cartTotal, language);
                const whatsappCartUrl = getWhatsAppUrl(cartMsg, storeConfig.whatsappNumber);
                return (
                  <a
                    href={whatsappCartUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[40px] py-2.5 bg-white border border-[#25D366] text-[#155E2A] hover:bg-[#F3FAF4] text-xs font-semibold rounded-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#25D366]" />
                    <span>{language === 'ur' ? 'واٹس ایپ پر آرڈر کریں' : 'Order on WhatsApp'}</span>
                  </a>
                );
              })()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
