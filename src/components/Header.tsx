import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Menu, Search, ShoppingBag, Globe, X, ArrowLeft, ChevronRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_CONFIG } from '../data/config';
import { Logo } from './Logo';

interface HeaderProps {
  onOpenMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMenu }) => {
  const {
    language,
    setLanguage,
    t,
    navigateTo,
    activeView,
    cart,
    productsList,
    isSearchOpen,
    setIsSearchOpen,
    setIsFilterOpen,
  } = useStore();

  const [searchTerm, setSearchTerm] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ur' : 'en');
  };

  const handleOpenSearch = () => {
    setIsSearchOpen(true);
    setIsFilterOpen(false);
  };

  const handleCloseSearch = () => {
    setIsSearchOpen(false);
    setSearchTerm('');
  };

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    }
  }, [isSearchOpen]);

  // Click outside header search results to close dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        if (isSearchOpen) {
          handleCloseSearch();
        }
      }
    };
    if (isSearchOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSearchOpen]);

  // Live matching products
  const liveResults = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const q = searchTerm.toLowerCase().trim();
    return productsList
      .filter((p) => {
        const matchName = p.name.toLowerCase().includes(q) || p.nameUrdu.includes(q);
        const matchFamily = p.fragranceFamily.toLowerCase().includes(q);
        const matchSub = p.subtitle.toLowerCase().includes(q);
        const matchProfiles = p.profiles.some((prof) => prof.toLowerCase().includes(q));
        const matchNotes =
          p.topNotes.some((n) => n.toLowerCase().includes(q)) ||
          p.heartNotes.some((n) => n.toLowerCase().includes(q)) ||
          p.baseNotes.some((n) => n.toLowerCase().includes(q));
        return matchName || matchFamily || matchSub || matchProfiles || matchNotes;
      })
      .slice(0, 6);
  }, [searchTerm, productsList]);

  const handleSelectProduct = (slug: string) => {
    handleCloseSearch();
    navigateTo('product-detail', { slug });
  };

  return (
    <>
      {/* Slim Top Announcement Bar */}
      <div className="bg-[#121212] text-[#E5D7B5] px-3 py-1.5 text-center text-xs font-medium tracking-wide flex items-center justify-center gap-2 border-b border-[#2A2A2A]">
        <span>{t.freeShippingNotice}</span>
        <span className="hidden sm:inline text-gold-400">·</span>
        <span className="hidden sm:inline">Cash on Delivery Across Pakistan</span>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E8E6DF] transition-all">
        <div ref={searchContainerRef} className="relative max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
          
          {/* WHEN SEARCH IS OPEN IN HEADER: INLINE SEARCH BAR ONLY */}
          {isSearchOpen ? (
            <div className="w-full flex items-center gap-2 animate-in fade-in zoom-in-95 duration-150">
              <button
                type="button"
                onClick={handleCloseSearch}
                aria-label="Back"
                className="p-2 -ml-2 text-[#333] hover:text-black rounded-full hover:bg-[#EDE8DC] transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <div className="flex-1 flex items-center bg-[#F3EFE7] rounded-full px-3 py-1.5 border border-[#D8D2C3] focus-within:border-[#8C6D2C] focus-within:bg-white transition-all shadow-xs">
                <Search className="w-4 h-4 text-[#7A705E] shrink-0 mr-2" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={
                    language === 'ur'
                      ? 'عطر، خوشبو یا نوٹ تلاش کریں...'
                      : 'Search fragrances (e.g. Oud, Musk, Rose)...'
                  }
                  className="w-full bg-transparent text-xs sm:text-sm text-[#111] placeholder-[#888] focus:outline-none"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm('');
                      searchInputRef.current?.focus();
                    }}
                    aria-label="Clear text"
                    className="p-1 text-[#777] hover:text-black rounded-full cursor-pointer ml-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleCloseSearch}
                className="text-xs font-semibold text-[#555] hover:text-[#111] px-2 py-1 cursor-pointer shrink-0"
              >
                {language === 'ur' ? 'بند کریں' : 'Cancel'}
              </button>

              {/* FLOATING DROPDOWN SUGGESTIONS (Appears strictly when typing) */}
              {searchTerm.trim().length > 0 && (
                <div className="absolute top-full left-3 right-3 sm:left-4 sm:right-4 mt-2 bg-white rounded-2xl shadow-xl border border-[#DDD7C9] overflow-hidden z-50 max-h-[75vh] flex flex-col animate-in fade-in slide-in-from-top-2 duration-150">
                  {liveResults.length > 0 ? (
                    <div className="divide-y divide-[#F0EDE6] overflow-y-auto">
                      <div className="px-3.5 py-2 bg-[#FAF8F5] text-[11px] font-semibold text-[#8C6D2C] uppercase tracking-wider flex items-center justify-between">
                        <span>Fragrance Matches</span>
                        <span>{liveResults.length} found</span>
                      </div>
                      {liveResults.map((p) => (
                        <div
                          key={p.id}
                          onClick={() => handleSelectProduct(p.slug)}
                          className="p-3 flex items-center gap-3 hover:bg-[#FAF7F0] cursor-pointer transition-colors"
                        >
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-11 h-11 object-cover rounded-lg bg-[#EFECE5] shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 text-[10px] text-[#857966]">
                              <span>{p.fragranceFamily}</span>
                              <span aria-hidden="true">·</span>
                              <span>{p.gender}</span>
                            </div>
                            <h4 className="font-serif text-xs sm:text-sm font-semibold text-[#181818] truncate">
                              {language === 'ur' ? p.nameUrdu : p.name}
                            </h4>
                            <p className="text-[10px] text-[#71695C] truncate">
                              {p.topNotes.slice(0, 2).join(', ')}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-xs font-bold text-[#141414] block">
                              ₨ {p.variants[0].price.toLocaleString()}
                            </span>
                            <span className="text-[9px] text-[#888]">{p.variants[0].size}</span>
                          </div>
                          <ChevronRight className="w-4 h-4 text-[#AAA] shrink-0" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-6 text-center text-xs text-[#7A7060]">
                      No fragrances match &ldquo;{searchTerm}&rdquo;
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            /* NORMAL HEADER VIEW (Search Closed) */
            <>
              {/* Left Zone: Hamburger on mobile, Nav Links on desktop */}
              <div className="flex items-center gap-3">
                <button
                  onClick={onOpenMenu}
                  aria-label="Open Navigation Menu"
                  className="p-2 -ml-2 text-[#2C2C2C] hover:text-black transition-colors rounded-md focus:outline-none focus-visible:ring-1 focus-visible:ring-gold-500 cursor-pointer"
                >
                  <Menu className="w-5 h-5" />
                </button>

                {/* Desktop Navigation Links */}
                <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#4A4A4A] ml-2">
                  <button
                    onClick={() => navigateTo('shop')}
                    className={`transition-colors hover:text-[#111] cursor-pointer ${
                      activeView === 'shop'
                        ? 'text-[#111] font-semibold underline underline-offset-8 decoration-gold-500 decoration-2'
                        : ''
                    }`}
                  >
                    {language === 'ur' ? 'تمام عطریات' : 'All Attars'}
                  </button>
                  <button
                    onClick={() => navigateTo('shop')}
                    className="transition-colors hover:text-[#111] cursor-pointer"
                  >
                    {language === 'ur' ? 'عود کلیکشن' : 'Pure Oud'}
                  </button>
                  <button
                    onClick={() => navigateTo('shop')}
                    className="transition-colors hover:text-[#111] cursor-pointer"
                  >
                    {language === 'ur' ? 'مسک اور عنبر' : 'Musk & Amber'}
                  </button>
                  <button
                    onClick={() => navigateTo('order-tracking')}
                    className={`transition-colors hover:text-[#111] cursor-pointer ${
                      activeView === 'order-tracking' ? 'text-[#111] font-semibold' : ''
                    }`}
                  >
                    {t.trackOrder}
                  </button>
                  <button
                    onClick={() => navigateTo('about')}
                    className={`transition-colors hover:text-[#111] cursor-pointer ${
                      activeView === 'about' ? 'text-[#111] font-semibold' : ''
                    }`}
                  >
                    {language === 'ur' ? 'ہمارا ورثہ' : 'Our Story'}
                  </button>
                </nav>
              </div>

              {/* Center Zone: Official Brand Logo Emblem */}
              <div className="flex items-center justify-center">
                <button
                  onClick={() => navigateTo('home')}
                  className="flex items-center justify-center py-1 group focus:outline-none cursor-pointer"
                  aria-label="Kashif Fragrances Home"
                >
                  <Logo size="md" />
                </button>
              </div>

              {/* Right Zone: Language Toggle + Search Trigger + Cart */}
              <div className="flex items-center gap-1 sm:gap-2">
                {/* Language Switcher */}
                <button
                  onClick={toggleLanguage}
                  title="Switch English / Urdu"
                  className="px-2 py-1 text-xs font-semibold text-[#555] hover:text-[#111] border border-[#DDD8C8] rounded transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5 text-gold-600" />
                  <span>{language === 'en' ? 'اردو' : 'EN'}</span>
                </button>

                {/* Search Trigger (Opens inline bar directly in Header) */}
                <button
                  onClick={handleOpenSearch}
                  aria-label="Search Fragrances"
                  className="p-2 text-[#2C2C2C] hover:text-black transition-colors rounded-md focus:outline-none cursor-pointer hover:bg-[#F2ECE1]"
                >
                  <Search className="w-5 h-5" />
                </button>

                {/* Cart Trigger */}
                <button
                  onClick={() => navigateTo('cart')}
                  aria-label="View Shopping Bag"
                  className="p-2 -mr-2 text-[#2C2C2C] hover:text-black transition-colors relative rounded-md focus:outline-none cursor-pointer hover:bg-[#F2ECE1]"
                >
                  <ShoppingBag className="w-5 h-5" />
                  {totalCartCount > 0 && (
                    <span className="absolute top-1 right-1 bg-[#121212] text-[#F3E8CE] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-[#FAF9F6] tabular-nums">
                      {totalCartCount}
                    </span>
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </header>
    </>
  );
};
