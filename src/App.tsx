import React, { useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { DrawerNav } from './components/DrawerNav';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { FilterBottomSheet } from './components/FilterBottomSheet';
import { NotificationToast } from './components/NotificationToast';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Footer } from './components/Footer';
import { AdminLayout } from './components/AdminLayout';
import { AdminLoginModal } from './components/admin/AdminLoginModal';

// Pages
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { CartView } from './pages/CartView';
import { Checkout } from './pages/Checkout';
import { OrderConfirmation } from './pages/OrderConfirmation';
import { OrderTracking } from './pages/OrderTracking';
import { Wishlist } from './pages/Wishlist';
import { Account } from './pages/Account';
import { ShippingInfo } from './pages/ShippingInfo';
import { ReturnPolicy } from './pages/ReturnPolicy';
import { FAQ } from './pages/FAQ';
import { AboutBrand } from './pages/AboutBrand';
import { Contact } from './pages/Contact';

import { HERO_IMAGE } from './data/products';

const MainContent: React.FC = () => {
  const {
    activeView,
    selectedProductSlug,
    latestOrderId,
    trackingOrderId,
    adminUser,
    isAdminLoginModalOpen,
    setIsAdminLoginModalOpen,
    storeConfig,
  } = useStore();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // If in admin view and authenticated, render the Admin Panel directly
  if (activeView === 'admin' && adminUser) {
    return (
      <>
        <AdminLayout />
        <NotificationToast />
      </>
    );
  }

  // SEO JSON-LD schema injection for luxury e-commerce and local presence
  const schemaJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: `${storeConfig.brandName} Fragrances`,
    image: HERO_IMAGE,
    description:
      'Pure artisanal attars, aged Cambodian Oud, velvet white musk, and concentrated perfume oils with Cash on Delivery across Pakistan.',
    telephone: storeConfig.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Karachi',
      addressLocality: 'Karachi',
      addressRegion: 'Sindh',
      postalCode: '75230',
      addressCountry: 'PK',
    },
    currenciesAccepted: storeConfig.currency,
    paymentAccepted: 'Cash on Delivery, Bank Transfer, Raast',
    priceRange: 'PKR 1450 - PKR 25000',
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0E7] text-[#111111] font-sans antialiased">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />

      {/* Admin Authentication Modal */}
      <AdminLoginModal
        isOpen={isAdminLoginModalOpen}
        onClose={() => setIsAdminLoginModalOpen(false)}
      />

      {/* Mobile-first Header */}
      <Header onOpenMenu={() => setIsDrawerOpen(true)} />

      {/* Side Navigation Drawer */}
      <DrawerNav isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />

      {/* Slide-over Cart Drawer */}
      <CartDrawer />

      {/* Quick Search Modal */}
      <SearchModal />

      {/* Filter Bottom Sheet (Mobile First) */}
      <FilterBottomSheet />

      {/* Toast Notifications */}
      <NotificationToast />

      {/* Floating WhatsApp Concierge Button */}
      <WhatsAppButton variant="floating" />

      {/* Dynamic Page Views */}
      <main className="flex-1">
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
      </main>

      {/* Footer */}
      <Footer />

      {/* Fixed Mobile Bottom Navigation */}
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
