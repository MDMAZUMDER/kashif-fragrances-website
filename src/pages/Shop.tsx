import React, { useMemo } from 'react';
import { Filter, SlidersHorizontal, X, ArrowUpDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { prefetchOverlay } from '../utils/routeLoaders';

export const Shop: React.FC = () => {
  const {
    productsList,
    filters,
    setFilters,
    resetFilters,
    setIsFilterOpen,
    language,
    storeConfig,
  } = useStore();

  const filteredProducts = useMemo(() => {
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

    if (filters.sortBy === 'best_selling') {
      result.sort((a, b) => (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0));
    } else if (filters.sortBy === 'newest') {
      result.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
    } else if (filters.sortBy === 'price_asc') {
      result.sort((a, b) => a.variants[0].price - b.variants[0].price);
    } else if (filters.sortBy === 'price_desc') {
      result.sort((a, b) => b.variants[0].price - a.variants[0].price);
    } else if (filters.sortBy === 'highest_rated') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [productsList, filters]);

  const activeFiltersCount =
    (filters.category !== 'All' ? 1 : 0) +
    (filters.gender !== 'All' ? 1 : 0) +
    filters.fragranceFamilies.length +
    filters.sizes.length +
    (filters.maxPrice < 25000 ? 1 : 0) +
    (filters.discountOnly ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-24 sm:pb-16 space-y-6">
      {/* Header */}
      <div className="border-b border-[#E2D9C9] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8F6D2C] block">
            Artisanal Collection
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111] mt-0.5">
            {language === 'ur' ? 'تمام خالص روغنی عطریات' : 'All Attars & Oils'}
          </h1>
          <p className="text-xs text-[#5C5549] mt-1">
            Pure concentrated perfume oils · 0% Alcohol · Showing {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'fragrance' : 'fragrances'}
          </p>
        </div>

        {/* Filter & Sort Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsFilterOpen(true)}
            onMouseEnter={() => prefetchOverlay('filter-sheet')}
            onTouchStart={() => prefetchOverlay('filter-sheet')}
            className="flex-1 sm:flex-initial min-h-[42px] flex items-center justify-center gap-2 px-4 py-2 bg-white border border-[#D4CBB8] rounded-xs text-xs font-semibold text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#8F6D2C]" />
            <span>Filter</span>
            {activeFiltersCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-xs bg-[#111111] text-[#F5F0E7] text-[10px] font-semibold tabular-nums">
                {activeFiltersCount}
              </span>
            )}
          </button>

          <div className="relative">
            <select
              value={filters.sortBy}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  sortBy: e.target.value as typeof filters.sortBy,
                }))
              }
              aria-label="Sort fragrances"
              className="min-h-[42px] py-2 pl-3 pr-8 bg-white border border-[#D4CBB8] rounded-xs text-xs font-semibold text-[#111111] appearance-none focus:outline-none focus:border-[#111111] cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="best_selling">Sort: Best Selling</option>
              <option value="newest">Sort: Newest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="highest_rated">Highest Rated</option>
            </select>
            <ArrowUpDown className="w-3.5 h-3.5 text-[#6B6254] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {['All', 'Oud', 'Musk', 'Amber', 'Floral', 'Woody', 'Discovery', 'Gift'].map(
          (cat) => {
            const active = filters.category === cat;
            return (
              <button
                key={cat}
                onClick={() =>
                  setFilters((prev) => ({
                    ...prev,
                    category: cat,
                    fragranceFamilies: ['Oud', 'Musk', 'Amber', 'Floral', 'Woody'].includes(cat)
                      ? [cat as typeof prev.fragranceFamilies[number]]
                      : [],
                  }))
                }
                className={`min-h-[38px] px-4 py-1.5 rounded-xs text-xs font-medium whitespace-nowrap transition-colors border cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-[#F5F0E7] border-[#111111]'
                    : 'bg-white text-[#4A4338] border-[#DDD4C2] hover:border-[#111111]'
                }`}
              >
                {cat === 'All'
                  ? 'All Fragrances'
                  : cat === 'Discovery'
                  ? 'Discovery Sets'
                  : cat === 'Gift'
                  ? 'Gift Boxes'
                  : cat}
              </button>
            );
          }
        )}
      </div>

      {/* Active Filters Summary */}
      {activeFiltersCount > 0 && (
        <div className="flex items-center gap-2 flex-wrap text-xs text-[#5C5549] bg-white border border-[#E2D9C9] p-3 rounded-xs">
          <span className="font-semibold text-[#111111]">Active:</span>
          {filters.category !== 'All' && (
            <span className="inline-flex items-center gap-1.5 bg-[#FAF7F2] px-2.5 py-1 rounded-xs border border-[#DDD4C2] text-xs font-medium text-[#111111]">
              <span>{filters.category}</span>
              <button
                onClick={() => setFilters((p) => ({ ...p, category: 'All' }))}
                className="text-[#7A7060] hover:text-[#111111] cursor-pointer"
                aria-label="Remove category filter"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.gender !== 'All' && (
            <span className="inline-flex items-center gap-1.5 bg-[#FAF7F2] px-2.5 py-1 rounded-xs border border-[#DDD4C2] text-xs font-medium text-[#111111]">
              <span>{filters.gender}</span>
              <button
                onClick={() => setFilters((p) => ({ ...p, gender: 'All' }))}
                className="text-[#7A7060] hover:text-[#111111] cursor-pointer"
                aria-label="Remove gender filter"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.fragranceFamilies.map((fam) => (
            <span
              key={fam}
              className="inline-flex items-center gap-1.5 bg-[#FAF7F2] px-2.5 py-1 rounded-xs border border-[#DDD4C2] text-xs font-medium text-[#111111]"
            >
              <span>{fam}</span>
              <button
                onClick={() =>
                  setFilters((p) => ({
                    ...p,
                    category: p.category === fam ? 'All' : p.category,
                    fragranceFamilies: p.fragranceFamilies.filter((f) => f !== fam),
                  }))
                }
                className="text-[#7A7060] hover:text-[#111111] cursor-pointer"
                aria-label={`Remove ${fam} filter`}
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          {filters.sizes.map((sz) => (
            <span
              key={sz}
              className="inline-flex items-center gap-1.5 bg-[#FAF7F2] px-2.5 py-1 rounded-xs border border-[#DDD4C2] text-xs font-medium text-[#111111]"
            >
              <span>{sz}</span>
              <button
                onClick={() =>
                  setFilters((p) => ({
                    ...p,
                    sizes: p.sizes.filter((s) => s !== sz),
                  }))
                }
                className="text-[#7A7060] hover:text-[#111111] cursor-pointer"
                aria-label={`Remove ${sz} size filter`}
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          {filters.maxPrice < 25000 && (
            <span className="inline-flex items-center gap-1.5 bg-[#FAF7F2] px-2.5 py-1 rounded-xs border border-[#DDD4C2] text-xs font-medium text-[#111111]">
              <span>
                Max {storeConfig.currencySymbol} {filters.maxPrice.toLocaleString()}
              </span>
              <button
                onClick={() => setFilters((p) => ({ ...p, maxPrice: 25000 }))}
                className="text-[#7A7060] hover:text-[#111111] cursor-pointer"
                aria-label="Reset max price"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.discountOnly && (
            <span className="inline-flex items-center gap-1.5 bg-[#FAF7F2] px-2.5 py-1 rounded-xs border border-[#DDD4C2] text-xs font-medium text-[#111111]">
              <span>Special Offers</span>
              <button
                onClick={() => setFilters((p) => ({ ...p, discountOnly: false }))}
                aria-label="Remove special offers filter"
                className="text-[#7A7060] hover:text-[#111111] cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.inStockOnly && (
            <span className="inline-flex items-center gap-1.5 bg-[#FAF7F2] px-2.5 py-1 rounded-xs border border-[#DDD4C2] text-xs font-medium text-[#111111]">
              <span>In Stock Only</span>
              <button
                onClick={() => setFilters((p) => ({ ...p, inStockOnly: false }))}
                className="text-[#7A7060] hover:text-[#111111] cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          <button
            onClick={resetFilters}
            className="text-xs text-[#8F6D2C] hover:underline font-semibold ml-auto cursor-pointer"
          >
            Clear All
          </button>
        </div>
      )}

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} headingLevel="h2" />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center bg-white border border-[#E2D9C9] rounded-sm p-8">
          <Filter className="w-9 h-9 text-[#8F6D2C] mx-auto mb-3 stroke-[1.5]" aria-hidden="true" />
          <h2 className="font-serif text-xl font-semibold text-[#111111]">
            No matching fragrances found
          </h2>
          <p className="text-xs text-[#5C5549] max-w-sm mx-auto mt-1.5 mb-5 leading-relaxed">
            Try adjusting your price range or clearing selected olfactory filters.
          </p>
          <button
            onClick={resetFilters}
            className="px-6 py-2.5 bg-[#111111] text-[#F5F0E7] text-xs font-semibold uppercase tracking-wider rounded-xs hover:bg-[#C5A15B] hover:text-[#111111] transition-colors cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
};
