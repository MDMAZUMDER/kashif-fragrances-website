import React, { useMemo } from 'react';
import { Filter, SlidersHorizontal, X, ArrowUpDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const Shop: React.FC = () => {
  const {
    productsList,
    filters,
    setFilters,
    resetFilters,
    setIsFilterOpen,
    language,
  } = useStore();

  const filteredProducts = useMemo(() => {
    let result = [...productsList];

    // Category / Gender filter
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

    // Gender specific filter
    if (filters.gender && filters.gender !== 'All') {
      result = result.filter((p) => p.gender === filters.gender);
    }

    // Fragrance Families
    if (filters.fragranceFamilies.length > 0) {
      result = result.filter((p) =>
        filters.fragranceFamilies.includes(p.fragranceFamily)
      );
    }

    // Sizes
    if (filters.sizes.length > 0) {
      result = result.filter((p) =>
        p.variants.some((v) => filters.sizes.includes(v.size))
      );
    }

    // Max Price
    if (filters.maxPrice) {
      result = result.filter((p) =>
        p.variants.some((v) => v.price <= filters.maxPrice)
      );
    }

    // In-Stock
    if (filters.inStockOnly) {
      result = result.filter((p) => p.variants.some((v) => v.inStock));
    }

    // Discount Only
    if (filters.discountOnly) {
      result = result.filter((p) =>
        p.variants.some((v) => v.originalPrice && v.originalPrice > v.price)
      );
    }

    // Sorting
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
    (filters.discountOnly ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Header */}
      <div className="border-b border-[#E8E4DA] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#141414]">
            {language === 'ur' ? 'تمام خالص روغنی عطریات' : 'Shop All Attars'}
          </h1>
          <p className="text-xs text-[#7A7060] mt-1">
            Pure concentrated perfume oils · 0% Alcohol · Nationwide delivery
          </p>
        </div>

        {/* Filter and Sort Bar */}
        <div className="flex items-center gap-2">
          {/* Filter Bottom Sheet Trigger */}
          <button
            onClick={() => setIsFilterOpen(true)}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-[#DDD7C9] rounded-xl text-xs font-semibold text-[#181818] hover:border-[#141414] transition-all shadow-xs cursor-pointer active:scale-98"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#8C6D2C]" />
            <span>Filter</span>
            {activeFiltersCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-[#121212] text-[#F3ECD8] text-[10px] font-bold flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </button>

          {/* Quick Sort Dropdown */}
          <div className="relative">
            <select
              value={filters.sortBy}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  sortBy: e.target.value as typeof filters.sortBy,
                }))
              }
              className="py-2.5 pl-3 pr-8 bg-white border border-[#DDD7C9] rounded-xl text-xs font-semibold text-[#181818] appearance-none focus:outline-none focus:border-[#141414] cursor-pointer shadow-xs"
            >
              <option value="featured">Sort: Featured</option>
              <option value="best_selling">Sort: Best Selling</option>
              <option value="newest">Sort: Newest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="highest_rated">Highest Rated</option>
            </select>
            <ArrowUpDown className="w-3.5 h-3.5 text-[#777] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Quick Category Tab Filter */}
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
                    fragranceFamilies: cat === 'All' ? [] : prev.fragranceFamilies,
                  }))
                }
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all border cursor-pointer ${
                  active
                    ? 'bg-[#121212] text-[#FAF6EE] border-[#121212] shadow-xs'
                    : 'bg-white text-[#4A4A4A] border-[#E2DDD0] hover:border-[#999]'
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

      {/* Active Filters Display */}
      {activeFiltersCount > 0 && (
        <div className="flex items-center gap-2 flex-wrap text-xs text-[#555] bg-[#FAF8F5] border border-[#EAE5D9] p-2.5 rounded-xl">
          <span className="font-semibold text-[#111]">Active Filters:</span>
          {filters.category !== 'All' && (
            <span className="inline-flex items-center gap-1.5 bg-white px-2.5 py-1 rounded-lg border border-[#DDD7C9] text-xs font-medium text-[#141414]">
              <span>{filters.category}</span>
              <button
                onClick={() => setFilters((p) => ({ ...p, category: 'All' }))}
                className="text-[#888] hover:text-black cursor-pointer"
                aria-label="Remove filter"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.fragranceFamilies.map((fam) => (
            <span
              key={fam}
              className="inline-flex items-center gap-1.5 bg-white px-2.5 py-1 rounded-lg border border-[#DDD7C9] text-xs font-medium text-[#141414]"
            >
              <span>{fam}</span>
              <button
                onClick={() =>
                  setFilters((p) => ({
                    ...p,
                    fragranceFamilies: p.fragranceFamilies.filter((f) => f !== fam),
                  }))
                }
                className="text-[#888] hover:text-black cursor-pointer"
                aria-label={`Remove ${fam} filter`}
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          {filters.sizes.map((sz) => (
            <span
              key={sz}
              className="inline-flex items-center gap-1.5 bg-white px-2.5 py-1 rounded-lg border border-[#DDD7C9] text-xs font-medium text-[#141414]"
            >
              <span>{sz}</span>
              <button
                onClick={() =>
                  setFilters((p) => ({
                    ...p,
                    sizes: p.sizes.filter((s) => s !== sz),
                  }))
                }
                className="text-[#888] hover:text-black cursor-pointer"
                aria-label={`Remove ${sz} size filter`}
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          {filters.maxPrice < 25000 && (
            <span className="inline-flex items-center gap-1.5 bg-white px-2.5 py-1 rounded-lg border border-[#DDD7C9] text-xs font-medium text-[#141414]">
              <span>Max ₨ {filters.maxPrice.toLocaleString()}</span>
              <button
                onClick={() => setFilters((p) => ({ ...p, maxPrice: 25000 }))}
                className="text-[#888] hover:text-black cursor-pointer"
                aria-label="Reset max price"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.discountOnly && (
            <span className="inline-flex items-center gap-1.5 bg-white px-2.5 py-1 rounded-lg border border-[#DDD7C9] text-xs font-medium text-[#141414]">
              <span>Special Offers</span>
              <button
                onClick={() => setFilters((p) => ({ ...p, discountOnly: false }))}
                className="text-[#888] hover:text-black cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.inStockOnly && (
            <span className="inline-flex items-center gap-1.5 bg-white px-2.5 py-1 rounded-lg border border-[#DDD7C9] text-xs font-medium text-[#141414]">
              <span>In Stock Only</span>
              <button
                onClick={() => setFilters((p) => ({ ...p, inStockOnly: false }))}
                className="text-[#888] hover:text-black cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          <button
            onClick={resetFilters}
            className="text-xs text-[#8C6D2C] hover:underline font-semibold ml-auto cursor-pointer"
          >
            Clear All
          </button>
        </div>
      )}

      {/* Product Grid: 2 cols mobile, 3 cols tablet, 4 cols desktop */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="py-16 text-center bg-white border border-[#E8E4DA] rounded-lg p-8">
          <Filter className="w-10 h-10 text-[#A0937E] mx-auto mb-3 stroke-[1.5]" />
          <h3 className="font-serif text-lg font-bold text-[#141414]">
            No matching fragrances found
          </h3>
          <p className="text-xs text-[#7A7060] max-w-sm mx-auto mt-1 mb-4 leading-relaxed">
            Try loosening your price filters or removing some fragrance families to see more handcrafted attars.
          </p>
          <button
            onClick={resetFilters}
            className="px-5 py-2.5 bg-[#121212] text-[#F3ECD8] text-xs font-semibold rounded hover:bg-gold-700 transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
};
