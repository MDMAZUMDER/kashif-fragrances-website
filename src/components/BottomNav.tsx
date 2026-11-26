import React from 'react';
import { Home, LayoutGrid, Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { prefetchView } from '../utils/routeLoaders';

export const BottomNav: React.FC = React.memo(() => {
  const {
    activeView,
    navigateTo,
    wishlist,
    cart,
    language,
  } = useStore();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const isHome = activeView === 'home';
  const isShop = activeView === 'shop';
  const isWishlist = activeView === 'wishlist';
  const isCart = activeView === 'cart';

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#F5F0E7]/98 border-t border-[#DDD4C2] lg:hidden safe-area-pb"
    >
      <div className="grid grid-cols-4 h-15 max-w-md mx-auto items-center px-2">
        {/* 1. Home */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('home');
          }}
          aria-current={isHome ? 'page' : undefined}
          className={`relative flex flex-col items-center justify-center h-full transition-colors cursor-pointer ${
            isHome ? 'text-[#111111]' : 'text-[#5C5447] hover:text-[#111111]'
          }`}
        >
          {isHome && <span aria-hidden="true" className="absolute top-0 left-4 right-4 h-0.5 bg-[#C5A15B]" />}
          <Home aria-hidden="true" className={`w-5 h-5 ${isHome ? 'stroke-[2.1]' : 'stroke-[1.6]'}`} />
          <span className={`text-[10px] mt-1 tracking-wide ${isHome ? 'font-semibold' : 'font-medium'}`}>
            {language === 'ur' ? 'ہوم' : 'Home'}
          </span>
        </a>

        {/* 2. Shop */}
        <a
          href="/shop"
          onMouseEnter={() => prefetchView('shop')}
          onTouchStart={() => prefetchView('shop')}
          onClick={(e) => {
            e.preventDefault();
            navigateTo('shop');
          }}
          aria-current={isShop ? 'page' : undefined}
          className={`relative flex flex-col items-center justify-center h-full transition-colors cursor-pointer ${
            isShop ? 'text-[#111111]' : 'text-[#5C5447] hover:text-[#111111]'
          }`}
        >
          {isShop && <span aria-hidden="true" className="absolute top-0 left-4 right-4 h-0.5 bg-[#C5A15B]" />}
          <LayoutGrid aria-hidden="true" className={`w-5 h-5 ${isShop ? 'stroke-[2.1] text-[#8F6D2C]' : 'stroke-[1.6]'}`} />
          <span className={`text-[10px] mt-1 tracking-wide ${isShop ? 'font-semibold' : 'font-medium'}`}>
            {language === 'ur' ? 'شاپ' : 'Shop'}
          </span>
        </a>

        {/* 3. Wishlist */}
        <a
          href="/wishlist"
          onMouseEnter={() => prefetchView('wishlist')}
          onTouchStart={() => prefetchView('wishlist')}
          onClick={(e) => {
            e.preventDefault();
            navigateTo('wishlist');
          }}
          aria-current={isWishlist ? 'page' : undefined}
          className={`relative flex flex-col items-center justify-center h-full transition-colors cursor-pointer ${
            isWishlist ? 'text-[#111111]' : 'text-[#5C5447] hover:text-[#111111]'
          }`}
        >
          {isWishlist && <span aria-hidden="true" className="absolute top-0 left-4 right-4 h-0.5 bg-[#C5A15B]" />}
          <div className="relative">
            <Heart
              aria-hidden="true"
              className={`w-5 h-5 ${
                isWishlist ? 'fill-[#111111] text-[#111111]' : 'stroke-[1.6]'
              }`}
            />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-[#C5A15B] text-[#111111] text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </div>
          <span className={`text-[10px] mt-1 tracking-wide ${isWishlist ? 'font-semibold' : 'font-medium'}`}>
            {language === 'ur' ? 'وش لسٹ' : 'Wishlist'}
          </span>
        </a>

        {/* 4. Cart */}
        <a
          href="/cart"
          onMouseEnter={() => prefetchView('cart')}
          onTouchStart={() => prefetchView('cart')}
          onClick={(e) => {
            e.preventDefault();
            navigateTo('cart');
          }}
          aria-current={isCart ? 'page' : undefined}
          className={`relative flex flex-col items-center justify-center h-full transition-colors cursor-pointer ${
            isCart ? 'text-[#111111]' : 'text-[#5C5447] hover:text-[#111111]'
          }`}
        >
          {isCart && <span aria-hidden="true" className="absolute top-0 left-4 right-4 h-0.5 bg-[#C5A15B]" />}
          <div className="relative">
            <ShoppingBag aria-hidden="true" className={`w-5 h-5 ${isCart ? 'stroke-[2.1]' : 'stroke-[1.6]'}`} />
            {totalCartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-[#111111] text-[#F5F0E7] text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center tabular-nums">
                {totalCartCount}
              </span>
            )}
          </div>
          <span className={`text-[10px] mt-1 tracking-wide ${isCart ? 'font-semibold' : 'font-medium'}`}>
            {language === 'ur' ? 'بیگ' : 'Cart'}
          </span>
        </a>
      </div>
    </nav>
  );
});
