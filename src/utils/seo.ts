import { Product } from '../types';
import { StoreConfig } from '../data/config';
import { HERO_IMAGE } from '../data/products';

export type SeoActiveView =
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

export const VIEW_PATHS: Record<Exclude<SeoActiveView, 'product-detail'>, string> = {
  home: '/',
  shop: '/shop',
  cart: '/cart',
  checkout: '/checkout',
  'order-confirmation': '/order-confirmation',
  'order-tracking': '/track-order',
  wishlist: '/wishlist',
  account: '/account',
  shipping: '/shipping',
  returns: '/returns',
  about: '/about',
  faq: '/faq',
  contact: '/contact',
  admin: '/admin',
};

export function getViewPath(view: SeoActiveView, slug?: string | null): string {
  if (view === 'product-detail') {
    return slug ? `/product/${slug}` : '/shop';
  }
  return VIEW_PATHS[view] || '/';
}

export function parseLocationToRoute(
  pathname: string,
  search: string
): { view: SeoActiveView; slug: string | null } {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';

  if (cleanPath === '/admin') return { view: 'admin', slug: null };
  if (cleanPath.startsWith('/product/')) {
    const slug = cleanPath.replace('/product/', '').trim();
    if (slug) return { view: 'product-detail', slug };
  }

  for (const [view, path] of Object.entries(VIEW_PATHS)) {
    if (path === cleanPath) {
      return { view: view as SeoActiveView, slug: null };
    }
  }

  try {
    const params = new URLSearchParams(search);
    if (params.get('admin') === 'true') return { view: 'admin', slug: null };
    const slug = params.get('product') || params.get('p');
    if (slug) return { view: 'product-detail', slug };
  } catch {
    // ignore malformed query strings
  }

  return { view: 'home', slug: null };
}

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalPath: string;
  robots: string;
  ogType: 'website' | 'product';
  image: string;
}

