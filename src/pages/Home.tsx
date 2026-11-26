import React, { useMemo } from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Star,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { HERO_IMAGE, DISCOVERY_SET_IMAGE } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { FragranceFamily } from '../types';
import { getResponsiveImageProps } from '../utils/images';
import { prefetchView } from '../utils/routeLoaders';

export const Home: React.FC = () => {
  const { productsList, navigateTo, setFilters, language, t, storeConfig } = useStore();

  const featuredProducts = useMemo(
    () => productsList.filter((p) => p.featured).slice(0, 4),
    [productsList]
  );
  const bestSellers = useMemo(
    () => productsList.filter((p) => p.bestSeller),
    [productsList]
  );
  const newArrivals = useMemo(
    () => productsList.filter((p) => p.isNewArrival),
    [productsList]
  );
  const discoverySet = useMemo(
    () => productsList.find((p) => p.isDiscoverySet) || productsList[0],
    [productsList]
  );

  // Pull genuine verified customer reviews directly from product catalog data
  const genuineReviews = useMemo(() => {
    const all = productsList.flatMap((product) =>
      (product.reviews || []).map((rev) => ({
        ...rev,
        productName: language === 'ur' ? product.nameUrdu : product.name,
        productSlug: product.slug,
      }))
    );
    return all.slice(0, 3);
  }, [productsList, language]);

  const reviewStats = useMemo(() => {
    const allReviews = productsList.flatMap((p) => p.reviews || []);
    if (allReviews.length === 0) return { avg: null, count: 0 };
    const sum = allReviews.reduce((acc, r) => acc + r.rating, 0);
    return {
      avg: (sum / allReviews.length).toFixed(1),
      count: allReviews.length,
    };
  }, [productsList]);

  const categories = [
    { name: 'Oud', label: 'Oud', urdu: 'خالص عود', filterType: 'family', value: 'Oud' },
    { name: 'Musk', label: 'Musk', urdu: 'روغنی مسک', filterType: 'family', value: 'Musk' },
    { name: 'Amber', label: 'Amber', urdu: 'سنہری عنبر', filterType: 'family', value: 'Amber' },
    { name: 'Floral', label: 'Floral', urdu: 'گلاب و یاسمین', filterType: 'family', value: 'Floral' },
    { name: 'Woody', label: 'Woody', urdu: 'صندل و دیودار', filterType: 'family', value: 'Woody' },
    { name: 'Men', label: 'For Him', urdu: 'مردانہ', filterType: 'gender', value: 'Men' },
    { name: 'Women', label: 'For Her', urdu: 'زنانه', filterType: 'gender', value: 'Women' },
    { name: 'Unisex', label: 'Unisex', urdu: 'یونیسیکس', filterType: 'gender', value: 'Unisex' },
  ];

  const handleCategoryClick = (filterType: string, value: string) => {
    if (filterType === 'gender') {
      setFilters((prev) => ({
        ...prev,
        gender: value,
        category: value,
        fragranceFamilies: [],
        searchQuery: '',
      }));
    } else {
      setFilters((prev) => ({
        ...prev,
        fragranceFamilies: [value as FragranceFamily],
        category: value,
        gender: 'All',
        searchQuery: '',
      }));
    }
    navigateTo('shop');
  };

  const discoveryVariant = discoverySet?.variants?.[0];
  const discoveryDiscount =
    discoveryVariant?.originalPrice && discoveryVariant.originalPrice > discoveryVariant.price
      ? Math.round(
          ((discoveryVariant.originalPrice - discoveryVariant.price) /
            discoveryVariant.originalPrice) *
            100
        )
      : null;

  return (
    <div className="bg-[#F5F0E7] text-[#111111]">
      {/* 1. LUXURY HERO SECTION */}
      <section className="relative bg-[#111111] text-[#F5F0E7] overflow-hidden">
        <div className="relative min-h-[440px] sm:min-h-[520px] lg:min-h-[600px] w-full flex items-end sm:items-center">
          <img
            {...getResponsiveImageProps(HERO_IMAGE, '100vw')}
            alt="KASHIF Fragrances – Pure Hydro-Distilled Artisanal Attar Bottles and Oud Oils"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/60 to-[#111111]/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/85 via-[#111111]/45 to-transparent" />

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 w-full">
            <div className="max-w-xl space-y-4">
              <div className="flex items-center gap-2.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C5A15B]">
                <span className="w-6 h-px bg-[#C5A15B]" aria-hidden="true" />
                <span>Pure Concentrated Attars · 0% Alcohol</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#F5F0E7] leading-[1.08] text-balance">
                {t.heroHeadline}
              </h1>

              <p className="text-sm sm:text-base text-[#D6CFC2] font-light max-w-md leading-relaxed">
                {t.heroSubheadline}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="/shop"
                  onMouseEnter={() => prefetchView('shop')}
                  onTouchStart={() => prefetchView('shop')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('shop');
                  }}
                  className="min-h-[44px] px-7 py-3 bg-[#C5A15B] text-[#111111] hover:bg-[#F5F0E7] text-xs font-semibold tracking-[0.16em] uppercase rounded-xs transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <span>{t.shopNow}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/shop"
                  onMouseEnter={() => prefetchView('shop')}
                  onTouchStart={() => prefetchView('shop')}
                  onClick={(e) => {
                    e.preventDefault();
                    setFilters((prev) => ({
                      ...prev,
                      category: 'All',
                      fragranceFamilies: [],
                    }));
                    navigateTo('shop');
                  }}
                  className="min-h-[44px] px-6 py-3 bg-transparent hover:bg-white/10 text-[#F5F0E7] border border-[#C5A15B]/60 text-xs font-semibold tracking-[0.16em] uppercase rounded-xs transition-colors cursor-pointer inline-flex items-center"
                >
                  {t.exploreAttars}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OLFACTORY FAMILIES STRIP */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="flex items-end justify-between mb-5">
          <div>
            <span className="text-[10px] font-semibold tracking-[0.22em] text-[#8F6D2C] uppercase block">
              Olfactory Directory
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111] mt-0.5">
              {t.categories}
            </h2>
          </div>
          <a
            href="/shop"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('shop');
            }}
            aria-label="Explore all olfactory fragrance categories"
            className="text-xs font-semibold text-[#111111] hover:text-[#8F6D2C] flex items-center gap-1 cursor-pointer"
          >
            <span>Explore All</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="flex md:grid md:grid-cols-8 gap-2.5 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 md:mx-0 md:px-0">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => handleCategoryClick(cat.filterType, cat.value)}
              className="flex flex-col items-center justify-center min-w-[92px] md:min-w-0 py-3.5 px-2 bg-white border border-[#E2D9C9] rounded-sm hover:border-[#111111] transition-colors shrink-0 cursor-pointer"
            >
              <span className="text-xs font-semibold text-[#111111]">{cat.label}</span>
              <span className="text-[11px] text-[#7A6E5B] mt-0.5 font-urdu">{cat.urdu}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS */}
      {featuredProducts.length > 0 && (
        <section className="bg-white border-y border-[#E2D9C9] py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex items-end justify-between mb-6 sm:mb-8">
              <div>
                <span className="text-[10px] font-semibold tracking-[0.22em] text-[#8F6D2C] uppercase block">
                  House Signatures
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111] mt-0.5">
                  {t.featuredCollection}
                </h2>
              </div>
              <a
                href="/shop"
                onClick={(e) => {
                  e.preventDefault();
                  setFilters((prev) => ({ ...prev, sortBy: 'featured', category: 'All' }));
                  navigateTo('shop');
                }}
                aria-label="View all featured attars"
                className="text-xs font-semibold text-[#111111] hover:text-[#8F6D2C] flex items-center gap-1 underline underline-offset-4 cursor-pointer"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. DISCOVERY COLLECTION FEATURE (Deep Black Luxury Band) */}
      {discoverySet && discoveryVariant && (
        <section className="section-defer bg-[#111111] text-[#F5F0E7] py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="relative aspect-4/3 rounded-xs overflow-hidden bg-[#1B1915] border border-[#2F2B23]">
                <img
                  {...getResponsiveImageProps(
                    discoverySet.image || DISCOVERY_SET_IMAGE,
                    '(max-width: 767px) 92vw, 540px'
                  )}
                  alt={`${discoverySet.name} – ${discoverySet.subtitle} (5 × 3ml Attar Discovery Set)`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-[#111111]/90 border border-[#C5A15B]/50 text-[#C5A15B] text-[10px] uppercase tracking-[0.18em] font-semibold px-3 py-1 rounded-xs">
                  5 × 3ml Artisanal Flight
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.22em] text-[#C5A15B] uppercase block">
                    {t.tryBeforeYouBuy}
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#F5F0E7] mt-1">
                    {language === 'ur' ? discoverySet.nameUrdu : discoverySet.name}
                  </h2>
                </div>

                <p className="text-xs sm:text-sm text-[#D6CFC2] leading-relaxed">
                  {discoverySet.description}
                </p>

                <div className="pt-3 border-t border-[#2A261E] grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#D6CFC2]">
                  {discoverySet.topNotes.concat(discoverySet.heartNotes).slice(0, 5).map((note, idx) => (
                    <span key={idx} className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-[#C5A15B]" aria-hidden="true" />
                      <span>{note}</span>
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex items-baseline gap-3">
                  <span className="text-2xl font-semibold text-white tabular-nums">
                    {storeConfig.currencySymbol} {discoveryVariant.price.toLocaleString()}
                  </span>
                  {discoveryVariant.originalPrice &&
                    discoveryVariant.originalPrice > discoveryVariant.price && (
                      <span className="text-sm text-[#8E8578] line-through tabular-nums">
                        {storeConfig.currencySymbol} {discoveryVariant.originalPrice.toLocaleString()}
                      </span>
                    )}
                  {discoveryDiscount && (
                    <span className="text-[11px] font-semibold text-[#C5A15B] border border-[#C5A15B]/40 px-2 py-0.5 rounded-xs">
                      Save {discoveryDiscount}%
                    </span>
                  )}
                </div>

                <div className="pt-1 flex flex-col sm:flex-row gap-3">
                  <a
                    href={`/product/${discoverySet.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('product-detail', { slug: discoverySet.slug });
                    }}
                    className="min-h-[44px] px-6 py-3 bg-[#C5A15B] hover:bg-[#F5F0E7] text-[#111111] font-semibold text-xs tracking-[0.16em] uppercase rounded-xs transition-colors cursor-pointer inline-flex items-center justify-center"
                  >
                    {t.exploreTesters}
                  </a>
                  <a
                    href="/shop"
                    onClick={(e) => {
                      e.preventDefault();
                      setFilters((prev) => ({
                        ...prev,
                        category: 'Discovery',
                        fragranceFamilies: [],
                      }));
                      navigateTo('shop');
                    }}
                    className="min-h-[44px] px-5 py-3 border border-[#C5A15B]/50 text-[#F5F0E7] hover:bg-white/10 font-semibold text-xs tracking-[0.16em] uppercase rounded-xs transition-colors cursor-pointer inline-flex items-center justify-center"
                  >
                    View Gift &amp; Discovery Sets
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. BEST SELLERS */}
      {bestSellers.length > 0 && (
        <section className="section-defer max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="flex items-end justify-between mb-6 sm:mb-8">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.22em] text-[#8F6D2C] uppercase block">
                Most Requested
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111] mt-0.5">
                {t.bestSellers}
              </h2>
            </div>
            <a
              href="/shop"
              onClick={(e) => {
                e.preventDefault();
                setFilters((prev) => ({ ...prev, sortBy: 'best_selling', category: 'All' }));
                navigateTo('shop');
              }}
              aria-label="See all best selling attars"
              className="text-xs font-semibold text-[#111111] hover:text-[#8F6D2C] flex items-center gap-1 underline underline-offset-4 cursor-pointer"
            >
              <span>See All</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* 6. NEW ARRIVALS (Supported by product catalog flags) */}
      {newArrivals.length > 0 && (
        <section className="section-defer bg-white border-y border-[#E2D9C9] py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex items-end justify-between mb-6 sm:mb-8">
              <div>
                <span className="text-[10px] font-semibold tracking-[0.22em] text-[#8F6D2C] uppercase block">
                  Recent Distillations
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111] mt-0.5">
                  {t.newArrivals}
                </h2>
              </div>
              <a
                href="/shop"
                onClick={(e) => {
                  e.preventDefault();
                  setFilters((prev) => ({ ...prev, sortBy: 'newest', category: 'All' }));
                  navigateTo('shop');
                }}
                aria-label="View all new arrival attars"
                className="text-xs font-semibold text-[#111111] hover:text-[#8F6D2C] flex items-center gap-1 underline underline-offset-4 cursor-pointer"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
              {newArrivals.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. BRAND INTRODUCTION & ARTISANAL PROMISE */}
      <section className="section-defer bg-[#111111] text-[#F5F0E7] py-14 sm:py-18">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#2A261E] pb-8">
            <div className="lg:col-span-7 space-y-3">
              <span className="text-[10px] font-semibold tracking-[0.24em] text-[#C5A15B] uppercase block">
                The House of KASHIF
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#F5F0E7] leading-tight">
                Pure Hydro-Distilled Attar Oils, Free from Alcohol
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs sm:text-sm text-[#D6CFC2] leading-relaxed">
                Dispatched directly from {storeConfig.cityStudio}, every flacon is filled with concentrated botanical oil designed to evolve quietly with skin warmth rather than evaporate in alcohol spray.
              </p>
              <a
                href="/about"
                onMouseEnter={() => prefetchView('about')}
                onTouchStart={() => prefetchView('about')}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('about');
                }}
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A15B] hover:text-[#F5F0E7] inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Read Our Heritage Story</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
            <div className="border-t border-[#C5A15B]/40 pt-4 space-y-1.5">
              <div className="flex items-center gap-2 text-[#C5A15B]">
                <ShieldCheck className="w-4 h-4" />
                <span className="font-semibold uppercase tracking-[0.16em] text-[10px]">
                  {t.authenticProducts}
                </span>
              </div>
              <p className="text-[#D6CFC2] leading-relaxed">{t.authenticDesc}</p>
            </div>

            <div className="border-t border-[#C5A15B]/40 pt-4 space-y-1.5">
              <div className="flex items-center gap-2 text-[#C5A15B]">
                <Truck className="w-4 h-4" />
                <span className="font-semibold uppercase tracking-[0.16em] text-[10px]">
                  {t.fastDelivery}
                </span>
              </div>
              <p className="text-[#D6CFC2] leading-relaxed">
                Complimentary shipping above {storeConfig.currencySymbol}{' '}
                {storeConfig.freeShippingThreshold.toLocaleString()} ({storeConfig.estimatedDeliveryDays}).
              </p>
            </div>

            <div className="border-t border-[#C5A15B]/40 pt-4 space-y-1.5">
              <div className="flex items-center gap-2 text-[#C5A15B]">
                <CheckCircle2 className="w-4 h-4" />
                <span className="font-semibold uppercase tracking-[0.16em] text-[10px]">
                  {t.cashOnDelivery}
                </span>
              </div>
              <p className="text-[#D6CFC2] leading-relaxed">
                {t.codDesc} Seal-verified dispatch with glass wand applicators.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. GENUINE CUSTOMER REVIEWS (Derived strictly from catalog reviews) */}
      {genuineReviews.length > 0 && (
        <section className="section-defer max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 sm:mb-8">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.22em] text-[#8F6D2C] uppercase block">
                Client Impressions
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111] mt-0.5">
                {t.customerReviews}
              </h2>
            </div>
            {reviewStats.avg && (
              <div className="text-xs text-[#5C5549] tabular-nums">
                <span className="font-semibold text-[#111111]">{reviewStats.avg} / 5.0</span>
                <span> across {reviewStats.count} verified reviews</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {genuineReviews.map((rev) => (
              <div
                key={rev.id}
                className="p-5 sm:p-6 bg-white border border-[#E2D9C9] rounded-sm flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div
                      className="flex items-center gap-0.5 text-[#C5A15B]"
                      aria-label={`${rev.rating} out of 5 stars`}
                    >
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} aria-hidden="true" className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <a
                      href={`/product/${rev.productSlug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('product-detail', { slug: rev.productSlug });
                      }}
                      className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8F6D2C] hover:text-[#111111] underline underline-offset-2 cursor-pointer"
                    >
                      {rev.productName}
                    </a>
                  </div>

                  <h3 className="font-serif text-base font-semibold text-[#111111] leading-snug">
                    &ldquo;{rev.title}&rdquo;
                  </h3>
                  <p className="text-xs text-[#5C5549] leading-relaxed">{rev.comment}</p>
                </div>

                <div className="pt-3 border-t border-[#EFE9DD] flex items-center justify-between text-xs">
                  <div>
                    <span className="font-semibold text-[#111111] block">{rev.customerName}</span>
                    <span className="text-[11px] text-[#7A7060]">{rev.city}</span>
                  </div>
                  {rev.verifiedPurchase && (
                    <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-800">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.verifiedPurchase}</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 9. WHATSAPP CONCIERGE BANNER */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16">
        <div className="bg-[#111111] text-[#F5F0E7] p-6 sm:p-8 rounded-sm flex flex-col sm:flex-row items-center justify-between gap-5 border border-[#2C2820]">
          <div className="text-center sm:text-left space-y-1">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A15B] font-semibold block">
              Private Consultation
            </span>
            <h2 className="font-serif text-2xl font-normal text-white">
              {t.whatsappHelp}
            </h2>
            <p className="text-xs text-[#D6CFC2]">
              Speak directly with our fragrance concierge for scent pairing or WhatsApp ordering.
            </p>
          </div>
          <div className="shrink-0 w-full sm:w-auto">
            <WhatsAppButton
              customText={t.chatOnWhatsapp}
              className="w-full sm:w-auto"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
