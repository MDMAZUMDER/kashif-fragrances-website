import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Menu,
  Search,
  ShoppingBag,
  Globe,
  X,
  ArrowLeft,
  ChevronRight,
  Heart,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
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
    wishlist,
    productsList,
    isSearchOpen,
    setIsSearchOpen,
    setIsFilterOpen,
    setIsCartDrawerOpen,
    filters,
    setFilters,
    resetFilters,
    storeConfig,
  } = useStore();

  const [searchTerm, setSearchTerm] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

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

  const handleNavAllAttars = () => {
    resetFilters();
    navigateTo('shop');
  };

  const handleNavPureOud = () => {
    setFilters((prev) => ({
      ...prev,
      category: 'Oud',
      gender: 'All',
      fragranceFamilies: ['Oud'],
      searchQuery: '',
    }));
    navigateTo('shop');
  };

  const handleNavMuskAmber = () => {
    setFilters((prev) => ({
      ...prev,
      category: 'All',
      gender: 'All',
      fragranceFamilies: ['Musk', 'Amber'],
      searchQuery: '',
    }));
    navigateTo('shop');
  };

  const isAllAttarsActive =
    activeView === 'shop' &&
    filters.category === 'All' &&
    filters.fragranceFamilies.length === 0;
  const isOudActive =
    activeView === 'shop' &&
    (filters.category === 'Oud' ||
      (filters.fragranceFamilies.length === 1 && filters.fragranceFamilies[0] === 'Oud'));
  const isMuskAmberActive =
    activeView === 'shop' &&
    filters.fragranceFamilies.includes('Musk') &&
    filters.fragranceFamilies.includes('Amber');

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[#111111] text-[#F5F0E7] px-3 py-2 text-center text-[11px] sm:text-xs font-normal tracking-wide flex items-center justify-center gap-2.5 border-b border-[#26231D]">
        <span>
          {language === 'ur'
            ? t.freeShippingNotice
            : `Complimentary nationwide shipping on orders above ${storeConfig.currencySymbol} ${storeConfig.freeShippingThreshold.toLocaleString()}`}
        </span>
        <span className="hidden sm:inline text-[#C5A15B]" aria-hidden="true">
          ·
        </span>
        <span className="hidden sm:inline text-[#D6CFC2]">
          Cash on Delivery Across Pakistan
        </span>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-30 bg-[#F5F0E7]/95 backdrop-blur-md border-b border-[#E2D9C9]">
        <div
          ref={searchContainerRef}
          className="relative max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2"
        >
          {isSearchOpen ? (
            <div className="w-full flex items-center gap-2">
              <button
                type="button"
                onClick={handleCloseSearch}
                aria-label="Close search"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center -ml-1 text-[#111111] hover:bg-[#EAE2D3] rounded-sm transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <div className="flex-1 flex items-center bg-white rounded-sm px-3.5 py-2 border border-[#D4CBB8] focus-within:border-[#111111] transition-colors">
                <Search className="w-4 h-4 text-[#7A705E] shrink-0 mr-2.5" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={
                    language === 'ur'
                      ? 'عطر، خوشبو یا نوٹ تلاش کریں...'
                      : 'Search Oud, Velvet Musk, Saffron, Rose...'
                  }
                  className="w-full bg-transparent text-xs sm:text-sm text-[#111111] placeholder-[#8A8172] focus:outline-none"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm('');
                      searchInputRef.current?.focus();
                    }}
                    aria-label="Clear search text"
                    className="p-1 text-[#777] hover:text-[#111111] cursor-pointer ml-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleCloseSearch}
                className="text-xs font-medium text-[#4A4338] hover:text-[#111111] px-2.5 py-2 cursor-pointer shrink-0"
              >
                {language === 'ur' ? 'بند کریں' : 'Cancel'}
              </button>

              {/* Live Dropdown */}
              {searchTerm.trim().length > 0 && (
                <div className="absolute top-full left-3 right-3 sm:left-6 sm:right-6 mt-1.5 bg-white rounded-sm shadow-xl border border-[#DDD4C2] overflow-hidden z-50 max-h-[75vh] flex flex-col">
                  {liveResults.length > 0 ? (
                    <div className="divide-y divide-[#F0EAE0] overflow-y-auto">
                      <div className="px-4 py-2.5 bg-[#FAF7F2] text-[10px] font-semibold text-[#8F6D2C] uppercase tracking-[0.18em] flex items-center justify-between">
                        <span>Matching Attars</span>
                        <span>{liveResults.length} found</span>
                      </div>
                      {liveResults.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => handleSelectProduct(p.slug)}
                          className="w-full p-3.5 flex items-center gap-3.5 hover:bg-[#FAF7F2] cursor-pointer transition-colors text-left"
                        >
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-12 h-12 object-cover rounded-xs bg-[#EDE6D8] shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#8F6D2C] font-medium">
                              <span>{p.fragranceFamily}</span>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#7A7060]">{p.gender}</span>
                            </div>
                            <h4 className="font-serif text-sm font-semibold text-[#111111] truncate">
                              {language === 'ur' ? p.nameUrdu : p.name}
                            </h4>
                            <p className="text-[11px] text-[#6B6254] truncate">
                              {p.topNotes.slice(0, 2).join(', ')}
                            </p>
                          </div>
                          <div className="text-right shrink-0 tabular-nums">
                            <span className="text-xs font-semibold text-[#111111] block">
                              {storeConfig.currencySymbol} {p.variants[0].price.toLocaleString()}
                            </span>
                            <span className="text-[10px] text-[#7A7060]">{p.variants[0].size}</span>
                          </div>
                          <ChevronRight className="w-4 h-4 text-[#9E9484] shrink-0" />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="p-6 text-center text-xs text-[#6B6254]">
                      No fragrances match &ldquo;{searchTerm}&rdquo;
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Left Zone */}
              <div className="flex items-center gap-3 lg:gap-6 flex-1 min-w-0">
                <button
                  onClick={onOpenMenu}
                  aria-label="Open Navigation Menu"
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center -ml-1 text-[#111111] hover:bg-[#EAE2D3] transition-colors rounded-sm cursor-pointer shrink-0"
                >
                  <Menu className="w-5 h-5 stroke-[1.75]" />
                </button>

                <nav
                  aria-label="Primary Navigation"
                  className="hidden lg:flex items-center gap-6 text-[13px] font-medium tracking-wide text-[#4A4338]"
                >
                  <button
                    onClick={handleNavAllAttars}
                    className={`py-1 transition-colors hover:text-[#111111] cursor-pointer whitespace-nowrap ${
                      isAllAttarsActive
                        ? 'text-[#111111] font-semibold border-b border-[#C5A15B]'
                        : ''
                    }`}
                  >
                    {language === 'ur' ? 'تمام عطریات' : 'Collection'}
                  </button>
                  <button
                    onClick={handleNavPureOud}
                    className={`py-1 transition-colors hover:text-[#111111] cursor-pointer whitespace-nowrap ${
                      isOudActive
                        ? 'text-[#111111] font-semibold border-b border-[#C5A15B]'
                        : ''
                    }`}
                  >
                    {language === 'ur' ? 'عود کلیکشن' : 'Pure Oud'}
                  </button>
                  <button
                    onClick={handleNavMuskAmber}
                    className={`py-1 transition-colors hover:text-[#111111] cursor-pointer whitespace-nowrap ${
                      isMuskAmberActive
                        ? 'text-[#111111] font-semibold border-b border-[#C5A15B]'
                        : ''
                    }`}
                  >
                    {language === 'ur' ? 'مسک اور عنبر' : 'Musk & Amber'}
                  </button>
                  <button
                    onClick={() => navigateTo('order-tracking')}
                    className={`py-1 transition-colors hover:text-[#111111] cursor-pointer whitespace-nowrap ${
                      activeView === 'order-tracking'
                        ? 'text-[#111111] font-semibold border-b border-[#C5A15B]'
                        : ''
                    }`}
                  >
                    {t.trackOrder}
                  </button>
                  <button
                    onClick={() => navigateTo('about')}
                    className={`py-1 transition-colors hover:text-[#111111] cursor-pointer whitespace-nowrap ${
                      activeView === 'about'
                        ? 'text-[#111111] font-semibold border-b border-[#C5A15B]'
                        : ''
                    }`}
                  >
                    {language === 'ur' ? 'ہمارا ورثہ' : 'Heritage'}
                  </button>
                </nav>
              </div>

              {/* Center Zone: Wordmark */}
              <div className="flex items-center justify-center shrink-0">
                <button
                  onClick={() => navigateTo('home')}
                  className="py-1 px-2 cursor-pointer"
                  aria-label="Kashif Fragrances Home"
                >
                  <Logo size="md" theme="light" />
                </button>
              </div>

              {/* Right Zone: Language + Search + Wishlist (md+) + Cart */}
              <div className="flex items-center justify-end gap-1 sm:gap-1.5 flex-1 min-w-0">
                <button
                  onClick={toggleLanguage}
                  title="Switch English / Urdu"
                  aria-label="Switch language"
                  className="min-h-[36px] px-2.5 py-1 text-[11px] font-semibold text-[#3B352C] hover:text-[#111111] border border-[#D4CBB8] hover:border-[#111111] rounded-sm transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5 text-[#8F6D2C]" />
                  <span>{language === 'en' ? 'اردو' : 'EN'}</span>
                </button>

                <button
                  onClick={handleOpenSearch}
                  aria-label="Search Fragrances"
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#111111] hover:bg-[#EAE2D3] transition-colors rounded-sm cursor-pointer"
                >
                  <Search className="w-[18px] h-[18px] stroke-[1.75]" />
                </button>

                <button
                  onClick={() => navigateTo('wishlist')}
                  aria-label="View Wishlist"
                  className="hidden md:flex min-w-[40px] min-h-[40px] items-center justify-center text-[#111111] hover:bg-[#EAE2D3] transition-colors relative rounded-sm cursor-pointer"
                >
                  <Heart className="w-[18px] h-[18px] stroke-[1.75]" />
                  {wishlistCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 bg-[#C5A15B] text-[#111111] text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center tabular-nums">
                      {wishlistCount}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setIsCartDrawerOpen(true)}
                  aria-label="Open Shopping Bag"
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center -mr-1 text-[#111111] hover:bg-[#EAE2D3] transition-colors relative rounded-sm cursor-pointer"
                >
                  <ShoppingBag className="w-[18px] h-[18px] stroke-[1.75]" />
                  {totalCartCount > 0 && (
                    <span className="absolute top-1.5 right-1 bg-[#111111] text-[#F5F0E7] text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-[#F5F0E7] tabular-nums">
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