export function getSeoMetadata(
  view: SeoActiveView,
  product: Product | undefined,
  storeConfig: StoreConfig
): SeoMetadata {
  const brand = 'KASHIF Fragrances';
  const defaultImage = HERO_IMAGE;

  if (view === 'product-detail' && product) {
    const basePrice = product.variants[0]?.price;
    const priceText = basePrice
      ? ` Starting at ${storeConfig.currency} ${basePrice.toLocaleString()}.`
      : '';
    return {
      title: `${product.name} – Pure Attar Oil | ${brand}`,
      description: `${product.subtitle}. 100% alcohol-free ${product.fragranceFamily.toLowerCase()} attar oil.${priceText} Cash on Delivery across Pakistan.`,
      canonicalPath: `/product/${product.slug}`,
      robots: 'index, follow',
      ogType: 'product',
      image: product.image || defaultImage,
    };
  }

  const pageMap: Record<Exclude<SeoActiveView, 'product-detail'>, SeoMetadata> = {
    home: {
      title: `${brand} – Pure Artisanal Attars & Perfume Oils`,
      description:
        "Discover Pakistan's finest artisanal Attars and concentrated perfume oils. Pure distilled Oud, Velvet Musk, Amber, and Floral notes with nationwide Cash on Delivery.",
      canonicalPath: '/',
      robots: 'index, follow',
      ogType: 'website',
      image: defaultImage,
    },
    shop: {
      title: `Shop Pure Attars & Perfume Oils | ${brand}`,
      description:
        'Browse 100% alcohol-free Oud, Musk, Amber, Floral, and Sandalwood attars plus Discovery Sets with Cash on Delivery across Pakistan.',
      canonicalPath: '/shop',
      robots: 'index, follow',
      ogType: 'website',
      image: defaultImage,
    },
    about: {
      title: `Our Artisanal Heritage & Distillation | ${brand}`,
      description:
        'Learn how KASHIF Fragrances in Karachi crafts 100% alcohol-free hydro-distilled attars and concentrated perfume oils.',
      canonicalPath: '/about',
      robots: 'index, follow',
      ogType: 'website',
      image: defaultImage,
    },
    faq: {
      title: `Frequently Asked Questions | ${brand}`,
      description:
        'Answers on attar usage, 0% alcohol purity, Cash on Delivery, nationwide Pakistan shipping timelines, and exchange guarantees.',
      canonicalPath: '/faq',
      robots: 'index, follow',
      ogType: 'website',
      image: defaultImage,
    },
    shipping: {
      title: `Shipping & Cash on Delivery (Pakistan) | ${brand}`,
      description: `Nationwide dispatch from Karachi in ${storeConfig.estimatedDeliveryDays}. Free shipping on orders above ${storeConfig.currency} ${storeConfig.freeShippingThreshold.toLocaleString()}.`,
      canonicalPath: '/shipping',
      robots: 'index, follow',
      ogType: 'website',
      image: defaultImage,
    },
    returns: {
      title: `Returns, Exchanges & Damaged Goods | ${brand}`,
      description:
        'Read our 7-day sealed-bottle exchange policy and 48-hour transit damage replacement guarantee across Pakistan.',
      canonicalPath: '/returns',
      robots: 'index, follow',
      ogType: 'website',
      image: defaultImage,
    },
    contact: {
      title: `Contact Concierge & Studio | ${brand}`,
      description:
        'Connect with KASHIF Fragrances in Karachi for scent pairing, WhatsApp ordering, corporate gifts, or courier support.',
      canonicalPath: '/contact',
      robots: 'index, follow',
      ogType: 'website',
      image: defaultImage,
    },
    'order-tracking': {
      title: `Track Your Attar Order | ${brand}`,
      description:
        'Enter your KASHIF Order ID to check live dispatch status, courier partner, and expected delivery milestones.',
      canonicalPath: '/track-order',
      robots: 'index, follow',
      ogType: 'website',
      image: defaultImage,
    },
    wishlist: {
      title: `Saved Fragrances Wishlist | ${brand}`,
      description:
        'Review your saved artisanal attars and concentrated perfume oils on KASHIF Fragrances.',
      canonicalPath: '/wishlist',
      robots: 'noindex, follow',
      ogType: 'website',
      image: defaultImage,
    },
    cart: {
      title: `Shopping Bag | ${brand}`,
      description:
        'Review selected attar oils, apply promo codes, and proceed to Cash on Delivery checkout.',
      canonicalPath: '/cart',
      robots: 'noindex, follow',
      ogType: 'website',
      image: defaultImage,
    },
    checkout: {
      title: `Guest Checkout | ${brand}`,
      description:
        'Complete your KASHIF Fragrances order with nationwide Cash on Delivery or online transfer.',
      canonicalPath: '/checkout',
      robots: 'noindex, follow',
      ogType: 'website',
      image: defaultImage,
    },
    'order-confirmation': {
      title: `Order Confirmed | ${brand}`,
      description: 'Your KASHIF Fragrances order confirmation and dispatch summary.',
      canonicalPath: '/order-confirmation',
      robots: 'noindex, follow',
      ogType: 'website',
      image: defaultImage,
    },
    account: {
      title: `Customer Account & Orders | ${brand}`,
      description: 'View your recent KASHIF Fragrances orders and saved wishlist items.',
      canonicalPath: '/account',
      robots: 'noindex, follow',
      ogType: 'website',
      image: defaultImage,
    },
    admin: {
      title: `Atelier Portal | ${brand}`,
      description: 'Store administration portal for KASHIF Fragrances.',
      canonicalPath: '/admin',
      robots: 'noindex, nofollow',
      ogType: 'website',
      image: defaultImage,
    },
  };

  return pageMap[view as Exclude<SeoActiveView, 'product-detail'>] || pageMap.home;
}

function toAbsoluteUrl(url: string, origin: string): string {
  if (!url) return origin;
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  if (url.startsWith('data:')) return origin;
  return `${origin}${url.startsWith('/') ? '' : '/'}${url}`;
}

