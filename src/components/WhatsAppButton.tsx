import React from 'react';
import { MessageSquare } from 'lucide-react';
import { STORE_CONFIG } from '../data/config';
import { Product, ProductVariant } from '../types';
import { useStore } from '../context/StoreContext';
import {
  generateProductWhatsAppMessage,
  generateCartWhatsAppMessage,
  getGeneralConciergeMessage,
  getWhatsAppUrl,
} from '../utils/whatsapp';

interface WhatsAppButtonProps {
  customText?: string;
  className?: string;
  variant?: 'floating' | 'inline' | 'productOrder';
  product?: Product;
  selectedVariant?: ProductVariant;
  quantity?: number;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  customText,
  className = '',
  variant = 'inline',
  product: propProduct,
  selectedVariant: propSelectedVariant,
  quantity = 1,
}) => {
  const {
    activeView,
    selectedProductSlug,
    productsList,
    activeVariantIndex,
    activeQuantity,
    cart,
    cartTotal,
    language,
  } = useStore();

  // Resolve target product:
  // 1. Explicitly passed prop product
  // 2. OR if currently viewing a product detail page, get that product
  // 3. OR if only 1 item in cart and in cart/checkout, resolve from cart
  const targetProduct: Product | undefined =
    propProduct ||
    (selectedProductSlug
      ? productsList.find((p) => p.slug === selectedProductSlug)
      : undefined) ||
    (activeView === 'product-detail' ? productsList[0] : undefined);

  // Resolve target variant:
  const targetVariant: ProductVariant | undefined =
    propSelectedVariant ||
    (targetProduct
      ? targetProduct.variants[activeVariantIndex] || targetProduct.variants[0]
      : undefined);

  const targetQuantity = quantity || activeQuantity || 1;

  let message = getGeneralConciergeMessage(language);

  if (targetProduct && targetVariant) {
    message = generateProductWhatsAppMessage(
      targetProduct,
      targetVariant,
      targetQuantity,
      language
    );
  } else if (cart.length > 0 && (activeView === 'cart' || activeView === 'checkout')) {
    message = generateCartWhatsAppMessage(cart, cartTotal, language);
  }

  const encodedUrl = getWhatsAppUrl(message);

  if (variant === 'floating') {
    const isProductActive = Boolean(targetProduct && targetVariant);
    return (
      <a
        href={encodedUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          isProductActive
            ? language === 'ur'
              ? `واٹس ایپ پر ${targetProduct?.nameUrdu || targetProduct?.name} کا آرڈر کریں`
              : `Order ${targetProduct?.name} on WhatsApp`
            : language === 'ur'
              ? 'واٹس ایپ پر رہنمائی حاصل کریں'
              : 'Chat with fragrance concierge on WhatsApp'
        }
        className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-30 p-3.5 bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#20bd5a] transition-all transform hover:scale-105 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-emerald-500 group"
      >
        <MessageSquare className="w-5 h-5 fill-current" />
        {isProductActive && (
          <span className="hidden sm:group-hover:inline-block absolute right-full mr-2.5 px-2.5 py-1 bg-[#141414] text-white text-[11px] font-medium whitespace-nowrap rounded-md shadow-md pointer-events-none">
            {language === 'ur' ? 'واٹس ایپ پر آرڈر کریں' : 'Order on WhatsApp'}
          </span>
        )}
      </a>
    );
  }

  if (variant === 'productOrder') {
    return (
      <a
        href={encodedUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`w-full py-3 px-4 bg-white border-2 border-[#25D366] text-[#1E7E34] hover:bg-[#F3FAF4] text-xs sm:text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-xs ${className}`}
      >
        <MessageSquare className="w-4 h-4 text-[#25D366] fill-current" />
        <span>{language === 'ur' ? 'واٹس ایپ پر آرڈر کریں' : 'Order on WhatsApp'}</span>
      </a>
    );
  }

  return (
    <a
      href={encodedUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#121212] text-[#F5EED8] hover:bg-gold-700 text-xs font-semibold rounded transition-colors ${className}`}
    >
      <MessageSquare className="w-4 h-4 text-emerald-400" />
      <span>
        {customText ||
          (language === 'ur'
            ? `واٹس ایپ پر رابطہ کریں (${STORE_CONFIG.displayWhatsapp})`
            : `CHAT ON WHATSAPP (${STORE_CONFIG.displayWhatsapp})`)}
      </span>
    </a>
  );
};
