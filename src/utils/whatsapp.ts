import { Product, ProductVariant, CartItem } from '../types';
import { STORE_CONFIG } from '../data/config';
import { Language } from '../data/translations';

export const getProductUrl = (slugOrId: string): string => {
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://kashiffragrances.com';
  return `${origin}/product/${slugOrId}`;
};

export const generateProductWhatsAppMessage = (
  product: Product,
  variant: ProductVariant,
  quantity: number = 1,
  lang: Language = 'en'
): string => {
  const productUrl = getProductUrl(product.slug || product.id);
  const totalPrice = variant.price * quantity;
  const priceFormatted = totalPrice.toLocaleString();

  if (lang === 'ur') {
    const productName = product.nameUrdu || product.name;
    const qtyText = quantity > 1 ? ` (${quantity} عدد)` : '';
    return (
      `السلام علیکم! میں یہ پروڈکٹ آرڈر کرنا چاہتا ہوں —\n\n` +
      `پروڈکٹ: ${productName}\n` +
      `سائز: ${variant.size}\n` +
      `قیمت: ₨${priceFormatted}${qtyText}\n\n` +
      `${productUrl}`
    );
  }

  // English
  const qtyText = quantity > 1 ? ` (${quantity} qty)` : '';
  return (
    `Assalam-o-Alaikum, I would like to order this product —\n\n` +
    `Product: ${product.name}\n` +
    `Size: ${variant.size}\n` +
    `Price: Rs ${priceFormatted}${qtyText}\n\n` +
    `${productUrl}`
  );
};

export const generateCartWhatsAppMessage = (
  cart: CartItem[],
  cartTotal: number,
  lang: Language = 'en',
  deliveryInfo?: { fullName?: string; phone?: string; address?: string; city?: string }
): string => {
  if (cart.length === 1) {
    const single = cart[0];
    let msg = generateProductWhatsAppMessage(
      single.product,
      single.selectedVariant,
      single.quantity,
      lang
    );
    if (deliveryInfo && (deliveryInfo.fullName || deliveryInfo.address)) {
      if (lang === 'ur') {
        msg +=
          `\n\nترسیل کی تفصیلات:\n` +
          `نام: ${deliveryInfo.fullName || ''}\n` +
          `فون: ${deliveryInfo.phone || ''}\n` +
          `پتہ: ${deliveryInfo.address || ''}${deliveryInfo.city ? ` (${deliveryInfo.city})` : ''}`;
      } else {
        msg +=
          `\n\nDelivery Details:\n` +
          `Name: ${deliveryInfo.fullName || ''}\n` +
          `Phone: ${deliveryInfo.phone || ''}\n` +
          `Address: ${deliveryInfo.address || ''}${deliveryInfo.city ? ` (${deliveryInfo.city})` : ''}`;
      }
    }
    return msg;
  }

  if (lang === 'ur') {
    const itemsText = cart
      .map((item) => {
        const pName = item.product.nameUrdu || item.product.name;
        const itemTotal = (item.selectedVariant.price * item.quantity).toLocaleString();
        const pUrl = getProductUrl(item.product.slug);
        return `• پروڈکٹ: ${pName}\n  سائز: ${item.selectedVariant.size}\n  تعداد: ${item.quantity}\n  قیمت: ₨${itemTotal}\n  ${pUrl}`;
      })
      .join('\n\n');

    let msg =
      `السلام علیکم! میں یہ پروڈکٹس آرڈر کرنا چاہتا ہوں —\n\n` +
      `${itemsText}\n\n` +
      `کل قیمت: ₨${cartTotal.toLocaleString()}`;

    if (deliveryInfo && (deliveryInfo.fullName || deliveryInfo.address)) {
      msg +=
        `\n\nترسیل کی تفصیلات:\n` +
        `نام: ${deliveryInfo.fullName || ''}\n` +
        `فون: ${deliveryInfo.phone || ''}\n` +
        `پتہ: ${deliveryInfo.address || ''}${deliveryInfo.city ? ` (${deliveryInfo.city})` : ''}`;
    }
    return msg;
  }

  // English
  const itemsText = cart
    .map((item) => {
      const itemTotal = (item.selectedVariant.price * item.quantity).toLocaleString();
      const pUrl = getProductUrl(item.product.slug);
      return `• Product: ${item.product.name}\n  Size: ${item.selectedVariant.size}\n  Qty: ${item.quantity}\n  Price: Rs ${itemTotal}\n  ${pUrl}`;
    })
    .join('\n\n');

  let msg =
    `Assalam-o-Alaikum, I would like to order these products —\n\n` +
    `${itemsText}\n\n` +
    `Total Price: Rs ${cartTotal.toLocaleString()}`;

  if (deliveryInfo && (deliveryInfo.fullName || deliveryInfo.address)) {
    msg +=
      `\n\nDelivery Details:\n` +
      `Name: ${deliveryInfo.fullName || ''}\n` +
      `Phone: ${deliveryInfo.phone || ''}\n` +
      `Address: ${deliveryInfo.address || ''}${deliveryInfo.city ? ` (${deliveryInfo.city})` : ''}`;
  }
  return msg;
};

export const getGeneralConciergeMessage = (lang: Language = 'en'): string => {
  if (lang === 'ur') {
    return 'السلام علیکم! مجھے کاشف پرفیومز کے خالص عطریات کے انتخاب میں رہنمائی درکار ہے۔';
  }
  return 'Assalam-o-Alaikum, I need guidance selecting an artisanal Attar from KASHIF.';
};

export const getWhatsAppUrl = (
  message: string,
  whatsappNumber: string = STORE_CONFIG.whatsappNumber
): string => {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
};
