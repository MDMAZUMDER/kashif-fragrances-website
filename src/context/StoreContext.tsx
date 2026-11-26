import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
  startTransition,
} from 'react';
import {
  Product,
  ProductVariant,
  CartItem,
  Order,
  Review,
  FilterState,
  ShippingAddress,
  PaymentMethod,
} from '../types';
import {
  PRODUCTS,
  HERO_IMAGE,
  ROYAL_OUD_IMAGE,
  WHITE_MUSK_IMAGE,
  DISCOVERY_SET_IMAGE,
} from '../data/products';
import { STORE_CONFIG, VALID_COUPONS, CouponRule, StoreConfig } from '../data/config';
import { Language, TRANSLATIONS } from '../data/translations';
import { AdminUser } from '../types/admin';
import { getViewPath, parseLocationToRoute } from '../utils/seo';

const LEGACY_ASSET_MAP: Record<string, string> = {
  '/src/assets/images/hero_attar_banner_1790280143856.jpg': HERO_IMAGE,
  '/src/assets/images/product_royal_oud_1790280156360.jpg': ROYAL_OUD_IMAGE,
  '/src/assets/images/product_white_musk_1790280166771.jpg': WHITE_MUSK_IMAGE,
  '/src/assets/images/tester_discovery_set_1790280176761.jpg': DISCOVERY_SET_IMAGE,
};

const normalizeAssetUrl = (url: string): string => LEGACY_ASSET_MAP[url] || url;

const normalizeProductAssets = (p: Product): Product => ({
  ...p,
  image: normalizeAssetUrl(p.image),
  galleryImages: Array.isArray(p.galleryImages)
    ? p.galleryImages.map(normalizeAssetUrl)
    : [normalizeAssetUrl(p.image)],
});

export type ActiveView =
  | 'home'
  | 'shop'
  | 'product-detail'
  | 'cart'
  | 'checkout'
  | 'order-confirmation'
  | 'order-tracking'
  | 'wishlist'
  | 'account'
  | 'shipping'
  | 'returns'
  | 'about'
  | 'faq'
  | 'contact'
  | 'admin';

interface Toast {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'error';
}

interface StoreContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof TRANSLATIONS['en'];
  activeView: ActiveView;
  selectedProductSlug: string | null;
  latestOrderId: string | null;
  trackingOrderId: string | null;
  navigateTo: (view: ActiveView, payload?: { slug?: string; orderId?: string }) => void;
  cart: CartItem[];
  addToCart: (product: Product, variant: ProductVariant, quantity?: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateCartQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  cartSubtotal: number;
  deliveryFee: number;
  cartDiscount: number;
  cartTotal: number;
  appliedCoupon: CouponRule | null;
  applyCouponCode: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  recentlyViewed: Product[];
  addRecentlyViewed: (product: Product) => void;
  orders: Order[];
  createOrder: (data: {
    shippingAddress: ShippingAddress;
    paymentMethod: PaymentMethod;
  }) => Order;
  getOrderById: (orderId: string) => Order | undefined;
  updateOrderStatus: (
    orderId: string,
    status: Order['status'],
    details?: { courierName?: string; trackingNumber?: string; estimatedDelivery?: string }
  ) => void;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isFilterOpen: boolean;
  setIsFilterOpen: (open: boolean) => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  removeToast: (id: string) => void;
  productsList: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  addProductReview: (
    productId: string,
    review: Omit<Review, 'id' | 'date' | 'verifiedPurchase'>
  ) => void;
  deleteProductReview: (productId: string, reviewId: string) => void;
  couponsList: CouponRule[];
  addCoupon: (coupon: CouponRule) => void;
  deleteCoupon: (couponCode: string) => void;
  storeConfig: StoreConfig;
  updateStoreConfig: (newConfig: Partial<StoreConfig>) => void;
  adminUser: AdminUser | null;
  loginAsAdmin: (email: string, pass: string) => boolean;
  logoutAdmin: () => void;
  isAdminLoginModalOpen: boolean;
  setIsAdminLoginModalOpen: (open: boolean) => void;
  activeVariantIndex: number;
  setActiveVariantIndex: (idx: number) => void;
  activeQuantity: number;
  setActiveQuantity: (qty: number) => void;
}

