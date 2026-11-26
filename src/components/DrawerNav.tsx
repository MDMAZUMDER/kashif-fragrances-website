import React from 'react';
import {
  X,
  Sparkles,
  ShoppingBag,
  Package,
  Truck,
  RotateCcw,
  HelpCircle,
  Info,
  PhoneCall,
  MessageSquare,
  ChevronRight,
  Heart,
  User,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_CONFIG } from '../data/config';
import { Logo } from './Logo';
import { getWhatsAppUrl, getGeneralConciergeMessage } from '../utils/whatsapp';

interface DrawerNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DrawerNav: React.FC<DrawerNavProps> = ({ isOpen, onClose }) => {
  const { navigateTo, language, setLanguage, setFilters } = useStore();

  if (!isOpen) return null;

  const handleCategoryClick = (categoryName: string) => {
    setFilters((prev) => ({
      ...prev,
      category: categoryName,
      searchQuery: '',
    }));
    navigateTo('shop');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-xs bg-[#FAF9F6] h-full shadow-2xl z-10 flex flex-col justify-between overflow-y-auto">
        <div>
          {/* Top Bar */}
          <div className="p-4 flex items-center justify-between border-b border-[#E8E6DF] bg-white">
            <div
              onClick={() => {
                navigateTo('home');
                onClose();
              }}
              className="cursor-pointer"
            >
              <Logo size="sm" />
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-[#444] hover:text-black rounded-full hover:bg-[#F2ECE1] transition-colors cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Items */}
          <div className="py-2 px-3 divide-y divide-[#EFECE6]">
            {/* Primary Section */}
            <div className="py-2 space-y-1">
              <button
                onClick={() => {
                  navigateTo('home');
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-[#1A1A1A] hover:bg-[#F2EFE8] rounded-md text-left"
              >
                <span>{language === 'ur' ? 'ہوم پیج' : 'Home'}</span>
                <ChevronRight className="w-4 h-4 text-[#999]" />
              </button>
              <button
                onClick={() => {
                  navigateTo('shop');
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-[#1A1A1A] hover:bg-[#F2EFE8] rounded-md text-left"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-gold-600" />
                  <span>{language === 'ur' ? 'تمام عطریات (شاپ)' : 'Shop All Attars'}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#999]" />
              </button>
              <button
                onClick={() => {
                  navigateTo('cart');
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-[#1A1A1A] hover:bg-[#F2EFE8] rounded-md text-left"
              >
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-gold-600" />
                  <span>{language === 'ur' ? 'شاپنگ بیگ' : 'Shopping Bag'}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#999]" />
              </button>
              <button
                onClick={() => {
                  navigateTo('wishlist');
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-[#1A1A1A] hover:bg-[#F2EFE8] rounded-md text-left"
              >
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-[#555]" />
                  <span>{language === 'ur' ? 'میری وش لسٹ' : 'Wishlist'}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#999]" />
              </button>
              <button
                onClick={() => {
                  navigateTo('account');
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-[#1A1A1A] hover:bg-[#F2EFE8] rounded-md text-left"
              >
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-[#555]" />
                  <span>{language === 'ur' ? 'کسٹمر پروفائل و آرڈرز' : 'My Account & Orders'}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#999]" />
              </button>
            </div>

            {/* Customer Support & Policies */}
            <div className="py-3 space-y-1">
              <span className="px-3 text-[11px] font-semibold text-[#8C7A58] uppercase tracking-wider block mb-1">
                {language === 'ur' ? 'کسٹمر سروسز' : 'Customer Services'}
              </span>
              <button
                onClick={() => {
                  navigateTo('order-tracking');
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2 text-xs text-[#333] hover:bg-[#F2EFE8] rounded text-left"
              >
                <div className="flex items-center gap-2.5">
                  <Package className="w-4 h-4 text-gold-600" />
                  <span>{language === 'ur' ? 'آرڈر ٹریک کریں' : 'Track Your Order Live'}</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-[#AAA]" />
              </button>
              <button
                onClick={() => {
                  navigateTo('shipping');
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2 text-xs text-[#333] hover:bg-[#F2EFE8] rounded text-left"
              >
                <div className="flex items-center gap-2.5">
                  <Truck className="w-4 h-4 text-[#666]" />
                  <span>{language === 'ur' ? 'ترسیل کی تفصیلات' : 'Shipping & COD Information'}</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-[#AAA]" />
              </button>
              <button
                onClick={() => {
                  navigateTo('returns');
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2 text-xs text-[#333] hover:bg-[#F2EFE8] rounded text-left"
              >
                <div className="flex items-center gap-2.5">
                  <RotateCcw className="w-4 h-4 text-[#666]" />
                  <span>{language === 'ur' ? 'تبدیلی و واپسی کی پالیسی' : 'Returns & Exchange Policy'}</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-[#AAA]" />
              </button>
              <button
                onClick={() => {
                  navigateTo('faq');
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2 text-xs text-[#333] hover:bg-[#F2EFE8] rounded text-left"
              >
                <div className="flex items-center gap-2.5">
                  <HelpCircle className="w-4 h-4 text-[#666]" />
                  <span>{language === 'ur' ? 'عمومی سوالات' : 'Frequently Asked Questions'}</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-[#AAA]" />
              </button>
              <button
                onClick={() => {
                  navigateTo('about');
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2 text-xs text-[#333] hover:bg-[#F2EFE8] rounded text-left"
              >
                <div className="flex items-center gap-2.5">
                  <Info className="w-4 h-4 text-[#666]" />
                  <span>{language === 'ur' ? 'ہمارا برانڈ اور روایات' : 'Our Brand Heritage Story'}</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-[#AAA]" />
              </button>
              <button
                onClick={() => {
                  navigateTo('admin');
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2 text-xs text-[#8C6D2C] hover:bg-[#F2EFE8] rounded text-left font-medium"
              >
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#8C6D2C]" />
                  <span>{language === 'ur' ? 'ایڈمن پورٹل' : 'Atelier Admin Portal'}</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-[#8C6D2C]" />
              </button>
            </div>

            {/* Concierge Care & Direct Contacts */}
            <div className="py-3 space-y-2">
              <span className="px-3 text-[11px] font-semibold text-[#8C7A58] uppercase tracking-wider block mb-1">
                {language === 'ur' ? 'کنسیئرج کیئر و رابطہ' : 'Concierge Care'}
              </span>

              {/* WhatsApp Quick Link */}
              <a
                href={getWhatsAppUrl(getGeneralConciergeMessage(language))}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between px-3 py-2.5 text-xs font-semibold text-[#1E7E34] bg-[#EAF7EE] hover:bg-[#D7EFE0] rounded-lg transition-colors border border-[#BDE8CB]"
              >
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 text-[#25D366] fill-[#25D366]/20" />
                  <span>
                    {language === 'ur' ? 'واٹس ایپ پر رابطہ' : 'WhatsApp Concierge'}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-[#1E7E34]">{STORE_CONFIG.displayWhatsapp}</span>
              </a>

              {/* Phone */}
              <a
                href={`tel:${STORE_CONFIG.phone}`}
                className="w-full flex items-center justify-between px-3 py-2 text-xs text-[#444] hover:bg-[#F2EFE8] rounded text-left transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-gold-700" />
                  <span>{language === 'ur' ? 'فون ہیلپ لائن' : 'Telephone Helpline'}</span>
                </div>
                <span className="text-[11px] text-[#666] font-mono">{STORE_CONFIG.phone}</span>
              </a>

              {/* Email */}
              <a
                href={`mailto:${STORE_CONFIG.email}`}
                className="w-full flex items-center justify-between px-3 py-2 text-xs text-[#444] hover:bg-[#F2EFE8] rounded text-left transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#666]" />
                  <span>{language === 'ur' ? 'ای میل' : 'Email Support'}</span>
                </div>
                <span className="text-[10px] text-[#777] truncate max-w-[130px]">{STORE_CONFIG.email}</span>
              </a>

              {/* Studio Address */}
              <div className="px-3 py-2 bg-[#F5F2EB] rounded-lg text-[11px] text-[#7A705E] flex items-start gap-2 border border-[#E7E1D2]">
                <MapPin className="w-3.5 h-3.5 text-gold-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#141414] block text-[10px] uppercase tracking-wider">
                    {language === 'ur' ? 'لاہور سٹوڈیو' : 'Lahore Studio Atelier'}
                  </strong>
                  <span>{STORE_CONFIG.officeAddress}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer in Drawer: Language Switcher */}
        <div className="p-4 border-t border-[#E8E6DF] bg-[#F4F1EA]">
          <div className="flex items-center justify-between text-xs text-[#666]">
            <span className="font-medium text-[#444]">Language / زبان:</span>
            <div className="flex items-center gap-1 bg-white p-0.5 border border-[#DDD8C8] rounded-lg shadow-2xs">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                  language === 'en'
                    ? 'bg-[#121212] text-white shadow-xs'
                    : 'text-[#666] hover:text-black'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLanguage('ur')}
                className={`px-3 py-1 rounded-md text-xs font-semibold font-urdu transition-all ${
                  language === 'ur'
                    ? 'bg-[#121212] text-white shadow-xs'
                    : 'text-[#666] hover:text-black'
                }`}
              >
                اردو
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
