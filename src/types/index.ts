export type FragranceFamily =
  | 'Oud'
  | 'Musk'
  | 'Amber'
  | 'Floral'
  | 'Woody'
  | 'Fresh'
  | 'Oriental'
  | 'Spicy';

export type Gender = 'Men' | 'Women' | 'Unisex';

export interface ProductVariant {
  size: '3ml' | '6ml' | '12ml' | '30ml' | 'Discovery Set';
  price: number; // in PKR
  originalPrice?: number; // for discount calculation
  inStock: boolean;
}

export interface Review {
  id: string;
  customerName: string;
  city: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  nameUrdu: string;
  subtitle: string;
  fragranceFamily: FragranceFamily;
  gender: Gender;
  rating: number;
  reviewCount: number;
  image: string;
  galleryImages: string[];
  variants: ProductVariant[];
  featured?: boolean;
  bestSeller?: boolean;
  isNewArrival?: boolean;
  isDiscoverySet?: boolean;
  isGiftSet?: boolean;
  profiles: string[]; // e.g. ['Woody', 'Warm', 'Smoky', 'Deep']
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  description: string;
  urduDescription?: string;
  scentCharacter: string; // What it smells like
  suitableFor: string; // Who it is suitable for
  whenToWear: string; // When to wear
  howToApply: string; // How to apply
  ingredients: string;
  longevity: string; // e.g. '12+ Hours on Skin / 24+ Hours on Fabric'
  projection: string; // e.g. 'Strong & Regal'
  reviews: Review[];
}

export interface CartItem {
  product: Product;
  selectedVariant: ProductVariant;
  quantity: number;
}

export interface ShippingAddress {
  fullName: string;
  mobileNumber: string;
  province: string;
  city: string;
  area: string;
  completeAddress: string;
  landmark?: string;
}

export type PaymentMethod = 'COD' | 'ONLINE_TRANSFER';

export interface Order {
  orderId: string;
  date: string;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  couponCode?: string;
  status: 'Confirmed' | 'Processing' | 'Packed' | 'Shipped' | 'Out for Delivery' | 'Delivered';
  courierName?: string;
  trackingNumber?: string;
  estimatedDelivery: string;
}

export interface FilterState {
  searchQuery: string;
  category: string; // All, Men, Women, Unisex, Oud, Musk, Amber, Floral, Woody, Discovery
  gender: string;
  fragranceFamilies: FragranceFamily[];
  sizes: string[];
  minPrice: number;
  maxPrice: number;
  rating: number;
  inStockOnly: boolean;
  discountOnly: boolean;
  sortBy: 'featured' | 'best_selling' | 'newest' | 'price_asc' | 'price_desc' | 'highest_rated';
}