const initialFilters: FilterState = {
  searchQuery: '',
  category: 'All',
  gender: 'All',
  fragranceFamilies: [],
  sizes: [],
  minPrice: 1000,
  maxPrice: 25000,
  rating: 0,
  inStockOnly: false,
  discountOnly: false,
  sortBy: 'featured',
};

const initialSampleOrders: Order[] = [
  {
    orderId: 'PK-KASHIF-8921',
    date: '21 September 2026',
    items: [
      {
        product: PRODUCTS[0],
        selectedVariant: PRODUCTS[0].variants[0],
        quantity: 1,
      },
      {
        product: PRODUCTS[1],
        selectedVariant: PRODUCTS[1].variants[1],
        quantity: 1,
      },
    ],
    shippingAddress: {
      fullName: 'Hamza Tariq',
      mobileNumber: '0302-8491726',
      province: 'Punjab',
      city: 'Lahore',
      area: 'DHA Phase 5',
      completeAddress: 'House 42, Sector C, DHA Phase 5',
      landmark: 'Near Jalal Sons',
    },
    paymentMethod: 'COD',
    subtotal: 5100,
    deliveryFee: 0,
    discount: 510,
    total: 4590,
    couponCode: 'ATTAR10',
    status: 'Shipped',
    courierName: 'CallCourier Logistics',
    trackingNumber: 'CC-928174920',
    estimatedDelivery: 'Tomorrow afternoon',
  },
  {
    orderId: 'PK-KASHIF-8922',
    date: '28 September 2026',
    items: [
      {
        product: PRODUCTS[2],
        selectedVariant: PRODUCTS[2].variants[0],
        quantity: 1,
      },
    ],
    shippingAddress: {
      fullName: 'Ayesha Siddiqui',
      mobileNumber: '0321-4567890',
      province: 'Sindh',
      city: 'Karachi',
      area: 'Clifton Block 4',
      completeAddress: 'Apartment 5B, Marina Heights, Clifton Block 4',
      landmark: 'Near Bilawal House',
    },
    paymentMethod: 'ONLINE_TRANSFER',
    subtotal: 1950,
    deliveryFee: 250,
    discount: 0,
    total: 2200,
    status: 'Confirmed',
    courierName: 'Leopards Courier',
    trackingNumber: 'LEO-74892019',
    estimatedDelivery: '3 to 4 business days',
  },
];

