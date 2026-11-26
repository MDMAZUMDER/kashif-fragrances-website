import React from 'react';
import { RotateCcw, ShieldAlert, CheckCircle2, MessageSquare } from 'lucide-react';
import { STORE_CONFIG } from '../data/config';
import { useStore } from '../context/StoreContext';

export const ReturnPolicy: React.FC = () => {
  const { navigateTo, language } = useStore();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div>
        <span className="text-xs font-semibold uppercase tracking-widest text-gold-700">
          Client Satisfaction Guarantee
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#141414] mt-1">
          Returns, Exchanges & Damaged Goods Policy
        </h1>
        <p className="text-xs text-[#7A705E] mt-0.5">
          Clear, honest policies for artisanal fragrance oils.
        </p>
      </div>

      <div className="bg-white border border-[#E8E4DA] rounded-lg p-6 space-y-6 text-xs text-[#555] leading-relaxed">
        <div>
          <h2 className="font-serif text-base font-bold text-[#141414] mb-2 flex items-center gap-2">
            <RotateCcw className="w-4 h-4 text-gold-700" />
            <span>7-Day Exchange Policy</span>
          </h2>
          <p>
            Due to the hygienic nature of concentrated perfume oils applied directly to human skin, opened or unsealed bottles cannot be returned for resale. However, if your bottle remains sealed in its original cellophane and wax wrap, you may request an exchange for another fragrance within 7 days of delivery.
          </p>
        </div>

        <div className="border-t border-[#F0ECE2] pt-4">
          <h2 className="font-serif text-base font-bold text-[#141414] mb-2 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#A02828]" />
            <span>Transit Damage or Leakage Policy</span>
          </h2>
          <p>
            If your parcel arrives with visible leakage or broken glass due to courier mishandling:
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1 text-[#444]">
            <li>Take a clear photo or video of the damaged bottle and outer carton.</li>
            <li>Send the photo to our WhatsApp Concierge within 48 hours of delivery.</li>
            <li>We will ship an immediate free replacement bottle without any extra courier charges.</li>
          </ul>
        </div>

        <div className="border-t border-[#F0ECE2] pt-4">
          <h2 className="font-serif text-base font-bold text-[#141414] mb-2">
            Why We Recommend Discovery Sets First
          </h2>
          <p>
            Fragrance perception is deeply personal and evolves differently on each individual&apos;s skin chemistry. To avoid blind-buying full 12ml or 30ml flacons, we strongly recommend our 5 × 3ml Artisanal Discovery Set so you can test five masterworks at minimal investment.
          </p>
        </div>

        <div className="border-t border-[#F0ECE2] pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#FAF7F0] p-4 rounded">
          <div>
            <span className="font-bold text-[#141414] block">Need assistance with an order?</span>
            <span className="text-[11px] text-[#7A705E]">
              Our concierge resolves replacement requests within 24 hours.
            </span>
          </div>
          <a
            href={`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
              language === 'ur'
                ? 'السلام علیکم! مجھے اپنے آرڈر کے تبادلے یا ترسیل کے مسئلے پر معاونت درکار ہے۔'
                : 'Hello KASHIF Concierge, I need assistance regarding an exchange or transit issue.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-[#25D366] text-white font-semibold text-xs rounded hover:bg-[#20bd5a] transition-colors flex items-center gap-1.5 shrink-0"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>{language === 'ur' ? 'واٹس ایپ پر رابطہ کریں' : 'WhatsApp Support'}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
