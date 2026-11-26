import React from 'react';
import {
  CheckCircle2,
  Package,
  Truck,
  ArrowRight,
  MessageSquare,
  Copy,
  MapPin,
  Calendar,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_CONFIG } from '../data/config';

interface OrderConfirmationProps {
  orderId: string | null;
}

export const OrderConfirmation: React.FC<OrderConfirmationProps> = ({ orderId }) => {
  const { getOrderById, navigateTo, showToast, language } = useStore();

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
        <Package className="w-12 h-12 text-[#999] mx-auto stroke-[1.5]" />
        <h2 className="font-serif text-2xl font-bold">Order Received</h2>
        <p className="text-xs text-[#777]">
          Thank you for your order. If you need assistance, please contact our concierge.
        </p>
        <button
          onClick={() => navigateTo('home')}
          className="px-6 py-2.5 bg-black text-white text-xs font-semibold rounded"
        >
          Return to Home
        </button>
      </div>
    );
  }

  const whatsappMessage =
    language === 'ur'
      ? `السلام علیکم! میں نے ابھی آرڈر نمبر #${order.orderId} (کل رقم: ₨ ${order.total.toLocaleString()}) درج کروایا ہے۔ برائے مہربانی ترسیل کی تصدیق فرما دیں۔`
      : `Assalam-o-Alaikum, I just placed Order #${order.orderId} for Rs ${order.total.toLocaleString()}. Please confirm my dispatch status.`;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Success Badge & Header */}
      <div className="text-center space-y-3 bg-white border border-[#E8E4DA] rounded-xl p-6 sm:p-8 shadow-xs">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto ring-8 ring-emerald-50/50">
          <CheckCircle2 className="w-9 h-9 stroke-[2.2]" />
        </div>

        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-800">
            Order Confirmed & Received
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#141414]">
            {language === 'ur' ? 'آپ کا آرڈر موصول ہو گیا ہے' : 'Thank You for Your Order'}
          </h1>
          <p className="text-xs text-[#736855] max-w-md mx-auto leading-relaxed">
            Your artisanal attar order has been logged in our Lahore atelier. Our master blender is packaging your bottles with wax seals for dispatch.
          </p>
        </div>

        {/* Order ID Pill */}
        <div className="pt-2 flex items-center justify-center gap-2">
          <span className="text-xs text-[#666]">Order Reference:</span>
          <button
            onClick={handleCopyOrderId}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF8F3] border border-[#DDD7C9] rounded font-mono text-xs font-bold text-[#141414] hover:border-gold-600 transition-colors"
          >
            <span>{order.orderId}</span>
            <Copy className="w-3.5 h-3.5 text-[#888]" />
          </button>
        </div>
      </div>

      {/* Order Highlights Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        {/* Delivery Timeline Card */}
        <div className="bg-white border border-[#E8E4DA] rounded-lg p-4 space-y-2">
          <div className="flex items-center gap-2 text-gold-700 font-bold uppercase tracking-wider text-[11px]">
            <Truck className="w-4 h-4" />
            <span>Estimated Delivery</span>
          </div>
          <p className="text-[#1A1A1A] font-medium text-sm">
            {order.estimatedDelivery}
          </p>
          <span className="text-[#7A705E] block text-[11px]">
            Via {order.courierName || 'CallCourier Logistics'} nationwide
          </span>
        </div>

        {/* Payment Summary Card */}
        <div className="bg-white border border-[#E8E4DA] rounded-lg p-4 space-y-2">
          <div className="flex items-center gap-2 text-gold-700 font-bold uppercase tracking-wider text-[11px]">
            <Calendar className="w-4 h-4" />
            <span>Payment Details</span>
          </div>
          <p className="text-[#1A1A1A] font-bold text-sm font-mono tabular-nums flex items-baseline">
            <span className="font-serif font-bold text-[#8C6D2C] mr-0.5">₨</span>
            <span>{order.total.toLocaleString()}</span>
          </p>
          <span className="text-[#7A705E] block text-[11px]">
            {order.paymentMethod === 'COD'
              ? 'Cash on Delivery (Pay upon receipt)'
              : 'Direct Bank Transfer (Awaiting confirmation)'}
          </span>
        </div>
      </div>

      {/* Customer Address Details */}
      <div className="bg-white border border-[#E8E4DA] rounded-lg p-5 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8A795A] border-b border-[#F0ECE2] pb-2">
          <MapPin className="w-4 h-4" />
          <span>Dispatch Destination</span>
        </div>
        <div className="text-xs text-[#444] space-y-1">
          <p className="font-bold text-[#141414] text-sm">
            {order.shippingAddress.fullName}
          </p>
          <p>{order.shippingAddress.completeAddress}</p>
          <p>
            {order.shippingAddress.area}, {order.shippingAddress.city}, {order.shippingAddress.province}
          </p>
          {order.shippingAddress.landmark && (
            <p className="text-[#777]">Landmark: {order.shippingAddress.landmark}</p>
          )}
          <p className="pt-1 font-mono font-medium text-[#111]">
            Phone: {order.shippingAddress.mobileNumber}
          </p>
        </div>
      </div>

      {/* Ordered Items Breakdown */}
      <div className="bg-white border border-[#E8E4DA] rounded-lg p-5 space-y-3">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#8A795A] border-b border-[#F0ECE2] pb-2">
          <span>Order Items ({order.items.length})</span>
          <span>Price</span>
        </div>
        <div className="divide-y divide-[#F2EFE8]">
          {order.items.map((item, idx) => (
            <div
              key={`${item.product.id}-${item.selectedVariant.size}-${idx}`}
              className="py-2.5 flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-3">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-12 h-12 object-cover rounded bg-[#EDE8DE] shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <span className="font-serif font-bold text-[#141414] block">
                    {item.product.name}
                  </span>
                  <span className="text-[11px] text-[#7A705E]">
                    {item.selectedVariant.size} pure oil × {item.quantity}
                  </span>
                </div>
              </div>
              <span className="font-mono tabular-nums font-bold text-[#141414] flex items-baseline">
                <span className="font-serif font-bold text-[#8C6D2C] mr-0.5">₨</span>
                <span>{(item.selectedVariant.price * item.quantity).toLocaleString()}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          onClick={() => navigateTo('order-tracking', { orderId: order.orderId })}
          className="flex-1 py-3 bg-[#121212] text-[#F5EED8] hover:bg-gold-700 text-xs font-bold uppercase tracking-wider rounded transition-colors text-center"
        >
          TRACK THIS ORDER
        </button>

        <button
          onClick={() => navigateTo('shop')}
          className="flex-1 py-3 bg-white border border-[#DDD7C9] text-[#141414] hover:bg-[#FAF9F6] text-xs font-bold uppercase tracking-wider rounded transition-colors text-center"
        >
          CONTINUE SHOPPING
        </button>

        <a
          href={`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
            whatsappMessage
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="py-3 px-4 bg-[#25D366] text-white hover:bg-[#20ba59] text-xs font-bold uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-1.5"
        >
          <MessageSquare className="w-4 h-4 fill-current" />
          <span>{language === 'ur' ? 'واٹس ایپ پر رابطہ کریں' : 'CONTACT CONCIERGE'}</span>
        </a>
      </div>
    </div>
  );
};
