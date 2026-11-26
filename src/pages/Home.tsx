import React from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  CreditCard,
  Gift,
  Star,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { HERO_IMAGE, DISCOVERY_SET_IMAGE } from '../data/products';
import { STORE_CONFIG } from '../data/config';
import { ProductCard } from '../components/ProductCard';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { FragranceFamily } from '../types';

export const Home: React.FC = () => {
  const { productsList, navigateTo, setFilters, language, t } = useStore();

  const bestSellers = productsList.filter((p) => p.bestSeller);
  const newArrivals = productsList.filter((p) => p.isNewArrival);
  const discoverySet = productsList.find((p) => p.isDiscoverySet) || productsList[2];
  const featuredProducts = productsList.filter((p) => p.featured && !p.bestSeller);
  const giftSets = productsList.filter((p) => p.isGiftSet);

  const categories = [
    { name: 'Men', label: 'Men', urdu: 'مردانہ', filterType: 'gender', value: 'Men' },
    { name: 'Women', label: 'Women', urdu: 'زنانه', filterType: 'gender', value: 'Women' },
    { name: 'Unisex', label: 'Unisex', urdu: 'یونیسیکس', filterType: 'gender', value: 'Unisex' },
    { name: 'Oud', label: 'Oud', urdu: 'خالص عود', filterType: 'family', value: 'Oud' },
    { name: 'Musk', label: 'Musk', urdu: 'روغنی مسک', filterType: 'family', value: 'Musk' },
    { name: 'Amber', label: 'Amber', urdu: 'سنہری عنبر', filterType: 'family', value: 'Amber' },
    { name: 'Floral', label: 'Floral', urdu: 'گلاب و یاسمین', filterType: 'family', value: 'Floral' },
    { name: 'Woody', label: 'Woody', urdu: 'صندل و دیودار', filterType: 'family', value: 'Woody' },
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

  return (
    <div className="space-y-12 sm:space-y-16 pb-12">
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#121212] text-[#FAF6EE] overflow-hidden">
        <div className="relative aspect-16/10 sm:aspect-21/9 lg:aspect-24/9 w-full overflow-hidden">
          <img
            src={HERO_IMAGE}
            alt="KASHIF Artisanal Fragrances Collection"
            className="w-full h-full object-cover object-center opacity-75"
            loading="eager"
            referrerPolicy="no-referrer"
          />
          {/* Measured Scrim for WCAG AA readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-[#0E0E0E]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E0E0E]/80 via-transparent to-transparent" />
        </div>

        <div className="absolute inset-0 flex items-end sm:items-center">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-12 w-full">
            <div className="max-w-xl space-y-3">
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-tight text-balance">
                {t.heroHeadline}
              </h1>
              <p className="text-xs sm:text-base text-[#D4CDBC] font-light max-w-md">
                {t.heroSubheadline}
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={() => navigateTo('shop')}
                  className="px-6 py-2.5 bg-white text-[#121212] hover:bg-gold-100 text-xs sm:text-sm font-semibold tracking-wider uppercase rounded transition-colors"
                >
                  {t.shopNow}
                </button>
                <button
                  onClick={() => {
                    setFilters((prev) => ({ ...prev, category: 'All' }));
                    navigateTo('shop');
                  }}
                  className="px-5 py-2.5 bg-transparent hover:bg-white/10 text-[#E8DFC8] border border-[#A0937A] text-xs sm:text-sm font-semibold tracking-wider uppercase rounded transition-colors"
                >
                  {t.exploreAttars}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES HORIZONTAL SCROLL (Mobile First) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#141414]">
              {t.categories}
            </h2>
            <span className="text-xs text-[#7A7060]">
              {language === 'ur' ? 'اپنی پسند کے مطابق انتخاب کریں' : 'Curated by olfactory profile'}
            </span>
          </div>
          <button
            onClick={() => navigateTo('shop')}
            className="text-xs font-semibold text-gold-700 hover:text-black flex items-center gap-1"
          >
            <span>View All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Horizontal Category Strip with touch-friendly pills */}
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-2 pt-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => handleCategoryClick(cat.filterType, cat.value)}
              className="flex flex-col items-center justify-center min-w-[82px] sm:min-w-[105px] py-3 px-2 bg-white border border-[#E4DFD3] rounded hover:border-gold-600 transition-colors shadow-xs shrink-0 active:scale-98"
            >
              <span className="text-xs sm:text-sm font-semibold text-[#181818]">
                {cat.label}
              </span>
              <span className="text-[10px] text-[#8C7D64] mt-0.5 font-urdu">
                {cat.urdu}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. BEST SELLERS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-4 sm:mb-6">
          <div>
            <span className="text-[11px] font-semibold tracking-widest text-[#88785E] uppercase block">
              Time-Tested Masterpieces
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141414] mt-0.5">
              {t.bestSellers}
            </h2>
          </div>
          <button
            onClick={() => {
              setFilters((prev) => ({ ...prev, sortBy: 'best_selling' }));
              navigateTo('shop');
            }}
            className="text-xs font-semibold text-[#222] hover:text-gold-700 flex items-center gap-1 underline underline-offset-4"
          >
            <span>See All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Product Grid: 2 columns mobile, 3 tablet, 4 desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. TESTER / DISCOVERY COLLECTION ("Try Before You Buy") */}
      <section className="bg-[#1C241E] text-[#F3EFE6] py-10 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Discovery Set Image */}
            <div className="relative aspect-4/3 rounded-lg overflow-hidden bg-[#121714] border border-[#334237] shadow-xl">
              <img
                src={DISCOVERY_SET_IMAGE}
                alt={discoverySet.name}
                className="w-full h-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 bg-[#E5D7B5] text-[#121212] text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-xs">
                5 × 3ml Miniature Flight
              </div>
            </div>

            {/* Discovery Content */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-gold-300 uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.tryBeforeYouBuy}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white">
                {discoverySet.name}
              </h2>
              <p className="text-xs sm:text-sm text-[#CDC4B2] leading-relaxed">
                {discoverySet.description}
              </p>

              {/* Vials Included List */}
              <div className="pt-2 border-t border-[#313E35] space-y-1.5 text-xs text-[#E1DAC9]">
                <span className="font-semibold text-gold-200 block mb-1">Includes 5 Iconic Distillations:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
                  <span>· Royal Oud Cambodi (3ml)</span>
                  <span>· Velvet White Musk (3ml)</span>
                  <span>· Shamama-tul-Amber (3ml)</span>
                  <span>· Gulab-e-Kashmir (3ml)</span>
                  <span>· Mysore Sandalwood (3ml)</span>
                </div>
              </div>

              {/* Price & CTA */}
              <div className="pt-4 flex items-baseline gap-3">
                <span className="text-2xl font-bold font-sans text-white tabular-nums flex items-baseline">
                  <span className="font-serif font-bold text-gold-300 mr-1 text-[0.9em]">₨</span>
                  <span>{discoverySet.variants[0].price.toLocaleString()}</span>
                </span>
                {discoverySet.variants[0].originalPrice && (
                  <span className="text-sm text-[#928C7E] line-through tabular-nums flex items-baseline">
                    <span className="font-serif mr-0.5">₨</span>
                    <span>{discoverySet.variants[0].originalPrice.toLocaleString()}</span>
                  </span>
                )}
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-2 py-0.5 rounded">
                  Save 23%
                </span>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() =>
                    navigateTo('product-detail', { slug: discoverySet.slug })
                  }
                  className="px-6 py-3 bg-[#E5D7B5] hover:bg-white text-[#121212] font-semibold text-xs tracking-wider uppercase rounded transition-colors"
                >
                  {t.exploreTesters}
                </button>
                <button
                  onClick={() => {
                    setFilters((prev) => ({ ...prev, category: 'Discovery' }));
                    navigateTo('shop');
                  }}
                  className="px-5 py-3 border border-[#6B8272] text-[#E5D7B5] hover:bg-white/10 font-semibold text-xs tracking-wider uppercase rounded transition-colors text-center"
                >
                  View All Discovery Sets
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. NEW ARRIVALS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-4 sm:mb-6">
          <div>
            <span className="text-[11px] font-semibold tracking-widest text-[#88785E] uppercase block">
              Recent Distillations
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141414] mt-0.5">
              {t.newArrivals}
            </h2>
          </div>
          <button
            onClick={() => {
              setFilters((prev) => ({ ...prev, sortBy: 'newest' }));
              navigateTo('shop');
            }}
            className="text-xs font-semibold text-[#222] hover:text-gold-700 flex items-center gap-1 underline underline-offset-4"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {newArrivals.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. GIFT COLLECTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-[#FAF6EE] border border-[#E6DFC9] rounded-2xl p-5 sm:p-8">
          <div className="max-w-xl mb-5">
            <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#8C6D2C] uppercase">
              <Gift className="w-4 h-4" />
              <span>{t.giftCollection}</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181818] mt-1">
              Luxury Presentation Chests
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {giftSets.map((giftProduct) => (
              <div
                key={giftProduct.id}
                onClick={() =>
                  navigateTo('product-detail', { slug: giftProduct.slug })
                }
                className="bg-white border border-[#E0D8C4] rounded-xl p-3.5 flex gap-3.5 hover:border-[#8C6D2C] hover:shadow-sm transition-all cursor-pointer"
              >
                <img
                  src={giftProduct.image}
                  alt={giftProduct.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg bg-[#F2EDE2] shrink-0"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-[10px] text-[#8C6D2C] font-bold uppercase tracking-wider">
                      {giftProduct.fragranceFamily}
                    </span>
                    <h3 className="font-serif text-sm sm:text-base font-bold text-[#141414] mt-0.5 leading-snug">
                      {language === 'ur' ? giftProduct.nameUrdu : giftProduct.name}
                    </h3>
                  </div>
                  <div className="pt-2 flex items-baseline gap-2">
                    <span className="font-bold text-sm text-[#111] tabular-nums flex items-baseline">
                      <span className="font-serif font-bold text-[#8C6D2C] mr-0.5">₨</span>
                      <span>{giftProduct.variants[0].price.toLocaleString()}</span>
                    </span>
                    {giftProduct.variants[0].originalPrice && (
                      <span className="text-xs text-[#888] line-through tabular-nums flex items-baseline">
                        <span className="font-serif mr-0.5">₨</span>
                        <span>{giftProduct.variants[0].originalPrice.toLocaleString()}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE US (Authentic claims supported by the business) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-[11px] font-semibold tracking-widest text-gold-700 uppercase block">
            Purity & Integrity
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141414] mt-0.5">
            {t.whyChooseUs}
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-white border border-[#EAE5D8] rounded text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-[#F5F1E6] text-[#7A5A23] flex items-center justify-center mx-auto">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-sm font-bold text-[#181818]">
              {t.authenticProducts}
            </h3>
            <p className="text-[11px] text-[#756A59] leading-relaxed">
              {t.authenticDesc}
            </p>
          </div>

          <div className="p-4 bg-white border border-[#EAE5D8] rounded text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-[#F5F1E6] text-[#7A5A23] flex items-center justify-center mx-auto">
              <CreditCard className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-sm font-bold text-[#181818]">
              {t.cashOnDelivery}
            </h3>
            <p className="text-[11px] text-[#756A59] leading-relaxed">
              {t.codDesc}
            </p>
          </div>

          <div className="p-4 bg-white border border-[#EAE5D8] rounded text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-[#F5F1E6] text-[#7A5A23] flex items-center justify-center mx-auto">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-sm font-bold text-[#181818]">
              {t.fastDelivery}
            </h3>
            <p className="text-[11px] text-[#756A59] leading-relaxed">
              {t.fastDesc}
            </p>
          </div>

          <div className="p-4 bg-white border border-[#EAE5D8] rounded text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-[#F5F1E6] text-[#7A5A23] flex items-center justify-center mx-auto">
              <RotateCcw className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-sm font-bold text-[#181818]">
              {t.easyReturns}
            </h3>
            <p className="text-[11px] text-[#756A59] leading-relaxed">
              {t.returnsDesc}
            </p>
          </div>
        </div>
      </section>

      {/* 8. CUSTOMER REVIEWS (Real Verified Purchases) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141414]">
              {t.customerReviews}
            </h2>
          </div>
          <div className="flex items-center text-xs text-[#7A6D56]">
            <span className="font-bold text-[#141414] mr-1">4.9 / 5.0</span>
            <span>Overall Rating</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              stars: 5,
              name: 'Tariq Mehmood',
              city: 'Lahore (Cantt)',
              title: 'Authentic Cambodi character, zero alcohol harshness',
              comment:
                'Ordered the 6ml vial via Cash on Delivery in Lahore. Received within 2 days in immaculate packaging with wax seal. The sweet amber and rich oud drydown is magnificent.',
            },
            {
              stars: 5,
              name: 'Ayesha Siddiqui',
              city: 'Islamabad (F-7)',
              title: 'The cleanest attar I have ever smelled',
              comment:
                'Velvet White Musk has non-sticky, thick texture and smells like luxury hotel linens and fresh dew. Doesn’t trigger migraines at all. Highly recommended.',
            },
            {
              stars: 5,
              name: 'Zainab Malik',
              city: 'Faisalabad',
              title: 'Best gift box packaging in Pakistan',
              comment:
                'Ordered the 5x 3ml Discovery Set for my husband on our anniversary. The emerald box, golden lettering, and velvet presentation felt like high-end European niche perfumery.',
            },
          ].map((rev, idx) => (
            <div
              key={idx}
              className="p-5 bg-white border border-[#EAE5D8] rounded flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center text-amber-500 mb-2">
                  {[...Array(rev.stars)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <h4 className="font-serif text-sm font-semibold text-[#181818] mb-1 leading-snug">
                  &ldquo;{rev.title}&rdquo;
                </h4>
                <p className="text-xs text-[#6B6150] leading-relaxed">
                  {rev.comment}
                </p>
              </div>

              <div className="pt-4 mt-3 border-t border-[#F2EEE4] flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-[#181818] block">{rev.name}</span>
                  <span className="text-[10px] text-[#887F72]">{rev.city}</span>
                </div>
                <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{t.verifiedPurchase}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. WHATSAPP CONCIERGE BANNER */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-[#121212] text-[#F4EEDD] p-5 sm:p-8 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#2E2E2E]">
          <div className="text-center sm:text-left">
            <h3 className="font-serif text-xl sm:text-2xl font-normal text-white">
              {t.whatsappHelp}
            </h3>
            <p className="text-xs text-[#BDB4A1] mt-1">
              Chat directly with our concierge on WhatsApp for quick advice or instant ordering.
            </p>
          </div>
          <div className="shrink-0 w-full sm:w-auto">
            <WhatsAppButton
              customText={t.chatOnWhatsapp}
              className="w-full sm:w-auto py-2.5 px-5 text-xs"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
