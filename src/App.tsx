import React, { useState, useEffect, lazy, Suspense } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { DrawerNav } from './components/DrawerNav';
import { NotificationToast } from './components/NotificationToast';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import {
  buildStructuredDataGraph,
  getSeoMetadata,
} from './utils/seo';
import {
  loadAboutBrandPage,
  loadAccountPage,
  loadAdminLayout,
  loadAdminLoginModal,
  loadCartDrawer,
  loadCartViewPage,
  loadCheckoutPage,
  loadContactPage,
  loadFAQPage,
  loadFilterBottomSheet,
  loadOrderConfirmationPage,
  loadOrderTrackingPage,
  loadProductDetailPage,
  loadReturnPolicyPage,
  loadShippingInfoPage,
  loadShopPage,
  loadWishlistPage,
  scheduleIdlePrefetch,
} from './utils/routeLoaders';

// Code-split secondary pages & heavy modals (loaded on demand / prefetched)
const Shop = lazy(loadShopPage);
const ProductDetail = lazy(loadProductDetailPage);
const CartView = lazy(loadCartViewPage);
const Checkout = lazy(loadCheckoutPage);
const OrderConfirmation = lazy(loadOrderConfirmationPage);
const OrderTracking = lazy(loadOrderTrackingPage);
const Wishlist = lazy(loadWishlistPage);
const Account = lazy(loadAccountPage);
const ShippingInfo = lazy(loadShippingInfoPage);
const ReturnPolicy = lazy(loadReturnPolicyPage);
const FAQ = lazy(loadFAQPage);
const AboutBrand = lazy(loadAboutBrandPage);
const Contact = lazy(loadContactPage);

const AdminLayout = lazy(loadAdminLayout);
const AdminLoginModal = lazy(loadAdminLoginModal);
const CartDrawer = lazy(loadCartDrawer);
const FilterBottomSheet = lazy(loadFilterBottomSheet);

const upsertMetaTag = (
  attr: 'name' | 'property',
  key: string,
  content: string
) => {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const upsertCanonicalLink = (href: string) => {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

const upsertJsonLdScript = (data: Record<string, unknown> | null) => {
  if (typeof document === 'undefined') return;
  let el = document.getElementById('kashif-structured-data') as HTMLScriptElement | null;
  if (!data) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('script');
    el.id = 'kashif-structured-data';
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
};

const RouteTransitionSurface: React.FC = () => (
  <div className="min-h-[60vh] bg-[#F5F0E7]" aria-busy="true" />
);

const MainContent: React.FC = () => {
  const {
    activeView,
    selectedProductSlug,
    latestOrderId,
    trackingOrderId,
    adminUser,
    isAdminLoginModalOpen,
    setIsAdminLoginModalOpen,
    isCartDrawerOpen,
    isFilterOpen,
    storeConfig,
    productsList,
    language,
  } = useStore();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const activeProduct =
    activeView === 'product-detail'
      ? productsList.find((p) => p.slug === selectedProductSlug) || productsList[0]
      : undefined;

  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://kashiffragrances.com';

  // Idle prefetch top customer journeys after initial paint
  useEffect(() => {
    return scheduleIdlePrefetch(['shop', 'product-detail', 'cart']);
  }, []);

  useEffect(() => {
    const seo = getSeoMetadata(activeView, activeProduct, storeConfig);
    const canonicalUrl = `${origin}${seo.canonicalPath}`;
    const absoluteImage = seo.image.startsWith('http')
      ? seo.image
      : seo.image.startsWith('data:')
      ? `${origin}/`
      : `${origin}${seo.image.startsWith('/') ? '' : '/'}${seo.image}`;

    document.documentElement.lang = language === 'ur' ? 'ur' : 'en';
    document.title = seo.title;

    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('name', 'robots', seo.robots);
    upsertCanonicalLink(canonicalUrl);

    upsertMetaTag('property', 'og:site_name', 'KASHIF Fragrances');
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('property', 'og:type', seo.ogType);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    if (!seo.image.startsWith('data:')) {
      upsertMetaTag('property', 'og:image', absoluteImage);
      upsertMetaTag('name', 'twitter:image', absoluteImage);
    }

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', seo.title);
    upsertMetaTag('name', 'twitter:description', seo.description);

    if (activeView === 'admin' && adminUser) {
      upsertJsonLdScript(null);
    } else {
      upsertJsonLdScript(
        buildStructuredDataGraph(activeView, activeProduct, storeConfig, origin)
      );
    }
  }, [activeView, activeProduct, storeConfig, language, origin, adminUser]);

  // If in admin view and authenticated, render the lazy-loaded Admin Panel directly
  if (activeView === 'admin' && adminUser) {
    return (
      <>
        <Suspense fallback={<div className="min-h-screen bg-[#F6F5F0]" aria-busy="true" />}>
          <AdminLayout />
        </Suspense>
        <NotificationToast />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0E7] text-[#111111] font-sans antialiased">
      {/* Admin Authentication Modal (loaded only when opened) */}
      {isAdminLoginModalOpen && (
        <Suspense fallback={null}>
          <AdminLoginModal
            isOpen={isAdminLoginModalOpen}
            onClose={() => setIsAdminLoginModalOpen(false)}
          />
        </Suspense>
      )}

      {/* Persistent Header */}
      <Header onOpenMenu={() => setIsDrawerOpen(true)} />

      {/* Persistent Side Navigation Drawer */}
      <DrawerNav isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />

      {/* On-demand Slide-over Cart Drawer */}
      {isCartDrawerOpen && (
        <Suspense fallback={null}>
          <CartDrawer />
        </Suspense>
      )}

      {/* On-demand Filter Bottom Sheet */}
      {isFilterOpen && (
        <Suspense fallback={null}>
          <FilterBottomSheet />
        </Suspense>
      )}

      {/* Toast Notifications */}
      <NotificationToast />

      {/* Floating WhatsApp Concierge Button */}
      <WhatsAppButton variant="floating" />

      {/* Dynamic Page Views */}
      <main className="flex-1">
        <Suspense fallback={<RouteTransitionSurface />}>
          {activeView === 'home' && <Home />}
          {activeView === 'shop' && <Shop />}
          {activeView === 'product-detail' && (
            <ProductDetail slug={selectedProductSlug || 'royal-oud-cambodi'} />
          )}
          {activeView === 'cart' && <CartView />}
          {activeView === 'checkout' && <Checkout />}
          {activeView === 'order-confirmation' && (
            <OrderConfirmation orderId={latestOrderId} />
          )}
          {activeView === 'order-tracking' && (
            <OrderTracking initialOrderId={trackingOrderId} />
          )}
          {activeView === 'wishlist' && <Wishlist />}
          {activeView === 'account' && <Account />}
          {activeView === 'shipping' && <ShippingInfo />}
          {activeView === 'returns' && <ReturnPolicy />}
          {activeView === 'faq' && <FAQ />}
          {activeView === 'about' && <AboutBrand />}
          {activeView === 'contact' && <Contact />}
        </Suspense>
      </main>

      {/* Persistent Footer */}
      <div className="section-defer-footer">
        <Footer />
      </div>

      {/* Persistent Mobile Bottom Navigation */}
      <BottomNav />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainContent />
    </StoreProvider>
  );
}
