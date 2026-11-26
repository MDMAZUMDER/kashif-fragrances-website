import React from 'react';
import { Home, Sparkles, Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const BottomNav: React.FC = () => {
  const {
    activeView,
    navigateTo,
    setIsCartDrawerOpen,
    wishlist,
    cart,
    language,
  } = useStore();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const isHome = activeView === 'home';
  const isShop = activeView === 'shop';
  const isWishlist = activeView === 'wishlist';

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#FAF9F6]/98 backdrop-blur-md border-t border-[#E8E6DF] lg:hidden safe-area-pb"
    >
      <div className="grid grid-cols-4 h-15 max-w-md mx-auto items-center px-2">
        {/* 1. Home */}
        <button
          onClick={() => navigateTo('home')}
          className={`flex flex-col items-center justify-center h-full transition-colors focus:outline-none ${
            isHome ? 'text-[#121212]' : 'text-[#777] hover:text-[#222]'
          }`}
        >
          <Home
            className={`w-5 h-5 transition-transform ${isHome ? 'scale-110 stroke-[2.2]' : 'stroke-[1.7]'}`}
          />
          <span
            className={`text-[10px] mt-1 tracking-tight ${
              isHome ? 'font-semibold text-[#121212]' : 'font-medium'
            }`}
          >
            {language === 'ur' ? 'ہوم' : 'Home'}
          </span>
        </button>

        {/* 2. Shop */}
        <button
          onClick={() => navigateTo('shop')}
          className={`flex flex-col items-center justify-center h-full transition-colors focus:outline-none ${
            isShop ? 'text-[#121212]' : 'text-[#777] hover:text-[#222]'
          }`}
        >
          <Sparkles
            className={`w-5 h-5 transition-transform ${isShop ? 'scale-110 stroke-[2.2] text-[#8C6D2C]' : 'stroke-[1.7]'}`}
          />
          <span
            className={`text-[10px] mt-1 tracking-tight ${
              isShop ? 'font-semibold text-[#121212]' : 'font-medium'
            }`}
          >
            {language === 'ur' ? 'شاپ' : 'Shop'}
          </span>
        </button>

        {/* 3. Wishlist */}
        <button
          onClick={() => navigateTo('wishlist')}
          className={`flex flex-col items-center justify-center h-full relative transition-colors focus:outline-none ${
            isWishlist ? 'text-[#121212]' : 'text-[#777] hover:text-[#222]'
          }`}
        >
          <div className="relative">
            <Heart
              className={`w-5 h-5 transition-transform ${
                isWishlist ? 'scale-110 fill-[#121212] text-[#121212]' : 'stroke-[1.7]'
              }`}
            />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-gold-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </div>
          <span
            className={`text-[10px] mt-1 tracking-tight ${
              isWishlist ? 'font-semibold text-[#121212]' : 'font-medium'
            }`}
          >
            {language === 'ur' ? 'وش لسٹ' : 'Wishlist'}
          </span>
        </button>

        {/* 4. Cart */}
        <button
          onClick={() => navigateTo('cart')}
          className={`flex flex-col items-center justify-center h-full relative transition-colors focus:outline-none ${
            activeView === 'cart' ? 'text-[#121212]' : 'text-[#777] hover:text-[#222]'
          }`}
        >
          <div className="relative">
            <ShoppingBag
              className={`w-5 h-5 transition-transform ${
                activeView === 'cart' ? 'scale-110 stroke-[2.2]' : 'stroke-[1.7]'
              }`}
            />
            {totalCartCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-[#121212] text-[#F4EBD4] text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center tabular-nums">
                {totalCartCount}
              </span>
            )}
          </div>
          <span
            className={`text-[10px] mt-1 tracking-tight ${
              activeView === 'cart' ? 'font-semibold text-[#121212]' : 'font-medium'
            }`}
          >
            {language === 'ur' ? 'بیگ' : 'Cart'}
          </span>
        </button>
      </div>
    </nav>
  );
};
