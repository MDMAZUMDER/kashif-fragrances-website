import type { SeoActiveView } from './seo';

export const loadShopPage = () =>
  import('../pages/Shop').then((m) => ({ default: m.Shop }));

export const loadProductDetailPage = () =>
  import('../pages/ProductDetail').then((m) => ({ default: m.ProductDetail }));

export const loadCartViewPage = () =>
  import('../pages/CartView').then((m) => ({ default: m.CartView }));

export const loadCheckoutPage = () =>
  import('../pages/Checkout').then((m) => ({ default: m.Checkout }));

export const loadOrderConfirmationPage = () =>
  import('../pages/OrderConfirmation').then((m) => ({
    default: m.OrderConfirmation,
  }));

export const loadOrderTrackingPage = () =>
  import('../pages/OrderTracking').then((m) => ({ default: m.OrderTracking }));

export const loadWishlistPage = () =>
  import('../pages/Wishlist').then((m) => ({ default: m.Wishlist }));

export const loadAccountPage = () =>
  import('../pages/Account').then((m) => ({ default: m.Account }));

export const loadShippingInfoPage = () =>
  import('../pages/ShippingInfo').then((m) => ({ default: m.ShippingInfo }));

export const loadReturnPolicyPage = () =>
  import('../pages/ReturnPolicy').then((m) => ({ default: m.ReturnPolicy }));

export const loadFAQPage = () =>
  import('../pages/FAQ').then((m) => ({ default: m.FAQ }));

export const loadAboutBrandPage = () =>
  import('../pages/AboutBrand').then((m) => ({ default: m.AboutBrand }));

export const loadContactPage = () =>
  import('../pages/Contact').then((m) => ({ default: m.Contact }));

export const loadAdminLayout = () =>
  import('../components/AdminLayout').then((m) => ({ default: m.AdminLayout }));

export const loadAdminLoginModal = () =>
  import('../components/admin/AdminLoginModal').then((m) => ({
    default: m.AdminLoginModal,
  }));

export const loadCartDrawer = () =>
  import('../components/CartDrawer').then((m) => ({ default: m.CartDrawer }));

export const loadFilterBottomSheet = () =>
  import('../components/FilterBottomSheet').then((m) => ({
    default: m.FilterBottomSheet,
  }));

const VIEW_LOADER_MAP: Partial<Record<SeoActiveView, () => Promise<unknown>>> = {
  shop: loadShopPage,
  'product-detail': loadProductDetailPage,
  cart: loadCartViewPage,
  checkout: loadCheckoutPage,
  'order-confirmation': loadOrderConfirmationPage,
  'order-tracking': loadOrderTrackingPage,
  wishlist: loadWishlistPage,
  account: loadAccountPage,
  shipping: loadShippingInfoPage,
  returns: loadReturnPolicyPage,
  faq: loadFAQPage,
  about: loadAboutBrandPage,
  contact: loadContactPage,
  admin: loadAdminLayout,
};

const prefetchedSet = new Set<string>();

export function prefetchView(view: SeoActiveView): void {
  if (typeof window === 'undefined' || prefetchedSet.has(view)) return;
  const loader = VIEW_LOADER_MAP[view];
  if (!loader) return;
  prefetchedSet.add(view);
  loader().catch(() => {
    prefetchedSet.delete(view);
  });
}

export function prefetchOverlay(key: 'cart-drawer' | 'filter-sheet'): void {
  if (typeof window === 'undefined' || prefetchedSet.has(key)) return;
  prefetchedSet.add(key);
  const loader = key === 'cart-drawer' ? loadCartDrawer : loadFilterBottomSheet;
  loader().catch(() => {
    prefetchedSet.delete(key);
  });
}

export function scheduleIdlePrefetch(views: SeoActiveView[]): () => void {
  if (typeof window === 'undefined') return () => {};

  const run = () => {
    views.forEach((v) => prefetchView(v));
  };

  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(run, { timeout: 2000 });
    return () => window.cancelIdleCallback(id);
  }

  const timer = setTimeout(run, 1200);
  return () => clearTimeout(timer);
}
