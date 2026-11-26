import React from 'react';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const Wishlist: React.FC = () => {
  const { wishlist, productsList, navigateTo, language } = useStore();

  const favoriteProducts = productsList.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="border-b border-[#E8E4DA] pb-4">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#141414]">
          {language === 'ur' ? 'میری پسندیدہ فہرست' : 'My Saved Fragrances'}
        </h1>
        <p className="text-xs text-[#7A705E] mt-0.5">
          Your personal olfactory curation saved to this device.
        </p>
      </div>

      {favoriteProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {favoriteProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center bg-white border border-[#E8E4DA] rounded-lg p-8 max-w-md mx-auto space-y-3">
          <div className="w-16 h-16 rounded-full bg-[#FAF7F0] text-[#8C7D64] flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8 stroke-[1.4]" />
          </div>
          <h3 className="font-serif text-xl font-bold text-[#141414]">
            Your wishlist is empty
          </h3>
          <p className="text-xs text-[#7A7060] leading-relaxed">
            Tap the heart icon on any artisanal attar or discovery set to save it here for later.
          </p>
          <button
            onClick={() => navigateTo('shop')}
            className="mt-2 px-6 py-2.5 bg-[#121212] text-[#F3ECD8] text-xs font-semibold rounded hover:bg-gold-700 transition-colors"
          >
            Explore Fragrances
          </button>
        </div>
      )}
    </div>
  );
};
