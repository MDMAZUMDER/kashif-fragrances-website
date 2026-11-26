import React, { useMemo } from 'react';
import { X, Check, RotateCcw, Tag, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FragranceFamily } from '../types';

export const FilterBottomSheet: React.FC = () => {
  const {
    isFilterOpen,
    setIsFilterOpen,
    filters,
    setFilters,
    resetFilters,
    language,
    productsList,
    storeConfig,
  } = useStore();

  const fragranceFamilies: FragranceFamily[] = [
    'Oud',
    'Musk',
    'Amber',
    'Floral',
    'Woody',
    'Fresh',
    'Oriental',
    'Spicy',
  ];

  const genders = ['All', 'Men', 'Women', 'Unisex'];
  const sizes = ['3ml', '6ml', '12ml', '30ml', 'Discovery Set'];

  const sortOptions: { label: string; value: typeof filters.sortBy }[] = [
    { label: 'Featured', value: 'featured' },
    { label: 'Best Selling', value: 'best_selling' },
    { label: 'New Arrivals', value: 'newest' },
    { label: 'Price: Low to High', value: 'price_asc' },
    { label: 'Price: High to Low', value: 'price_desc' },
    { label: 'Top Rated', value: 'highest_rated' },
  ];

  const matchingCount = useMemo(() => {
    let result = [...productsList];

    if (filters.category && filters.category !== 'All') {
      if (['Men', 'Women', 'Unisex'].includes(filters.category)) {
        result = result.filter((p) => p.gender === filters.category);
      } else if (filters.category === 'Discovery') {
        result = result.filter((p) => p.isDiscoverySet);
      } else if (filters.category === 'Gift') {
        result = result.filter((p) => p.isGiftSet);
      } else {
        result = result.filter((p) => p.fragranceFamily === filters.category);
      }
    }

    if (filters.gender && filters.gender !== 'All') {
      result = result.filter((p) => p.gender === filters.gender);
    }

    if (filters.fragranceFamilies.length > 0) {
      result = result.filter((p) =>
        filters.fragranceFamilies.includes(p.fragranceFamily)
      );
    }

    if (filters.sizes.length > 0) {
      result = result.filter((p) =>
        p.variants.some((v) => filters.sizes.includes(v.size))
      );
    }

    if (filters.maxPrice) {
      result = result.filter((p) =>
        p.variants.some((v) => v.price <= filters.maxPrice)
      );
    }

    if (filters.inStockOnly) {
      result = result.filter((p) => p.variants.some((v) => v.inStock));
    }

    if (filters.discountOnly) {
      result = result.filter((p) =>
        p.variants.some((v) => v.originalPrice && v.originalPrice > v.price)
      );
    }

    return result.length;
  }, [productsList, filters]);

  const activeFiltersCount =
    (filters.category !== 'All' ? 1 : 0) +
    (filters.gender !== 'All' ? 1 : 0) +
    filters.fragranceFamilies.length +
    filters.sizes.length +
    (filters.maxPrice < 25000 ? 1 : 0) +
    (filters.discountOnly ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0) +
    (filters.sortBy !== 'featured' ? 1 : 0);

  if (!isFilterOpen) return null;

  const toggleFamily = (fam: FragranceFamily) => {
    setFilters((prev) => {
      const exists = prev.fragranceFamilies.includes(fam);
      return {
        ...prev,
        fragranceFamilies: exists
          ? prev.fragranceFamilies.filter((f) => f !== fam)
          : [...prev.fragranceFamilies, fam],
      };
    });
  };

  const toggleSize = (size: string) => {
    setFilters((prev) => {
      const exists = prev.sizes.includes(size);
      return {
        ...prev,
        sizes: exists ? prev.sizes.filter((s) => s !== size) : [...prev.sizes, size],
      };
    });
  };

  return (
    <div
      onClick={() => setIsFilterOpen(false)}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Filter fragrances"
    >
      <div
        className="w-full max-w-lg bg-[#F5F0E7] rounded-t-lg sm:rounded-sm max-h-[88vh] flex flex-col shadow-2xl overflow-hidden border border-[#DDD4C2]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden pt-2.5 pb-1 flex justify-center bg-[#FAF7F2]">
          <div className="w-10 h-1 rounded-full bg-[#D4CBB8]" />
        </div>

        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E2D9C9] flex items-center justify-between bg-[#FAF7F2]">
          <div className="flex items-center gap-2.5">
            <h3 className="font-serif text-xl font-semibold text-[#111111]">
              {language === 'ur' ? 'فلٹرز اور چھانٹی' : 'Filter & Refine'}
            </h3>
            {activeFiltersCount > 0 && (
              <span className="px-2 py-0.5 text-[10px] font-semibold rounded-xs bg-[#111111] text-[#F5F0E7]">
                {activeFiltersCount} active
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {activeFiltersCount > 0 && (
              <button
                onClick={resetFilters}
                type="button"
                className="text-xs font-semibold text-[#8F6D2C] hover:text-[#111111] flex items-center gap-1 px-2.5 py-1.5 rounded-xs hover:bg-[#EAE2D3] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
            <button
              onClick={() => setIsFilterOpen(false)}
              className="w-9 h-9 rounded-xs flex items-center justify-center text-[#5C5549] hover:text-[#111111] hover:bg-[#EAE2D3] transition-colors cursor-pointer"
              aria-label="Close filters"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 overflow-y-auto space-y-6 text-sm no-scrollbar">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F6D2C] block mb-2.5">
              {language === 'ur' ? 'ترتیب (Sort By)' : 'Sort Fragrances'}
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {sortOptions.map((opt) => {
                const active = filters.sortBy === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() =>
                      setFilters((prev) => ({
                        ...prev,
                        sortBy: opt.value,
                      }))
                    }
                    className={`py-2 px-2.5 rounded-xs text-xs font-medium transition-colors text-center border cursor-pointer ${
                      active
                        ? 'bg-[#111111] text-[#F5F0E7] border-[#111111]'
                        : 'bg-white text-[#4A4338] border-[#DDD4C2] hover:border-[#111111]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F6D2C]">
                {language === 'ur' ? 'خوشبو کے خاندان' : 'Fragrance Family'}
              </span>
              {filters.fragranceFamilies.length > 0 && (
                <span className="text-[11px] text-[#6B6254]">
                  {filters.fragranceFamilies.length} selected
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {fragranceFamilies.map((family) => {
                const active = filters.fragranceFamilies.includes(family);
                return (
                  <button
                    key={family}
                    type="button"
                    onClick={() => toggleFamily(family)}
                    className={`px-3 py-1.5 rounded-xs text-xs font-medium transition-colors flex items-center gap-1.5 border cursor-pointer ${
                      active
                        ? 'bg-[#111111] text-[#F5F0E7] border-[#111111]'
                        : 'bg-white text-[#3B352C] border-[#DDD4C2] hover:border-[#111111]'
                    }`}
                  >
                    {active && <Check className="w-3 h-3 text-[#C5A15B]" />}
                    <span>{family}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F6D2C] block mb-2.5">
              {language === 'ur' ? 'صنف (Gender)' : 'Suitable For'}
            </span>
            <div className="grid grid-cols-4 gap-2">
              {genders.map((g) => {
                const active = filters.gender === g;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setFilters((prev) => ({ ...prev, gender: g }))}
                    className={`py-2 text-xs font-medium rounded-xs transition-colors border text-center cursor-pointer ${
                      active
                        ? 'bg-[#111111] text-[#F5F0E7] border-[#111111]'
                        : 'bg-white text-[#3B352C] border-[#DDD4C2] hover:border-[#111111]'
                    }`}
                  >
                    {g}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F6D2C]">
                {language === 'ur' ? 'سائز (Size)' : 'Flacon Size'}
              </span>
              {filters.sizes.length > 0 && (
                <span className="text-[11px] text-[#6B6254]">
                  {filters.sizes.length} selected
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {sizes.map((sz) => {
                const active = filters.sizes.includes(sz);
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => toggleSize(sz)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-xs transition-colors flex items-center gap-1.5 border cursor-pointer ${
                      active
                        ? 'bg-[#111111] text-[#F5F0E7] border-[#111111]'
                        : 'bg-white text-[#3B352C] border-[#DDD4C2] hover:border-[#111111]'
                    }`}
                  >
                    {active && <Check className="w-3 h-3 text-[#C5A15B]" />}
                    <span>{sz}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold mb-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F6D2C]">
                {language === 'ur' ? 'زیادہ سے زیادہ قیمت' : 'Max Price'}
              </span>
              <span className="tabular-nums font-semibold text-sm text-[#111111]">
                {storeConfig.currencySymbol} {filters.maxPrice.toLocaleString()}
              </span>
            </div>

            <input
              type="range"
              min={1500}
              max={25000}
              step={500}
              value={filters.maxPrice}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))
              }
              className="w-full h-1.5 bg-[#DDD4C2] rounded-xs appearance-none cursor-pointer accent-[#111111]"
            />

            <div className="flex justify-between text-[11px] text-[#6B6254] mt-1.5 tabular-nums">
              <span>{storeConfig.currencySymbol} 1,500</span>
              <span>{storeConfig.currencySymbol} 25,000+</span>
            </div>

            <div className="flex flex-wrap gap-1.5 mt-2.5">
              {[
                { label: `Under ${storeConfig.currencySymbol} 3k`, max: 3000 },
                { label: `Under ${storeConfig.currencySymbol} 5k`, max: 5000 },
                { label: `Under ${storeConfig.currencySymbol} 10k`, max: 10000 },
                { label: 'All Prices', max: 25000 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, maxPrice: preset.max }))}
                  className={`px-2.5 py-1 text-[11px] rounded-xs transition-colors border cursor-pointer ${
                    filters.maxPrice === preset.max
                      ? 'bg-[#111111] text-[#F5F0E7] border-[#111111] font-medium'
                      : 'bg-white text-[#5C5549] border-[#DDD4C2] hover:border-[#111111]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-[#E2D9C9]">
            <label className="flex items-center justify-between p-3 bg-white border border-[#DDD4C2] rounded-xs cursor-pointer hover:border-[#111111] transition-colors">
              <div className="flex items-center gap-2.5">
                <Tag className="w-4 h-4 text-[#8F6D2C]" />
                <span className="text-xs font-medium text-[#111111]">
                  Special Offers & Discounts Only
                </span>
              </div>
              <input
                type="checkbox"
                checked={filters.discountOnly}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, discountOnly: e.target.checked }))
                }
                className="w-4 h-4 accent-[#111111] cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 bg-white border border-[#DDD4C2] rounded-xs cursor-pointer hover:border-[#111111] transition-colors">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#8F6D2C]" />
                <span className="text-xs font-medium text-[#111111]">
                  In-Stock Items Only
                </span>
              </div>
              <input
                type="checkbox"
                checked={filters.inStockOnly}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, inStockOnly: e.target.checked }))
                }
                className="w-4 h-4 accent-[#111111] cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-[#E2D9C9] bg-white flex items-center gap-3">
          <button
            onClick={resetFilters}
            type="button"
            disabled={activeFiltersCount === 0}
            className="px-4 py-3 text-xs font-semibold text-[#5C5549] hover:text-[#111111] border border-[#DDD4C2] rounded-xs hover:bg-[#FAF7F2] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Clear All
          </button>
          <button
            onClick={() => setIsFilterOpen(false)}
            type="button"
            className="flex-1 py-3 bg-[#111111] hover:bg-[#C5A15B] hover:text-[#111111] text-[#F5F0E7] font-semibold text-xs uppercase tracking-[0.14em] rounded-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            <span>
              {matchingCount === 0
                ? 'No Matches'
                : `Show ${matchingCount} ${matchingCount === 1 ? 'Fragrance' : 'Fragrances'}`}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
