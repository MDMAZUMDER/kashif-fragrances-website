import React from 'react';
import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const Wishlist: React.FC = () => {
  const { wishlist, productsList, navigateTo, language } = useStore();

  const favoriteProducts = productsList.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-6">
      <div className="border-b border-[#E5DEC9] pb-4">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F6D2C] block mb-1">
          Personal Curation
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111]">
          {language === 'ur' ? 'میری پسندیدہ فہرست' : 'My Saved Fragrances'}
        </h1>
        <p className="text-xs sm:text-sm text-[#5A5347] mt-1">
          Your personal olfactory curation saved on this device.
        </p>
      </div>

      {favoriteProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {favoriteProducts.map((product) => (
            <ProductCard key={product.id} product={product} headingLevel="h2" />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center bg-white border border-[#E5DEC9] rounded-sm p-8 max-w-md mx-auto space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#F5F0E7] text-[#8F6D2C] flex items-center justify-center mx-auto border border-[#E5DEC9]">
            <Heart className="w-7 h-7 stroke-[1.5]" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-xl font-semibold text-[#111111]">
            Your wishlist is empty
          </h2>
          <p className="text-xs text-[#5A5347] leading-relaxed">
            Tap the heart icon on any artisanal attar or discovery set to save it here for later.
          </p>
          <button
            onClick={() => navigateTo('shop')}
            className="mt-2 px-7 py-3 bg-[#111111] text-[#F5F0E7] text-xs font-bold uppercase tracking-[0.16em] rounded-sm hover:bg-[#C5A15B] hover:text-[#111111] transition-colors cursor-pointer"
          >
            Explore Fragrances
          </button>
        </div>
      )}
    </div>
  );
};
