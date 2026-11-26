import React, { useState } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Tag,
  Check,
  Truck,
  MessageSquare,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_CONFIG } from '../data/config';
import { generateCartWhatsAppMessage, getWhatsAppUrl } from '../utils/whatsapp';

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
  } = useStore();

  if (!isCartDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
      {/* Backdrop */}
      <div
        className="fixed inset-0"
        onClick={() => setIsCartDrawerOpen(false)}
      />

      {/* Slide-over Drawer */}
      <div className="relative w-full max-w-md bg-[#FAF9F6] h-full shadow-2xl z-10 flex flex-col justify-between overflow-hidden">
        {/* Drawer Header */}
        <div className="p-4 border-b border-[#E6E1D4] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-gold-600" />
            <h3 className="font-serif text-lg font-bold text-[#141414]">
              {language === 'ur' ? 'آپ کا شاپنگ بیگ' : 'Shopping Bag'}
            </h3>
            <span className="text-xs text-[#7A705E]">
              ({cart.reduce((s, i) => s + i.quantity, 0)} {language === 'ur' ? 'عطر' : 'items'})
            </span>
          </div>
          <button
            onClick={() => setIsCartDrawerOpen(false)}
            className="p-1.5 text-[#555] hover:text-black rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 divide-y divide-[#EAE5D9]">
          {cart.length === 0 ? (
            /* Empty State: Clean & Minimal Luxury */
            <div className="h-full py-12 px-4 flex flex-col items-center justify-center text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-[#FAF7F0] border border-[#DDD3BE] flex items-center justify-center text-[#8C6D2C] mx-auto shadow-inner">
                <ShoppingBag className="w-8 h-8 stroke-[1.3]" />
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C6D2C] block">
                  {language === 'ur' ? 'کاشف پرفیومز' : 'KASHIF ATELIER'}
                </span>
                <h4 className="font-serif text-lg font-bold text-[#141414]">
                  {language === 'ur' ? 'آپ کا شاپنگ بیگ خالی ہے' : 'Your Bag is Empty'}
                </h4>
                <p className="text-xs text-[#736855] max-w-xs mx-auto leading-relaxed">
                  {language === 'ur'
                    ? 'ہمارے خالص اور الکحل سے پاک روایتی عطریات دریافت کریں۔'
                    : 'Discover pure, 100% alcohol-free artisanal attars.'}
                </p>
              </div>

              {/* Neat Privilege Coupon Badge */}
              <div className="w-full bg-[#1A160F] border border-[#DFC47F]/40 rounded-xl p-3 text-[#F5EED8] text-left flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-[#DFC47F] uppercase tracking-wide block">
                    {language === 'ur' ? 'پہلا آرڈر پیشکش' : '1st Order Privilege'}
                  </span>
                  <strong className="text-xs text-white">
                    {language === 'ur' ? '۱۰٪ رعایت کے لیے کوڈ' : 'Get 10% OFF: '}
                    <span className="font-mono text-[#DFC47F]">ATTAR10</span>
                  </strong>
                </div>
                <span className="px-2 py-1 bg-[#DFC47F]/20 text-[#DFC47F] border border-[#DFC47F]/30 rounded text-[10px] font-bold">
                  10% OFF
                </span>
              </div>

              <div className="w-full pt-1 space-y-1 text-center">
                <button
                  onClick={() => {
                    setIsCartDrawerOpen(false);
                    navigateTo('shop');
                  }}
                  className="w-full py-3 bg-[#141414] text-[#F3ECD8] hover:bg-[#8C6D2C] hover:text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Add more fragrances to your order</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[10px] text-[#7A705E]">
                  All bottles packaged with wax seals & cushioning
                </p>
              </div>
            </div>
          ) : (
            /* Cart Items */
            <div className="space-y-4 pt-1">
              {cart.map((item, idx) => (
                <div
                  key={`${item.product.id}-${item.selectedVariant.size}-${idx}`}
                  className="pt-3 flex gap-3.5 items-center"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded bg-[#EDE8DE] shrink-0 border border-[#DDD7C9]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif text-sm font-semibold text-[#181818] truncate">
                      {language === 'ur' ? item.product.nameUrdu : item.product.name}
                    </h4>
                    <span className="text-xs text-[#736959] block">
                      Size: <strong className="text-[#1A1A1A]">{item.selectedVariant.size}</strong> pure oil
                    </span>
                    <div className="text-xs font-bold text-[#121212] mt-0.5 tabular-nums flex items-baseline">
                      <span className="font-serif font-bold text-[#8C6D2C] mr-0.5 text-[0.9em]">₨</span>
                      <span>{item.selectedVariant.price.toLocaleString()}</span>
                    </div>

                    {/* Stepper */}
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-[#D5CFBF] rounded bg-white">
                        <button
                          onClick={() =>
                            updateCartQuantity(
                              item.product.id,
                              item.selectedVariant.size,
                              item.quantity - 1
                            )
                          }
                          aria-label="Decrease quantity"
                          className="p-1 text-[#555] hover:text-black"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold tabular-nums text-[#111]">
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
                          className="p-1 text-[#555] hover:text-black"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() =>
                          removeFromCart(item.product.id, item.selectedVariant.size)
                        }
                        className="text-[#998A7A] hover:text-[#992222] transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-bold text-xs sm:text-sm text-[#111] tabular-nums flex items-baseline">
                      <span className="font-serif font-bold text-[#8C6D2C] mr-0.5 text-[0.9em]">₨</span>
                      <span>{(item.selectedVariant.price * item.quantity).toLocaleString()}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Area with Calculations & Checkout */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-[#E6E1D4] bg-white space-y-3">
            {/* Calculations Breakdown */}
            <div className="space-y-1.5 text-xs text-[#555] pt-1">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-[#141414] font-medium tabular-nums font-mono">
                  ₨ {cartSubtotal.toLocaleString()}
                </span>
              </div>
              {cartDiscount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount ({appliedCoupon?.code})</span>
                  <span className="font-mono tabular-nums font-semibold">
                    - ₨ {cartDiscount.toLocaleString()}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Nationwide Shipping</span>
                <span className="text-[#141414] font-medium tabular-nums font-mono">
                  {deliveryFee === 0 ? (
                    <span className="text-emerald-700 font-semibold">FREE</span>
                  ) : (
                    `₨ ${deliveryFee.toLocaleString()}`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#121212] pt-1.5 border-t border-[#EDE8DC]">
                <span>Total Amount</span>
                <span className="tabular-nums font-mono flex items-baseline">
                  <span className="font-serif font-bold text-[#8C6D2C] mr-0.5">₨</span>
                  <span>{cartTotal.toLocaleString()}</span>
                </span>
              </div>
            </div>

            {/* Checkout Action Button */}
            <button
              onClick={() => {
                setIsCartDrawerOpen(false);
                navigateTo('checkout');
              }}
              className="w-full py-3 bg-[#121212] text-[#F4EDDC] hover:bg-gold-700 text-xs font-bold tracking-wider uppercase rounded transition-colors flex items-center justify-center gap-2 shadow-xs"
            >
              <span>{t.checkout} (₨ {cartTotal.toLocaleString()})</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Direct WhatsApp Order */}
            {(() => {
              const cartMsg = generateCartWhatsAppMessage(cart, cartTotal, language);
              const whatsappCartUrl = getWhatsAppUrl(cartMsg);
              return (
                <a
                  href={whatsappCartUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-white border border-[#25D366] text-[#1E7E34] hover:bg-[#F3FAF4] text-xs font-semibold rounded flex items-center justify-center gap-2 transition-colors mt-2"
                >
                  <MessageSquare className="w-4 h-4 text-[#25D366] fill-current" />
                  <span>{language === 'ur' ? 'واٹس ایپ پر آرڈر کریں' : 'Order on WhatsApp'}</span>
                </a>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
};