export function buildStructuredDataGraph(
  view: SeoActiveView,
  product: Product | undefined,
  storeConfig: StoreConfig,
  origin: string
): Record<string, unknown> {
  const organizationId = `${origin}/#organization`;
  const websiteId = `${origin}/#website`;

  const socialUrls = [
    storeConfig.socialLinks.instagram,
    storeConfig.socialLinks.facebook,
    storeConfig.socialLinks.tiktok,
  ].filter(Boolean);

  const organizationNode = {
    '@type': 'Organization',
    '@id': organizationId,
    name: 'KASHIF Fragrances',
    alternateName: 'KASHIF FRAGRANCE',
    url: origin,
    email: storeConfig.email,
    telephone: storeConfig.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Karachi',
      addressRegion: 'Sindh',
      postalCode: '75230',
      addressCountry: 'PK',
    },
    ...(socialUrls.length > 0 ? { sameAs: socialUrls } : {}),
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': websiteId,
    name: 'KASHIF Fragrances',
    url: origin,
    publisher: { '@id': organizationId },
  };

  const graph: Record<string, unknown>[] = [organizationNode, websiteNode];

  if (view === 'product-detail' && product) {
    const productUrl = `${origin}/product/${product.slug}`;
    const productImages = (
      product.galleryImages && product.galleryImages.length > 0
        ? product.galleryImages
        : [product.image]
    ).map((img) => toAbsoluteUrl(img, origin));

    const offers = product.variants.map((v) => ({
      '@type': 'Offer',
      url: productUrl,
      priceCurrency: storeConfig.currency,
      price: v.price,
      availability: v.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@id': organizationId },
      name: `${product.name} (${v.size})`,
    }));

    const hasVerifiedReviews =
      Array.isArray(product.reviews) && product.reviews.length > 0;

    const productNode: Record<string, unknown> = {
      '@type': 'Product',
      '@id': `${productUrl}#product`,
      name: product.name,
      description: product.description,
      image: productImages,
      sku: product.id,
      category: `${product.fragranceFamily} Attar`,
      brand: {
        '@type': 'Brand',
        name: 'KASHIF Fragrances',
      },
      offers: offers.length === 1 ? offers[0] : offers,
    };

    if (hasVerifiedReviews) {
      productNode.aggregateRating = {
        '@type': 'AggregateRating',
        ratingValue: product.rating,
        reviewCount: product.reviews.length,
        bestRating: 5,
        worstRating: 1,
      };
      productNode.review = product.reviews.map((rev) => ({
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: rev.customerName,
        },
        name: rev.title,
        reviewBody: rev.comment,
        reviewRating: {
          '@type': 'Rating',
          ratingValue: rev.rating,
          bestRating: 5,
          worstRating: 1,
        },
      }));
    }

    graph.push(productNode);
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: 'Collection', item: `${origin}/shop` },
        { '@type': 'ListItem', position: 3, name: product.name, item: productUrl },
      ],
    });
  } else if (
    view === 'shop' ||
    view === 'about' ||
    view === 'faq' ||
    view === 'shipping' ||
    view === 'returns' ||
    view === 'contact' ||
    view === 'order-tracking'
  ) {
    const labelMap: Record<string, string> = {
      shop: 'Collection',
      about: 'Heritage',
      faq: 'Frequently Asked Questions',
      shipping: 'Shipping & Delivery',
      returns: 'Returns & Exchanges',
      contact: 'Contact',
      'order-tracking': 'Track Order',
    };
    const path = getViewPath(view);
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
        { '@type': 'ListItem', position: 2, name: labelMap[view], item: `${origin}${path}` },
      ],
    });
  }

  if (view === 'faq') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is the difference between Attar (Ittar) and spray perfume?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Attar is a 100% pure concentrated perfume oil free from alcohol, water, or chemical propellants. Because it is oil-based, it adheres directly to your pulse points and diffuses gently with your body heat, lasting significantly longer without an abrupt alcohol burst.',
          },
        },
        {
          '@type': 'Question',
          name: 'Are KASHIF attars 100% alcohol-free?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, all KASHIF attars and concentrated oils are strictly 0.0% alcohol, suitable for prayers (namaz / Jummah), and gentle on skin.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is Cash on Delivery (COD) available in my city?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. We offer Cash on Delivery across Pakistan in major metropolitan hubs and outer districts including Karachi, Lahore, Islamabad, Rawalpindi, Peshawar, Faisalabad, Multan, Quetta, Sialkot, and Azad Kashmir.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the delivery fee and free shipping threshold?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: `Our standard nationwide delivery fee is ${storeConfig.currency} ${storeConfig.standardShippingFee}. Orders totaling ${storeConfig.currency} ${storeConfig.freeShippingThreshold.toLocaleString()} or above qualify automatically for free nationwide delivery.`,
          },
        },
        {
          '@type': 'Question',
          name: 'What happens if my crystal bottle is damaged in transit?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Send a clear photo of the parcel and bottle to our WhatsApp Concierge within 48 hours of delivery and we will dispatch a replacement at no extra courier cost.',
          },
        },
      ],
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
