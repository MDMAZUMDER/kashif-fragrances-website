import React, { useEffect } from 'react';
import {
  X,
  ShoppingBag,
  Heart,
  UserRound,
  PackageSearch,
  Truck,
  RefreshCcw,
  CircleHelp,
  ChevronRight,
  Droplet,
} from 'lucide-react';
import { useStore, ActiveView } from '../context/StoreContext';

interface DrawerNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DrawerNav: React.FC<DrawerNavProps> = ({ isOpen, onClose }) => {
  const { activeView, navigateTo, cart, wishlist } = useStore();

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  // Close on Escape key & lock background scroll while open
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleNavigate = (view: ActiveView) => {
    navigateTo(view);
    onClose();
  };

  const shoppingItems: {
    view: ActiveView;
    label: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
    count?: number;
    highlightBadge?: boolean;
  }[] = [
    {
      view: 'cart',
      label: 'Shopping Bag',
      icon: ShoppingBag,
      count: cartItemCount,
      highlightBadge: true,
    },
    {
      view: 'wishlist',
      label: 'Wishlist',
      icon: Heart,
      count: wishlistCount,
    },
    {
      view: 'account',
      label: 'My Account & Orders',
      icon: UserRound,
    },
  ];

  const serviceItems: {
    view: ActiveView;
    label: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  }[] = [
    {
      view: 'order-tracking',
      label: 'Track Your Order',
      icon: PackageSearch,
    },
    {
      view: 'shipping',
      label: 'Shipping & Delivery',
      icon: Truck,
    },
    {
      view: 'returns',
      label: 'Returns & Refunds',
      icon: RefreshCcw,
    },
    {
      view: 'faq',
      label: 'Help & FAQ',
      icon: CircleHelp,
    },
  ];

  return (
    <div
      className={`fixed inset-0 z-50 flex ${
        isOpen ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Subtle Dark Transparent Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-[#141210]/45 backdrop-blur-[2px] transition-opacity duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Left Sidebar Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="KASHIF FRAGRANCE Navigation Menu"
        className={`relative z-10 w-[88vw] max-w-[420px] sm:w-[400px] h-full bg-[#FAF8F3] text-[#1E1C1A] border-r border-[#E8E3D9] shadow-[8px_0_32px_rgba(20,18,16,0.12)] flex flex-col overflow-x-hidden overflow-y-auto overscroll-contain transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="px-5 pt-7 pb-6 sm:px-7 sm:pt-8 sm:pb-7 border-b border-[#E8E3D9] flex items-start justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-3.5 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59449] rounded-md cursor-pointer min-w-0"
          >
            <span
              aria-hidden="true"
              className="w-10 h-10 shrink-0 rounded-xl bg-[#F3EDE0] border border-[#E2D6B8] flex items-center justify-center text-[#9A7B38] group-hover:bg-[#ECE3CF] group-hover:text-[#836528] transition-colors"
            >
              <Droplet className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </span>
            <span className="min-w-0">
              <span className="block font-serif text-[19px] sm:text-[22px] font-semibold tracking-[0.07em] text-[#1E1C1A] leading-tight group-hover:text-[#8E6F30] transition-colors truncate">
                KASHIF FRAGRANCE
              </span>
              <span className="block mt-1 font-sans text-[11.5px] sm:text-xs tracking-[0.02em] text-[#756E63] font-normal truncate">
                Discover Your Signature Scent
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="w-10 h-10 -mr-2 -mt-1 shrink-0 flex items-center justify-center rounded-full text-[#544F47] hover:text-[#1E1C1A] hover:bg-[#EFECE3] active:bg-[#E5E0D3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59449]"
          >
            <X className="w-[18px] h-[18px]" strokeWidth={1.5} />
          </button>
        </div>

        {/* Navigation Sections */}
        <nav className="flex-1 px-4 sm:px-6 py-7 space-y-7">
          {/* Section 1: YOUR SHOPPING */}
          <section aria-labelledby="sidebar-shopping-heading">
            <h2
              id="sidebar-shopping-heading"
              className="px-3.5 mb-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8E7B56]"
            >
              YOUR SHOPPING
            </h2>
            <ul className="space-y-1">
              {shoppingItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.view;
                return (
                  <li key={item.view}>
                    <button
                      type="button"
                      onClick={() => handleNavigate(item.view)}
                      className={`w-full min-h-[48px] px-3.5 py-3 rounded-lg flex items-center justify-between gap-3 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59449] ${
                        isActive
                          ? 'bg-[#F1ECE0] text-[#1E1C1A] font-semibold'
                          : 'text-[#24211E] font-medium hover:bg-[#F3EFE6] active:bg-[#EAE4D6]'
                      }`}
                    >
                      <span className="flex items-center gap-3.5 min-w-0">
                        <Icon
                          className={`w-[18px] h-[18px] shrink-0 transition-colors ${
                            isActive ? 'text-[#8F6F2E]' : 'text-[#A6894B]'
                          }`}
                          strokeWidth={1.5}
                        />
                        <span className="font-sans text-[14px] leading-snug truncate">
                          {item.label}
                        </span>
                      </span>

                      <span className="flex items-center gap-2 shrink-0">
                        {typeof item.count === 'number' && (
                          <span
                            aria-label={`${item.count} items`}
                            className={`inline-flex items-center justify-center min-w-[24px] h-6 px-2 rounded-full text-[11px] font-semibold tabular-nums transition-colors ${
                              item.highlightBadge && item.count > 0
                                ? 'bg-[#EFE5CE] text-[#7B5D22] border border-[#DCCAA0]'
                                : item.count > 0
                                ? 'bg-[#EFECE4] text-[#4D4840] border border-[#E2DDD1]'
                                : 'bg-[#F3F0E9] text-[#857F75]'
                            }`}
                          >
                            {item.count}
                          </span>
                        )}
                        <ChevronRight
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? 'text-[#8F6F2E]' : 'text-[#BDB6A8]'
                          }`}
                          strokeWidth={1.5}
                        />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Subtle Warm Grey Divider */}
          <div className="mx-3.5 border-t border-[#E8E3D9]" role="separator" />

          {/* Section 2: CUSTOMER SERVICES */}
          <section aria-labelledby="sidebar-services-heading">
            <h2
              id="sidebar-services-heading"
              className="px-3.5 mb-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8E7B56]"
            >
              CUSTOMER SERVICES
            </h2>
            <ul className="space-y-1">
              {serviceItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.view;
                return (
                  <li key={item.view}>
                    <button
                      type="button"
                      onClick={() => handleNavigate(item.view)}
                      className={`w-full min-h-[48px] px-3.5 py-3 rounded-lg flex items-center justify-between gap-3 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59449] ${
                        isActive
                          ? 'bg-[#F1ECE0] text-[#1E1C1A] font-semibold'
                          : 'text-[#24211E] font-medium hover:bg-[#F3EFE6] active:bg-[#EAE4D6]'
                      }`}
                    >
                      <span className="flex items-center gap-3.5 min-w-0">
                        <Icon
                          className={`w-[18px] h-[18px] shrink-0 transition-colors ${
                            isActive ? 'text-[#8F6F2E]' : 'text-[#A6894B]'
                          }`}
                          strokeWidth={1.5}
                        />
                        <span className="font-sans text-[14px] leading-snug truncate">
                          {item.label}
                        </span>
                      </span>

                      <ChevronRight
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-[#8F6F2E]' : 'text-[#BDB6A8]'
                        }`}
                        strokeWidth={1.5}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        </nav>
      </aside>
    </div>
  );
};
