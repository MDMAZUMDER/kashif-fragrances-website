import React from 'react';
import { STORE_CONFIG } from '../data/config';
import { useStore } from '../context/StoreContext';
import { ShieldCheck, Truck, RotateCcw, MessageSquare } from 'lucide-react';
import { Logo } from './Logo';
import { getWhatsAppUrl, getGeneralConciergeMessage } from '../utils/whatsapp';

export const Footer: React.FC = () => {
  const { navigateTo, language } = useStore();

  return (
    <footer className="bg-[#121212] text-[#D8CFBC] pt-8 sm:pt-12 pb-24 sm:pb-12 border-t border-[#2A2A2A] text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
        {/* Desktop Main Grid (hidden on mobile as requested) */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Brand Col (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-3.5">
            <div onClick={() => navigateTo('home')} className="cursor-pointer inline-block">
              <Logo size="lg" theme="dark" />
            </div>
            <span className="font-urdu text-sm text-[#DFC47F] block">
              {STORE_CONFIG.brandNameUrdu} · {STORE_CONFIG.taglineUrdu}
            </span>
            <p className="text-[#A89E8C] text-xs leading-relaxed max-w-sm">
              Artisanal Pakistani Attars and pure non-alcoholic perfume oils distilled from wild agarwood, sheer musk, Kashmiri saffron, and Damascena roses. Dispatched nationwide with Cash on Delivery.
            </p>
            <div className="pt-2 text-[11px] text-[#8C8271]">
              <span>Studio: {STORE_CONFIG.officeAddress}</span>
            </div>
          </div>

          {/* Customer Care & Policies */}
          <div className="space-y-2.5">
            <span className="font-semibold text-white uppercase tracking-wider text-[11px] block">
              Customer Services
            </span>
            <ul className="space-y-1.5 text-[#B5AB99]">
              <li>
                <button
                  onClick={() => navigateTo('order-tracking')}
                  className="hover:text-white transition-colors text-gold-300 font-medium"
                >
                  Track Your Order Live
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('shipping')}
                  className="hover:text-white transition-colors"
                >
                  Shipping & COD Information
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('returns')}
                  className="hover:text-white transition-colors"
                >
                  Returns & Exchange Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('faq')}
                  className="hover:text-white transition-colors"
                >
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('account')}
                  className="hover:text-white transition-colors"
                >
                  My Account & Orders
                </button>
              </li>
              <li className="pt-1">
                <button
                  onClick={() => navigateTo('admin')}
                  className="text-[11px] text-[#A89E8C] hover:text-[#DFC47F] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>Atelier Management Portal</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Concierge */}
          <div className="space-y-2.5">
            <span className="font-semibold text-white uppercase tracking-wider text-[11px] block">
              Concierge Care
            </span>
            <ul className="space-y-2 text-[#B5AB99]">
              <li>
                <a
                  href={getWhatsAppUrl(getGeneralConciergeMessage(language))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1.5 text-emerald-400 font-medium"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>
                    {language === 'ur'
                      ? `واٹس ایپ: ${STORE_CONFIG.displayWhatsapp}`
                      : `WhatsApp: ${STORE_CONFIG.displayWhatsapp}`}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${STORE_CONFIG.phone}`}
                  className="hover:text-white transition-colors"
                >
                  Phone: {STORE_CONFIG.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STORE_CONFIG.email}`}
                  className="hover:text-white transition-colors"
                >
                  {STORE_CONFIG.email}
                </a>
              </li>
              <li className="pt-1">
                <button
                  onClick={() => navigateTo('about')}
                  className="hover:text-white underline text-xs"
                >
                  Our Brand Heritage Story
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Mobile View: Minimal, clean brand presence */}
        <div className="sm:hidden text-center space-y-3 pt-2">
          <div onClick={() => navigateTo('home')} className="cursor-pointer inline-block">
            <Logo size="md" theme="dark" />
          </div>
          <span className="font-urdu text-xs text-[#DFC47F] block">
            {STORE_CONFIG.brandNameUrdu} · {STORE_CONFIG.taglineUrdu}
          </span>
          <p className="text-[11px] text-[#8C8271]">
            Studio: {STORE_CONFIG.officeAddress}
          </p>
        </div>

        {/* Bottom Bar: Quiet Copyright */}
        <div className="border-t border-[#262626] pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[#7A7264] text-[11px] text-center sm:text-left">
          <div>
            &copy; {new Date().getFullYear()} {STORE_CONFIG.brandName} Artisanal Perfumery. All rights reserved.
          </div>
          <div className="flex items-center justify-center gap-3 text-[10px]">
            <span>Pure Concentrated Oil</span>
            <span>·</span>
            <span>Zero Alcohol</span>
            <span>·</span>
            <span>Cash on Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
