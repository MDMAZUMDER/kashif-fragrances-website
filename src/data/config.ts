export interface StoreConfig {
  brandName: string;
  brandNameUrdu: string;
  tagline: string;
  taglineUrdu: string;
  phone: string;
  whatsappNumber: string; // international format without plus e.g. 923001234567
  displayWhatsapp: string;
  email: string;
  currency: string;
  currencySymbol: string;
  freeShippingThreshold: number; // in PKR
  standardShippingFee: number; // in PKR
  estimatedDeliveryDays: string;
  officeAddress: string;
  cityStudio: string;
  socialLinks: {
    instagram: string;
    facebook: string;
    tiktok: string;
  };
}

export const STORE_CONFIG: StoreConfig = {
  brandName: 'KASHIF',
  brandNameUrdu: 'کاشف فریگرینسز',
  tagline: 'Pure Distilled Artisanal Attars & Concentrated Oils',
  taglineUrdu: 'خالص قدرتی روایتی عطریات اور نایاب تیل',
  phone: '+880 1838-024795',
  whatsappNumber: '8801838024795',
  displayWhatsapp: '+880 1838-024795',
  email: 'concierge@kashiffragrances.com',
  currency: 'PKR',
  currencySymbol: '₨',
  freeShippingThreshold: 3000,
  standardShippingFee: 250,
  estimatedDeliveryDays: '2 to 4 business days nationwide',
  officeAddress: 'Heritage Courtyard, Gulberg III, Lahore, Pakistan',
  cityStudio: 'Lahore & Karachi, Pakistan',
  socialLinks: {
    instagram: 'https://instagram.com/kashiffragrances',
    facebook: 'https://facebook.com/kashiffragrances',
    tiktok: 'https://tiktok.com/@kashiffragrances',
  },
};

export const PROVINCES_OF_PAKISTAN = [
  'Punjab',
  'Sindh',
  'Islamabad Capital Territory',
  'Khyber Pakhtunkhwa',
  'Balochistan',
  'Azad Jammu & Kashmir',
  'Gilgit-Baltistan',
];

export const CITIES_BY_PROVINCE: Record<string, string[]> = {
  Punjab: [
    'Lahore',
    'Faisalabad',
    'Rawalpindi',
    'Gujranwala',
    'Multan',
    'Sialkot',
    'Bahawalpur',
    'Sargodha',
    'Gujrat',
    'Sheikhupura',
    'Jhelum',
    'Sahiwal',
    'Rahim Yar Khan',
    'Kasur',
    'Okara',
    'Chiniot',
    'Dera Ghazi Khan',
    'Mianwali',
    'Vehari',
    'Muzaffargarh',
    'Chakwal',
    'Attock',
    'Mandi Bahauddin',
    'Hafizabad',
    'Khanewal',
    'Toba Tek Singh',
    'Wah Cantt',
  ],
  Sindh: [
    'Karachi',
    'Hyderabad',
    'Sukkur',
    'Larkana',
    'Nawabshah (Shaheed Benazirabad)',
    'Mirpur Khas',
    'Jacobabad',
    'Shikarpur',
    'Khairpur',
    'Dadu',
    'Tando Adam',
    'Tando Allahyar',
    'Thatta',
    'Badin',
    'Ghotki',
    'Kotri',
  ],
  'Islamabad Capital Territory': [
    'Islamabad',
    'Islamabad Rural',
  ],
  'Khyber Pakhtunkhwa': [
    'Peshawar',
    'Mardan',
    'Abbottabad',
    'Mingora (Swat)',
    'Kohat',
    'Dera Ismail Khan',
    'Nowshera',
    'Charsadda',
    'Swabi',
    'Mansehra',
    'Haripur',
    'Bannu',
    'Batkhela (Malakand)',
    'Chitral',
  ],
  Balochistan: [
    'Quetta',
    'Gwadar',
    'Turbat',
    'Khuzdar',
    'Hub',
    'Chaman',
    'Sibi',
    'Loralai',
    'Zhob',
    'Dera Murad Jamali',
    'Pishin',
    'Nushki',
  ],
  'Azad Jammu & Kashmir': [
    'Muzaffarabad',
    'Mirpur (AJK)',
    'Rawalakot',
    'Kotli',
    'Bhimber',
    'Bagh',
    'Palandri',
  ],
  'Gilgit-Baltistan': [
    'Gilgit',
    'Skardu',
    'Hunza',
    'Chilas',
    'Ghanche',
    'Ghizer',
    'Astore',
  ],
};

export const POPULAR_PAKISTANI_CITIES = [
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Gujranwala',
  'Hyderabad',
  'Bahawalpur',
  'Sargodha',
  'Abbottabad',
  'Sukkur',
  'Mardan',
  'Mirpur (AJK)',
  'Muzaffarabad',
];

export interface CouponRule {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderValue: number;
  description: string;
}

export const VALID_COUPONS: CouponRule[] = [
  {
    code: 'ATTAR10',
    discountType: 'percentage',
    discountValue: 10,
    minOrderValue: 2000,
    description: '10% off on orders above ₨ 2,000',
  },
  {
    code: 'WELCOME500',
    discountType: 'fixed',
    discountValue: 500,
    minOrderValue: 3500,
    description: '₨ 500 flat discount on orders above ₨ 3,500',
  },
  {
    code: 'AZADI15',
    discountType: 'percentage',
    discountValue: 15,
    minOrderValue: 5000,
    description: '15% off on royal discovery orders above ₨ 5,000',
  },
];
