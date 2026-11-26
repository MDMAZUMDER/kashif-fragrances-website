import React from 'react';
import { RotateCcw, ShieldAlert, MessageSquare } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getWhatsAppUrl } from '../utils/whatsapp';

export const ReturnPolicy: React.FC = () => {
  const { language, storeConfig } = useStore();

  const returnHelpMessage =
    language === 'ur'
      ? 'السلام علیکم! مجھے اپنے آرڈر کے تبادلے یا ترسیل کے مسئلے پر معاونت درکار ہے۔'
      : 'Hello KASHIF Concierge, I need assistance regarding an exchange or transit issue.';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F6D2C]">
          Client Satisfaction Guarantee
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111] mt-1">
          Returns, Exchanges & Damaged Goods Policy
        </h1>
        <p className="text-xs sm:text-sm text-[#5A5347] mt-1">
          Clear, honest policies for artisanal fragrance oils.
        </p>
      </div>

      <div className="bg-white border border-[#E5DEC9] rounded-sm p-6 space-y-6 text-xs sm:text-sm text-[#5A5347] leading-relaxed">
        <div>
          <h2 className="font-serif text-lg font-semibold text-[#111111] mb-2 flex items-center gap-2">
            <RotateCcw className="w-4 h-4 text-[#8F6D2C]" aria-hidden="true" />
            <span>7-Day Exchange Policy</span>
          </h2>
          <p>
            Due to the hygienic nature of concentrated perfume oils applied directly to skin, opened or unsealed bottles cannot be returned for resale. However, if your bottle remains sealed in its original packaging, you may request an exchange for another fragrance within 7 days of delivery.
          </p>
        </div>

        <div className="border-t border-[#EFE9D8] pt-5">
          <h2 className="font-serif text-lg font-semibold text-[#111111] mb-2 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#A02828]" aria-hidden="true" />
            <span>Transit Damage or Leakage Policy</span>
          </h2>
          <p>
            If your parcel arrives with visible leakage or broken glass due to courier mishandling:
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-[#4A4338]">
            <li>Take a clear photo or video of the damaged bottle and outer carton.</li>
            <li>Send the photo to our WhatsApp Concierge within 48 hours of delivery.</li>
            <li>We will ship an immediate replacement bottle without extra courier charges.</li>
          </ul>
        </div>

        <div className="border-t border-[#EFE9D8] pt-5">
          <h2 className="font-serif text-lg font-semibold text-[#111111] mb-2">
            Why We Recommend Discovery Sets First
          </h2>
          <p>
            Fragrance perception is deeply personal and evolves differently on each individual&apos;s skin chemistry. To avoid blind-buying full 12ml or 30ml flacons, we recommend trying our Artisanal Discovery Set first so you can experience multiple profiles comfortably at home.
          </p>
        </div>

        <div className="border-t border-[#EFE9D8] pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F5F0E7] p-5 rounded-sm border">
          <div>
            <span className="font-semibold text-[#111111] block">Need assistance with an order?</span>
            <span className="text-xs text-[#6A6050]">
              Our concierge assists with replacement and exchange inquiries via WhatsApp.
            </span>
          </div>
          <a
            href={getWhatsAppUrl(returnHelpMessage, storeConfig.whatsappNumber)}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-[#111111] text-[#F5F0E7] hover:bg-[#C5A15B] hover:text-[#111111] font-semibold text-xs uppercase tracking-wider rounded-sm transition-colors flex items-center gap-2 shrink-0"
          >
            <MessageSquare className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
            <span>{language === 'ur' ? 'واٹس ایپ پر رابطہ کریں' : 'WhatsApp Support'}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
