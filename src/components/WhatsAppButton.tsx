import React from 'react';
import { MessageSquare } from 'lucide-react';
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
    storeConfig,
  } = useStore();

  const targetProduct: Product | undefined =
    propProduct ||
    (selectedProductSlug
      ? productsList.find((p) => p.slug === selectedProductSlug)
      : undefined) ||
    (activeView === 'product-detail' ? productsList[0] : undefined);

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

  const encodedUrl = getWhatsAppUrl(message, storeConfig.whatsappNumber);

  if (variant === 'floating') {
    const isProductActive = Boolean(targetProduct && targetVariant);
    // Avoid overlapping mobile PDP sticky purchase bar on < sm viewports
    const visibilityClass =
      activeView === 'product-detail' ? 'hidden sm:flex' : 'flex';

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
        className={`fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-30 w-12 h-12 bg-[#111111] border border-[#C5A15B]/60 text-[#F5F0E7] rounded-full shadow-lg hover:bg-[#1E7E34] hover:border-[#25D366] transition-colors items-center justify-center group ${visibilityClass}`}
      >
        <MessageSquare className="w-5 h-5 text-[#25D366] group-hover:text-white transition-colors" />
        {isProductActive && (
          <span className="hidden sm:group-hover:inline-block absolute right-full mr-3 px-2.5 py-1 bg-[#111111] text-[#F5F0E7] border border-[#2F2B23] text-[11px] font-medium whitespace-nowrap rounded-sm shadow-md pointer-events-none">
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
        className={`w-full min-h-[44px] py-3 px-4 bg-white border border-[#25D366] text-[#155E2A] hover:bg-[#F3FAF4] text-xs font-semibold uppercase tracking-wider rounded-sm flex items-center justify-center gap-2 transition-colors ${className}`}
      >
        <MessageSquare className="w-4 h-4 text-[#25D366]" />
        <span>{language === 'ur' ? 'واٹس ایپ پر آرڈر کریں' : 'Order on WhatsApp'}</span>
      </a>
    );
  }

  return (
    <a
      href={encodedUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#C5A15B] text-[#111111] hover:bg-[#D5B574] text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors ${className}`}
    >
      <MessageSquare className="w-4 h-4" />
      <span>
        {customText ||
          (language === 'ur'
            ? `واٹس ایپ پر رابطہ کریں (${storeConfig.displayWhatsapp})`
            : `CHAT ON WHATSAPP (${storeConfig.displayWhatsapp})`)}
      </span>
    </a>
  );
};
