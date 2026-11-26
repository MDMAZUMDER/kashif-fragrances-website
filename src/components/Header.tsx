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
import { getResponsiveImageProps } from '../utils/images';
import { prefetchOverlay, prefetchView } from '../utils/routeLoaders';

interface HeaderProps {
  onOpenMenu: () => void;
}

export const Header: React.FC<HeaderProps> = React.memo(({ onOpenMenu }) => {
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
      <div className="bg-[#111111] text-[#F5F0E7] px-2.5 sm:px-4 py-1.5 sm:py-2 text-center text-[10px] min-[375px]:text-[10.5px] sm:text-xs font-normal tracking-[0.015em] sm:tracking-wide leading-tight flex items-center justify-center gap-2.5 border-b border-[#26231D] overflow-hidden">
        <span className="max-w-full break-words">
          {language === 'ur'
            ? t.freeShippingNotice
            : `Complimentary nationwide shipping on orders above ${storeConfig.currencySymbol} ${storeConfig.freeShippingThreshold.toLocaleString()}`}
        </span>
        <span className="hidden sm:inline text-[#C5A15B] shrink-0" aria-hidden="true">
          ·
        </span>
        <span className="hidden sm:inline text-[#D6CFC2] shrink-0">
          Cash on Delivery Across Pakistan
        </span>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-30 bg-[#F5F0E7]/98 sm:bg-[#F5F0E7]/95 sm:backdrop-blur-md border-b border-[#E2D9C9]">
        <div
          ref={searchContainerRef}
          className="relative max-w-6xl mx-auto px-2 min-[375px]:px-3 sm:px-6 h-14 sm:h-16 flex items-center"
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

              <div className="flex-1 flex items-center bg-white rounded-sm px-3.5 py-2 border border-[#D4CBB8] focus-within:border-[#111111] transition-colors min-w-0">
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
                <div className="absolute top-full left-2 right-2 min-[375px]:left-3 min-[375px]:right-3 sm:left-6 sm:right-6 mt-1.5 bg-white rounded-sm shadow-xl border border-[#DDD4C2] overflow-hidden z-50 max-h-[75vh] flex flex-col">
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
                            {...getResponsiveImageProps(p.image, '48px')}
                            alt={`${p.name} – ${p.fragranceFamily} Attar Oil`}
                            loading="lazy"
                            decoding="async"
                            className="w-12 h-12 object-cover rounded-xs bg-[#EDE6D8] shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#8F6D2C] font-medium">
                              <span>{p.fragranceFamily}</span>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#7A7060]">{p.gender}</span>
                            </div>
                            <span className="block font-serif text-sm font-semibold text-[#111111] truncate">
                              {language === 'ur' ? p.nameUrdu : p.name}
                            </span>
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
            <div className="w-full grid grid-cols-[1fr_auto_1fr] items-center gap-1 min-[375px]:gap-1.5 sm:gap-4">
              {/* Left Zone */}
              <div className="flex items-center justify-start gap-2 lg:gap-5">
                <button
                  onClick={onOpenMenu}
                  aria-label="Open Navigation Menu"
                  className="w-9 h-9 sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center -ml-1 text-[#111111] hover:bg-[#EAE2D3] transition-colors rounded-sm cursor-pointer shrink-0"
                >
                  <Menu className="w-5 h-5 stroke-[1.75]" />
                </button>

                <nav
                  aria-label="Primary Navigation"
                  className="hidden lg:flex items-center lg:gap-4 xl:gap-6 text-[12.5px] xl:text-[13px] font-medium tracking-wide text-[#4A4338]"
                >
                  <a
                    href="/shop"
                    onMouseEnter={() => prefetchView('shop')}
                    onTouchStart={() => prefetchView('shop')}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavAllAttars();
                    }}
                    aria-current={isAllAttarsActive ? 'page' : undefined}
                    className={`py-1 transition-colors hover:text-[#111111] cursor-pointer whitespace-nowrap ${
                      isAllAttarsActive
                        ? 'text-[#111111] font-semibold border-b border-[#C5A15B]'
                        : ''
                    }`}
                  >
                    {language === 'ur' ? 'تمام عطریات' : 'Collection'}
                  </a>
                  <a
                    href="/shop"
                    onMouseEnter={() => prefetchView('shop')}
                    onTouchStart={() => prefetchView('shop')}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavPureOud();
                    }}
                    aria-current={isOudActive ? 'page' : undefined}
                    className={`py-1 transition-colors hover:text-[#111111] cursor-pointer whitespace-nowrap ${
                      isOudActive
                        ? 'text-[#111111] font-semibold border-b border-[#C5A15B]'
                        : ''
                    }`}
                  >
                    {language === 'ur' ? 'عود کلیکشن' : 'Pure Oud'}
                  </a>
                  <a
                    href="/shop"
                    onMouseEnter={() => prefetchView('shop')}
                    onTouchStart={() => prefetchView('shop')}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavMuskAmber();
                    }}
                    aria-current={isMuskAmberActive ? 'page' : undefined}
                    className={`py-1 transition-colors hover:text-[#111111] cursor-pointer whitespace-nowrap ${
                      isMuskAmberActive
                        ? 'text-[#111111] font-semibold border-b border-[#C5A15B]'
                        : ''
                    }`}
                  >
                    {language === 'ur' ? 'مسک اور عنبر' : 'Musk & Amber'}
                  </a>
                  <a
                    href="/track-order"
                    onMouseEnter={() => prefetchView('order-tracking')}
                    onTouchStart={() => prefetchView('order-tracking')}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('order-tracking');
                    }}
                    aria-current={activeView === 'order-tracking' ? 'page' : undefined}
                    className={`py-1 transition-colors hover:text-[#111111] cursor-pointer whitespace-nowrap ${
                      activeView === 'order-tracking'
                        ? 'text-[#111111] font-semibold border-b border-[#C5A15B]'
                        : ''
                    }`}
                  >
                    {t.trackOrder}
                  </a>
                  <a
                    href="/about"
                    onMouseEnter={() => prefetchView('about')}
                    onTouchStart={() => prefetchView('about')}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('about');
                    }}
                    aria-current={activeView === 'about' ? 'page' : undefined}
                    className={`py-1 transition-colors hover:text-[#111111] cursor-pointer whitespace-nowrap ${
                      activeView === 'about'
                        ? 'text-[#111111] font-semibold border-b border-[#C5A15B]'
                        : ''
                    }`}
                  >
                    {language === 'ur' ? 'ہمارا ورثہ' : 'Heritage'}
                  </a>
                </nav>
              </div>

              {/* Center Zone: Wordmark */}
              <div className="flex items-center justify-center justify-self-center shrink-0">
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('home');
                  }}
                  className="py-1 px-0.5 min-[375px]:px-1 sm:px-2 cursor-pointer"
                  aria-label="Kashif Fragrances Home"
                >
                  <Logo size="md" theme="light" compactMobile />
                </a>
              </div>

              {/* Right Zone: Language + Search + Wishlist (md+) + Cart */}
              <div className="flex items-center justify-end gap-0 min-[375px]:gap-0.5 sm:gap-1.5">
                <button
                  onClick={toggleLanguage}
                  title="Switch English / Urdu"
                  aria-label="Switch language"
                  className="h-7 min-[375px]:h-8 sm:min-h-[36px] px-1.5 min-[375px]:px-2 sm:px-2.5 text-[10px] min-[375px]:text-[10.5px] sm:text-[11px] font-semibold text-[#3B352C] hover:text-[#111111] border border-[#D4CBB8] hover:border-[#111111] rounded-sm transition-colors flex items-center gap-0.5 min-[375px]:gap-1 cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#8F6D2C] shrink-0" />
                  <span>{language === 'en' ? 'اردو' : 'EN'}</span>
                </button>

                <button
                  onClick={handleOpenSearch}
                  aria-label="Search Fragrances"
                  className="w-7 h-9 min-[375px]:w-8 sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center text-[#111111] hover:bg-[#EAE2D3] transition-colors rounded-sm cursor-pointer shrink-0"
                >
                  <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[1.75]" />
                </button>

                <button
                  onMouseEnter={() => prefetchView('wishlist')}
                  onTouchStart={() => prefetchView('wishlist')}
                  onClick={() => navigateTo('wishlist')}
                  aria-label="View Wishlist"
                  className="hidden md:flex min-w-[40px] min-h-[40px] items-center justify-center text-[#111111] hover:bg-[#EAE2D3] transition-colors relative rounded-sm cursor-pointer shrink-0"
                >
                  <Heart className="w-[18px] h-[18px] stroke-[1.75]" />
                  {wishlistCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 bg-[#C5A15B] text-[#111111] text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center tabular-nums">
                      {wishlistCount}
                    </span>
                  )}
                </button>

                <button
                  onMouseEnter={() => prefetchOverlay('cart-drawer')}
                  onTouchStart={() => prefetchOverlay('cart-drawer')}
                  onClick={() => setIsCartDrawerOpen(true)}
                  aria-label="Open Shopping Bag"
                  className="w-7 h-9 min-[375px]:w-8 sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center sm:-mr-1 text-[#111111] hover:bg-[#EAE2D3] transition-colors relative rounded-sm cursor-pointer shrink-0"
                >
                  <ShoppingBag className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[1.75]" />
                  {totalCartCount > 0 && (
                    <span className="absolute top-1 right-0 sm:top-1.5 sm:right-1 bg-[#111111] text-[#F5F0E7] text-[8.5px] sm:text-[9px] font-bold w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full flex items-center justify-center ring-1 sm:ring-2 ring-[#F5F0E7] tabular-nums">
                      {totalCartCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
});