const DEFAULT_ADMIN: AdminUser = {
  id: 'admin-1',
  name: 'Master Perfumer & Director',
  email: 'concierge@kashiffragrances.com',
  role: 'Super Admin',
  avatarInitials: 'KF',
  lastLogin: 'Today, 11:20 AM',
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('kashif_lang') as Language) || 'en';
  });

  const [activeView, setActiveView] = useState<ActiveView>(() => {
    try {
      if (typeof window !== 'undefined') {
        return parseLocationToRoute(window.location.pathname, window.location.search).view;
      }
    } catch {
      // ignore
    }
    return 'home';
  });

  const [selectedProductSlug, setSelectedProductSlug] = useState<string | null>(() => {
    try {
      if (typeof window !== 'undefined') {
        return parseLocationToRoute(window.location.pathname, window.location.search).slug;
      }
    } catch {
      // ignore
    }
    return null;
  });

  const [latestOrderId, setLatestOrderId] = useState<string | null>(null);
  const [trackingOrderId, setTrackingOrderId] = useState<string | null>('PK-KASHIF-8921');

  const [activeVariantIndex, setActiveVariantIndex] = useState<number>(0);
  const [activeQuantity, setActiveQuantity] = useState<number>(1);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isAdminLoginModalOpen, setIsAdminLoginModalOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  // Store Config State
  const [storeConfig, setStoreConfig] = useState<StoreConfig>(() => {
    const saved = localStorage.getItem('kashif_store_config');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as StoreConfig;
        if (parsed.officeAddress === 'Heritage Courtyard, Gulberg III, Lahore, Pakistan') {
          return {
            ...STORE_CONFIG,
            ...parsed,
            officeAddress: STORE_CONFIG.officeAddress,
            cityStudio: STORE_CONFIG.cityStudio,
          };
        }
        return { ...STORE_CONFIG, ...parsed };
      } catch {
        return STORE_CONFIG;
      }
    }
    return STORE_CONFIG;
  });

  // Coupons State
  const [couponsList, setCouponsList] = useState<CouponRule[]>(() => {
    const saved = localStorage.getItem('kashif_coupons');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return VALID_COUPONS;
      }
    }
    return VALID_COUPONS;
  });

  // Products State
  const [productsList, setProductsList] = useState<Product[]>(() => {
    const saved = localStorage.getItem('kashif_products');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Product[];
        return Array.isArray(parsed) ? parsed.map(normalizeProductAssets) : PRODUCTS;
      } catch {
        return PRODUCTS;
      }
    }
    return PRODUCTS;
  });

  // Admin Auth State
  const [adminUser, setAdminUser] = useState<AdminUser | null>(() => {
    const saved = localStorage.getItem('kashif_admin_session');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('kashif_cart');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as CartItem[];
        return Array.isArray(parsed)
          ? parsed.map((item) => ({
              ...item,
              product: normalizeProductAssets(item.product),
            }))
          : [];
      } catch {
        return [];
      }
    }
    return [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('kashif_wishlist');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('kashif_recent');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? Array.from(new Set(parsed)) : [];
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('kashif_orders');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Order[];
        return Array.isArray(parsed)
          ? parsed.map((order) => ({
              ...order,
              items: Array.isArray(order.items)
                ? order.items.map((item) => ({
                    ...item,
                    product: normalizeProductAssets(item.product),
                  }))
                : [],
            }))
          : initialSampleOrders;
      } catch (e) {
        return initialSampleOrders;
      }
    }
    return initialSampleOrders;
  });

  const [appliedCoupon, setAppliedCoupon] = useState<CouponRule | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastTimersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const hasMountedRef = useRef(false);
  const scrollPositionsRef = useRef<Record<string, number>>({});

  useEffect(() => {
    hasMountedRef.current = true;
    return () => {
      Object.values(toastTimersRef.current).forEach((timer) => clearTimeout(timer));
      toastTimersRef.current = {};
    };
  }, []);

  useEffect(() => {
    if (!hasMountedRef.current) return;
    localStorage.setItem('kashif_lang', language);
  }, [language]);

  useEffect(() => {
    if (!hasMountedRef.current) return;
    localStorage.setItem('kashif_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (!hasMountedRef.current) return;
    localStorage.setItem('kashif_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (!hasMountedRef.current) return;
    localStorage.setItem('kashif_recent', JSON.stringify(recentlyViewedIds));
  }, [recentlyViewedIds]);

  useEffect(() => {
    if (!hasMountedRef.current) return;
    localStorage.setItem('kashif_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (!hasMountedRef.current) return;
    localStorage.setItem('kashif_products', JSON.stringify(productsList));
  }, [productsList]);

  useEffect(() => {
    if (!hasMountedRef.current) return;
    localStorage.setItem('kashif_store_config', JSON.stringify(storeConfig));
  }, [storeConfig]);

  useEffect(() => {
    if (!hasMountedRef.current) return;
    localStorage.setItem('kashif_coupons', JSON.stringify(couponsList));
  }, [couponsList]);

  useEffect(() => {
    if (!hasMountedRef.current) return;
    if (adminUser) {
      localStorage.setItem('kashif_admin_session', JSON.stringify(adminUser));
    } else {
      localStorage.removeItem('kashif_admin_session');
    }
  }, [adminUser]);

  // Listen for browser Back/Forward navigation with scroll restoration
  useEffect(() => {
    const handlePopState = () => {
      try {
        const parsed = parseLocationToRoute(window.location.pathname, window.location.search);
        const targetKey = window.location.pathname + window.location.search;
        startTransition(() => {
          if (parsed.slug) {
            setSelectedProductSlug(parsed.slug);
          }
          setActiveView(parsed.view);
          setIsCartDrawerOpen(false);
          setIsSearchOpen(false);
          setIsFilterOpen(false);
        });
        const savedScroll = scrollPositionsRef.current[targetKey];
        requestAnimationFrame(() => {
          window.scrollTo({
            top: typeof savedScroll === 'number' ? savedScroll : 0,
            behavior: 'auto',
          });
        });
      } catch {
        // ignore
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = useCallback(
    (view: ActiveView, payload?: { slug?: string; orderId?: string }) => {
      if (view === 'admin') {
        if (!adminUser) {
          setIsAdminLoginModalOpen(true);
          return;
        }
        try {
          const currentKey = window.location.pathname + window.location.search;
          scrollPositionsRef.current[currentKey] = window.scrollY;
          if (window.location.pathname !== '/admin') {
            window.history.pushState({}, '', '/admin');
          }
        } catch {
          // ignore
        }
        startTransition(() => {
          setActiveView('admin');
        });
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const nextSlug = payload?.slug ?? (view === 'product-detail' ? selectedProductSlug : null);

      try {
        const currentKey = window.location.pathname + window.location.search;
        scrollPositionsRef.current[currentKey] = window.scrollY;
        const targetPath = getViewPath(view, nextSlug);
        if (window.location.pathname !== targetPath) {
          window.history.pushState({}, '', targetPath);
        }
      } catch {
        // ignore
      }

      startTransition(() => {
        if (payload?.slug) {
          setSelectedProductSlug(payload.slug);
        }
        if (payload?.orderId) {
          setTrackingOrderId(payload.orderId);
          if (view === 'order-confirmation') {
            setLatestOrderId(payload.orderId);
          }
        }
        setActiveView(view);
        setIsCartDrawerOpen(false);
        setIsSearchOpen(false);
        setIsFilterOpen(false);
      });
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [adminUser, selectedProductSlug]
  );

  const removeToast = useCallback((id: string) => {
    if (toastTimersRef.current[id]) {
      clearTimeout(toastTimersRef.current[id]);
      delete toastTimersRef.current[id];
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: 'success' | 'info' | 'error' = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
      setToasts((prev) => {
        if (prev.length >= 2) {
          const evicted = prev.slice(0, prev.length - 1);
          evicted.forEach((old) => {
            if (toastTimersRef.current[old.id]) {
              clearTimeout(toastTimersRef.current[old.id]);
              delete toastTimersRef.current[old.id];
            }
          });
        }
        return [...prev.slice(-1), { id, message, type }];
      });
      toastTimersRef.current[id] = setTimeout(() => {
        removeToast(id);
      }, 1500);
    },
    [removeToast]
  );

  const addToCart = useCallback(
    (product: Product, variant: ProductVariant, quantity: number = 1) => {
      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.product.id === product.id && item.selectedVariant.size === variant.size
        );

        if (existingIndex > -1) {
          const next = [...prev];
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: next[existingIndex].quantity + quantity,
          };
          return next;
        }

        return [...prev, { product, selectedVariant: variant, quantity }];
      });

      showToast(
        language === 'ur'
          ? `${product.nameUrdu} (${variant.size}) کارٹ میں شامل کر دیا گیا`
          : `Added ${product.name} (${variant.size}) to your bag`
      );
    },
    [language, showToast]
  );

  const removeFromCart = useCallback(
    (productId: string, size: string) => {
      setCart((prev) =>
        prev.filter(
          (item) => !(item.product.id === productId && item.selectedVariant.size === size)
        )
      );
      showToast(language === 'ur' ? 'کارٹ سے ہٹا دیا گیا' : 'Item removed from bag', 'info');
    },
    [language, showToast]
  );

  const updateCartQuantity = useCallback(
    (productId: string, size: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(productId, size);
        return;
      }

      setCart((prev) =>
        prev.map((item) => {
          if (item.product.id === productId && item.selectedVariant.size === size) {
            return { ...item, quantity };
          }
          return item;
        })
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedCoupon(null);
  }, []);

  const cartSubtotal = useMemo(
    () =>
      cart.reduce(
        (total, item) => total + item.selectedVariant.price * item.quantity,
        0
      ),
    [cart]
  );

  const deliveryFee = useMemo(
    () =>
      cartSubtotal >= storeConfig.freeShippingThreshold || cartSubtotal === 0
        ? 0
        : storeConfig.standardShippingFee,
    [cartSubtotal, storeConfig.freeShippingThreshold, storeConfig.standardShippingFee]
  );

  const cartDiscount = useMemo(() => {
    if (!appliedCoupon || cartSubtotal < appliedCoupon.minOrderValue) return 0;
    if (appliedCoupon.discountType === 'percentage') {
      return Math.round((cartSubtotal * appliedCoupon.discountValue) / 100);
    }
    return appliedCoupon.discountValue;
  }, [appliedCoupon, cartSubtotal]);

  const cartTotal = useMemo(
    () => Math.max(0, cartSubtotal + deliveryFee - cartDiscount),
    [cartSubtotal, deliveryFee, cartDiscount]
  );

  const applyCouponCode = useCallback(
    (code: string) => {
      const clean = code.trim().toUpperCase();
      const found = couponsList.find((c) => c.code === clean);

      if (!found) {
        return { success: false, message: 'Invalid promo code. Please check spelling.' };
      }
      if (cartSubtotal < found.minOrderValue) {
        return {
          success: false,
          message: `This coupon requires a minimum subtotal of ${storeConfig.currencySymbol} ${found.minOrderValue.toLocaleString()}.`,
        };
      }
      setAppliedCoupon(found);
      return { success: true, message: `Coupon ${found.code} applied successfully!` };
    },
    [couponsList, cartSubtotal, storeConfig.currencySymbol]
  );

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        showToast(
          exists
            ? language === 'ur'
              ? 'وش لسٹ سے ہٹا دیا گیا'
              : 'Removed from wishlist'
            : language === 'ur'
            ? 'وش لسٹ میں شامل کر دیا گیا'
            : 'Saved to your wishlist'
        );
        return next;
      });
    },
    [language, showToast]
  );

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const addRecentlyViewed = useCallback((product: Product) => {
    setRecentlyViewedIds((prev) => {
      if (prev[0] === product.id) return prev;
      const filtered = prev.filter((id) => id !== product.id);
      return [product.id, ...filtered].slice(0, 6);
    });
  }, []);

  const recentlyViewed = useMemo(
    () =>
      Array.from(new Set(recentlyViewedIds))
        .map((id) => productsList.find((p) => p.id === id))
        .filter(Boolean) as Product[],
    [recentlyViewedIds, productsList]
  );

  const resetFilters = useCallback(() => {
    setFilters(initialFilters);
  }, []);

  const createOrder = (data: {
    shippingAddress: ShippingAddress;
    paymentMethod: PaymentMethod;
  }): Order => {
    const randomSuffix = `${Date.now().toString().slice(-4)}${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrderId = `PK-KASHIF-${randomSuffix}`;
    const newOrder: Order = {
      orderId: newOrderId,
      date: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      items: [...cart],
      shippingAddress: data.shippingAddress,
      paymentMethod: data.paymentMethod,
      subtotal: cartSubtotal,
      deliveryFee,
      discount: cartDiscount,
      total: cartTotal,
      couponCode: appliedCoupon?.code,
      status: 'Confirmed',
      courierName: 'CallCourier Logistics',
      trackingNumber: `PKC-${Math.floor(10000000 + Math.random() * 90000000)}`,
      estimatedDelivery: '2 to 4 business days',
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    setLatestOrderId(newOrderId);
    setTrackingOrderId(newOrderId);
    return newOrder;
  };

  const getOrderById = (orderId: string) => {
    return orders.find(
      (o) => o.orderId.trim().toUpperCase() === orderId.trim().toUpperCase()
    );
  };

  const updateOrderStatus = (
    orderId: string,
    status: Order['status'],
    details?: { courierName?: string; trackingNumber?: string; estimatedDelivery?: string }
  ) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.orderId.trim().toUpperCase() === orderId.trim().toUpperCase()) {
          return {
            ...o,
            status,
            courierName: details?.courierName ?? o.courierName,
            trackingNumber: details?.trackingNumber ?? o.trackingNumber,
            estimatedDelivery: details?.estimatedDelivery ?? o.estimatedDelivery,
          };
        }
        return o;
      })
    );
  };

  // Product Catalog CRUD
  const addProduct = (product: Product) => {
    setProductsList((prev) => [product, ...prev]);
  };

  const updateProduct = (product: Product) => {
    setProductsList((prev) => prev.map((p) => (p.id === product.id ? product : p)));
  };

  const deleteProduct = (productId: string) => {
    setProductsList((prev) => prev.filter((p) => p.id !== productId));
  };

  const addProductReview = (
    productId: string,
    review: Omit<Review, 'id' | 'date' | 'verifiedPurchase'>
  ) => {
    const newReview: Review = {
      ...review,
      id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      date: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      verifiedPurchase: true,
    };

    setProductsList((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const updatedReviews = [newReview, ...(p.reviews || [])];
          const newRating = Number(
            (
              updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length
            ).toFixed(1)
          );
          return {
            ...p,
            reviews: updatedReviews,
            reviewCount: updatedReviews.length,
            rating: newRating,
          };
        }
        return p;
      })
    );
    showToast(
      language === 'ur'
        ? 'آپ کی رائے کامیابی کے ساتھ شائع ہو گئی'
        : 'Thank you! Your verified review has been published.'
    );
  };

  const deleteProductReview = (productId: string, reviewId: string) => {
    setProductsList((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const updatedReviews = (p.reviews || []).filter((r) => r.id !== reviewId);
          const newRating =
            updatedReviews.length > 0
              ? Number(
                  (
                    updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length
                  ).toFixed(1)
                )
              : 5.0;
          return {
            ...p,
            reviews: updatedReviews,
            reviewCount: updatedReviews.length,
            rating: newRating,
          };
        }
        return p;
      })
    );
  };

  // Coupons CRUD
  const addCoupon = (coupon: CouponRule) => {
    setCouponsList((prev) => [coupon, ...prev]);
  };

  const deleteCoupon = (couponCode: string) => {
    setCouponsList((prev) => prev.filter((c) => c.code !== couponCode));
  };

  // Store Configuration Update
  const updateStoreConfig = (newConfig: Partial<StoreConfig>) => {
    setStoreConfig((prev) => ({ ...prev, ...newConfig }));
  };

  // Admin Authentication
  const loginAsAdmin = (email: string, pass: string): boolean => {
    // Sane credentials check for admin session
    if (
      (email.trim().toLowerCase() === 'concierge@kashiffragrances.com' ||
        email.trim().toLowerCase() === 'admin@kashiffragrances.com' ||
        email.trim().toLowerCase().includes('admin')) &&
      pass.trim().length >= 4
    ) {
      setAdminUser({
        ...DEFAULT_ADMIN,
        email: email.trim(),
      });
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setAdminUser(null);
    setActiveView('home');
    showToast('Signed out of Administrator session.', 'info');
  };

  const t = TRANSLATIONS[language];

  const contextValue = useMemo<StoreContextType>(
    () => ({
      language,
      setLanguage,
      t,
      activeView,
      selectedProductSlug,
      latestOrderId,
      trackingOrderId,
      navigateTo,
      cart,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      cartSubtotal,
      deliveryFee,
      cartDiscount,
      cartTotal,
      appliedCoupon,
      applyCouponCode,
      removeCoupon,
      wishlist,
      toggleWishlist,
      isInWishlist,
      recentlyViewed,
      addRecentlyViewed,
      orders,
      createOrder,
      getOrderById,
      updateOrderStatus,
      isCartDrawerOpen,
      setIsCartDrawerOpen,
      isSearchOpen,
      setIsSearchOpen,
      isFilterOpen,
      setIsFilterOpen,
      filters,
      setFilters,
      resetFilters,
      toasts,
      showToast,
      removeToast,
      productsList,
      addProduct,
      updateProduct,
      deleteProduct,
      addProductReview,
      deleteProductReview,
      couponsList,
      addCoupon,
      deleteCoupon,
      storeConfig,
      updateStoreConfig,
      adminUser,
      loginAsAdmin,
      logoutAdmin,
      isAdminLoginModalOpen,
      setIsAdminLoginModalOpen,
      activeVariantIndex,
      setActiveVariantIndex,
      activeQuantity,
      setActiveQuantity,
    }),
    [
      language,
      t,
      activeView,
      selectedProductSlug,
      latestOrderId,
      trackingOrderId,
      navigateTo,
      cart,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      cartSubtotal,
      deliveryFee,
      cartDiscount,
      cartTotal,
      appliedCoupon,
      applyCouponCode,
      removeCoupon,
      wishlist,
      toggleWishlist,
      isInWishlist,
      recentlyViewed,
      addRecentlyViewed,
      orders,
      isCartDrawerOpen,
      isSearchOpen,
      isFilterOpen,
      filters,
      resetFilters,
      toasts,
      showToast,
      removeToast,
      productsList,
      couponsList,
      storeConfig,
      adminUser,
      isAdminLoginModalOpen,
      activeVariantIndex,
      activeQuantity,
    ]
  );

  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
