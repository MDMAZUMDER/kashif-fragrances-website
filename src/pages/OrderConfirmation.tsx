import React from 'react';
import {
  CheckCircle2,
  Package,
  Truck,
  MessageSquare,
  Copy,
  MapPin,
  Calendar,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { getResponsiveImageProps } from '../utils/images';

interface OrderConfirmationProps {
  orderId: string | null;
}

export const OrderConfirmation: React.FC<OrderConfirmationProps> = ({ orderId }) => {
  const { getOrderById, navigateTo, showToast, language, storeConfig } = useStore();

  const order = orderId ? getOrderById(orderId) : null;

  const handleCopyOrderId = () => {
    if (order) {
      navigator.clipboard.writeText(order.orderId);
      showToast('Order ID copied to clipboard!');
    }
  };

  if (!order) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <Package className="w-12 h-12 text-[#8F6D2C] mx-auto stroke-[1.5]" aria-hidden="true" />
        <h1 className="font-serif text-2xl font-semibold text-[#111111]">Order Received</h1>
        <p className="text-xs text-[#5C5549]">
          Thank you for your order. If you need assistance, please contact our concierge.
        </p>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('home');
          }}
          className="inline-block px-6 py-2.5 bg-[#111111] text-[#F5F0E7] text-xs font-semibold uppercase tracking-wider rounded-xs cursor-pointer"
        >
          Return to Home
        </a>
      </div>
    );
  }

  const whatsappMessage =
    language === 'ur'
      ? `السلام علیکم! میں نے ابھی آرڈر نمبر #${order.orderId} (کل رقم: ₨ ${order.total.toLocaleString()}) درج کروایا ہے۔ برائے مہربانی ترسیل کی تصدیق فرما دیں۔`
      : `Assalam-o-Alaikum, I just placed Order #${order.orderId} for ${storeConfig.currencySymbol} ${order.total.toLocaleString()}. Please confirm my dispatch status.`;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 pb-24 sm:pb-16 space-y-8">
      <div className="text-center space-y-3 bg-white border border-[#E2D9C9] rounded-sm p-6 sm:p-8">
        <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8 stroke-[2]" />
        </div>

        <div className="space-y-1">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-800 block">
            Order Confirmed & Received
          </span>
          <h1 className="font-serif text-3xl font-semibold text-[#111111]">
            {language === 'ur' ? 'آپ کا آرڈر موصول ہو گیا ہے' : 'Thank You for Your Order'}
          </h1>
          <p className="text-xs text-[#5C5549] max-w-md mx-auto leading-relaxed">
            Your artisanal attar order has been logged at our {storeConfig.cityStudio} studio. Our team is preparing your bottles with protective wax seals for dispatch.
          </p>
        </div>

        <div className="pt-2 flex items-center justify-center gap-2">
          <span className="text-xs text-[#5C5549]">Order Reference:</span>
          <button
            onClick={handleCopyOrderId}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF7F2] border border-[#DDD4C2] rounded-xs font-mono text-xs font-semibold text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
          >
            <span>{order.orderId}</span>
            <Copy className="w-3.5 h-3.5 text-[#6B6254]" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div className="bg-white border border-[#E2D9C9] rounded-sm p-4 space-y-2">
          <div className="flex items-center gap-2 text-[#8F6D2C] font-semibold uppercase tracking-wider text-[10px]">
            <Truck className="w-4 h-4" />
            <span>Estimated Delivery</span>
          </div>
          <p className="text-[#111111] font-medium text-sm">{order.estimatedDelivery}</p>
          <span className="text-[#5C5549] block text-[11px]">
            Via {order.courierName || 'CallCourier Logistics'} nationwide
          </span>
        </div>

        <div className="bg-white border border-[#E2D9C9] rounded-sm p-4 space-y-2">
          <div className="flex items-center gap-2 text-[#8F6D2C] font-semibold uppercase tracking-wider text-[10px]">
            <Calendar className="w-4 h-4" />
            <span>Payment Details</span>
          </div>
          <p className="text-[#111111] font-semibold text-sm tabular-nums">
            {storeConfig.currencySymbol} {order.total.toLocaleString()}
          </p>
          <span className="text-[#5C5549] block text-[11px]">
            {order.paymentMethod === 'COD'
              ? 'Cash on Delivery (Pay upon receipt)'
              : 'Direct Bank Transfer (Awaiting confirmation)'}
          </span>
        </div>
      </div>

      <div className="bg-white border border-[#E2D9C9] rounded-sm p-5 space-y-3">
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-[#8F6D2C] border-b border-[#EFE9DD] pb-2">
          <MapPin className="w-4 h-4" />
          <span>Dispatch Destination</span>
        </div>
        <div className="text-xs text-[#4A4338] space-y-1">
          <p className="font-semibold text-[#111111] text-sm">{order.shippingAddress.fullName}</p>
          <p>{order.shippingAddress.completeAddress}</p>
          <p>
            {order.shippingAddress.area}, {order.shippingAddress.city}, {order.shippingAddress.province}
          </p>
          {order.shippingAddress.landmark && (
            <p className="text-[#6B6254]">Landmark: {order.shippingAddress.landmark}</p>
          )}
          <p className="pt-1 font-mono font-medium text-[#111111]">
            Phone: {order.shippingAddress.mobileNumber}
          </p>
        </div>
      </div>

      <div className="bg-white border border-[#E2D9C9] rounded-sm p-5 space-y-3">
        <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#8F6D2C] border-b border-[#EFE9DD] pb-2">
          <span>Order Items ({order.items.length})</span>
          <span>Price</span>
        </div>
        <div className="divide-y divide-[#EFE9DD]">
          {order.items.map((item, idx) => (
            <div
              key={`${item.product.id}-${item.selectedVariant.size}-${idx}`}
              className="py-2.5 flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-3">
                <img
                  {...getResponsiveImageProps(item.product.image, '48px')}
                  alt={`${item.product.name} (${item.selectedVariant.size}) – Pure Attar Oil`}
                  loading="lazy"
                  decoding="async"
                  className="w-12 h-14 object-cover rounded-xs bg-[#EFE9DD] shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <span className="font-serif font-semibold text-sm text-[#111111] block">
                    {item.product.name}
                  </span>
                  <span className="text-[11px] text-[#5C5549]">
                    {item.selectedVariant.size} pure oil × {item.quantity}
                  </span>
                </div>
              </div>
              <span className="tabular-nums font-semibold text-[#111111]">
                {storeConfig.currencySymbol}{' '}
                {(item.selectedVariant.price * item.quantity).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          onClick={() => navigateTo('order-tracking', { orderId: order.orderId })}
          className="flex-1 min-h-[44px] py-3 bg-[#111111] text-[#F5F0E7] hover:bg-[#C5A15B] hover:text-[#111111] text-xs font-semibold uppercase tracking-wider rounded-xs transition-colors text-center cursor-pointer"
        >
          Track This Order
        </button>

        <a
          href="/shop"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('shop');
          }}
          className="flex-1 min-h-[44px] py-3 bg-white border border-[#D4CBB8] text-[#111111] hover:border-[#111111] text-xs font-semibold uppercase tracking-wider rounded-xs transition-colors text-center cursor-pointer flex items-center justify-center"
        >
          Continue Shopping
        </a>

        <a
          href={getWhatsAppUrl(whatsappMessage, storeConfig.whatsappNumber)}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] py-3 px-4 bg-[#155E2A] text-white hover:bg-[#1E7E34] text-xs font-semibold uppercase tracking-wider rounded-xs transition-colors flex items-center justify-center gap-1.5"
        >
          <MessageSquare className="w-4 h-4" />
          <span>{language === 'ur' ? 'واٹس ایپ پر رابطہ' : 'Concierge'}</span>
        </a>
      </div>
    </div>
  );
};
