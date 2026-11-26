import React, { useState } from 'react';
import {
  ArrowLeft,
  Truck,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  Printer,
  Calendar,
  Save,
  ShieldCheck,
  Send,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Order } from '../../types';

interface AdminOrderDetailProps {
  orderId: string;
  onBack: () => void;
}

const ALL_STATUSES: Order['status'][] = [
  'Confirmed',
  'Processing',
  'Packed',
  'Shipped',
  'Out for Delivery',
  'Delivered',
];

export const AdminOrderDetail: React.FC<AdminOrderDetailProps> = ({ orderId, onBack }) => {
  const { getOrderById, updateOrderStatus, storeConfig, showToast } = useStore();

  const order = getOrderById(orderId);

  const [selectedStatus, setSelectedStatus] = useState<Order['status']>(
    order?.status || 'Confirmed'
  );
  const [courierName, setCourierName] = useState(order?.courierName || 'CallCourier Logistics');
  const [trackingNumber, setTrackingNumber] = useState(order?.trackingNumber || '');
  const [estimatedDelivery, setEstimatedDelivery] = useState(
    order?.estimatedDelivery || '2 to 4 business days'
  );
  const [isSaving, setIsSaving] = useState(false);

  if (!order) {
    return (
      <div className="bg-white border border-[#E8E4DA] rounded-2xl p-12 text-center space-y-4">
        <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
        <h2 className="text-lg font-bold text-[#141414]">Order Not Found</h2>
        <p className="text-xs text-[#7A705E]">
          The order ID <code>{orderId}</code> does not exist in the database.
        </p>
        <button
          onClick={onBack}
          className="px-4 py-2 bg-[#121212] text-white text-xs font-semibold rounded-xl cursor-pointer"
        >
          Return to Orders
        </button>
      </div>
    );
  }

  const handleSaveChanges = () => {
    setIsSaving(true);
    updateOrderStatus(order.orderId, selectedStatus, {
      courierName: courierName.trim(),
      trackingNumber: trackingNumber.trim(),
      estimatedDelivery: estimatedDelivery.trim(),
    });
    setIsSaving(false);
    showToast(`Order ${order.orderId} updated to "${selectedStatus}".`, 'success');
  };

  const handlePrintInvoice = () => {
    window.print();
  };

  const handleOpenWhatsAppCustomer = () => {
    let cleanPhone = order.shippingAddress.mobileNumber.replace(/[\s\-()]/g, '');
    if (cleanPhone.startsWith('0')) {
      cleanPhone = '92' + cleanPhone.slice(1);
    }
    const message = encodeURIComponent(
      `Assalam-o-Alaikum ${order.shippingAddress.fullName},\nThis is ${storeConfig.brandName} regarding your order #${order.orderId}.\nStatus: ${order.status}\nAirway Bill Tracking: ${order.trackingNumber || 'Pending dispatch'}.\nThank you for choosing artisanal attars!`
    );
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank');
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 bg-white hover:bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl text-[#141414] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif text-2xl font-bold text-[#141414] font-mono">
                {order.orderId}
              </h1>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#FAF6EE] text-[#8C6D2C] border border-[#E5DEC9] font-medium">
                {order.paymentMethod}
              </span>
            </div>
            <p className="text-xs text-[#7A705E] mt-0.5">Placed on {order.date}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleOpenWhatsAppCustomer}
            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>WhatsApp Customer</span>
          </button>
          <button
            onClick={handlePrintInvoice}
            className="px-3.5 py-2 bg-white hover:bg-[#FAF9F5] border border-[#DDD7C9] text-xs font-semibold text-[#141414] rounded-xl transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-[#8C6D2C]" />
            <span>Print Invoice</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Order Items & Financials (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Items Summary Table */}
          <div className="bg-white border border-[#E8E4DA] rounded-2xl shadow-xs overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-[#EFECE5] flex items-center justify-between">
              <h2 className="font-serif text-base font-bold text-[#141414]">Purchased Fragrances</h2>
              <span className="text-xs text-[#7A705E]">
                {order.items.reduce((sum, it) => sum + it.quantity, 0)} item(s) in package
              </span>
            </div>

            <div className="divide-y divide-[#F0EDE6] overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-[#FAF8F5] text-[#7A705E] uppercase text-[10px] tracking-wider font-semibold">
                    <th className="py-3 px-4">Fragrance</th>
                    <th className="py-3 px-4">Variant / Size</th>
                    <th className="py-3 px-4">Unit Price</th>
                    <th className="py-3 px-4">Qty</th>
                    <th className="py-3 px-4 text-right">Line Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EDE6]">
                  {order.items.map((it, idx) => (
                    <tr key={idx} className="hover:bg-[#FAF9F6]">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={it.product.image}
                            alt={it.product.name}
                            className="w-10 h-10 rounded-lg object-cover border border-[#E8E4DA]"
                          />
                          <div>
                            <div className="font-semibold text-[#141414]">{it.product.name}</div>
                            <div className="text-[11px] text-[#7A705E]">
                              {it.product.fragranceFamily} · {it.product.gender}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-[#141414]">
                        {it.selectedVariant.size}
                      </td>
                      <td className="py-3.5 px-4 text-[#555]">
                        {storeConfig.currencySymbol} {it.selectedVariant.price.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-[#141414]">{it.quantity}</td>
                      <td className="py-3.5 px-4 text-right font-bold text-[#141414]">
                        {storeConfig.currencySymbol}{' '}
                        {(it.selectedVariant.price * it.quantity).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Financial Totals */}
            <div className="p-4 sm:p-5 bg-[#FAF9F5] border-t border-[#EFECE5] space-y-2 text-xs">
              <div className="flex justify-between text-[#666]">
                <span>Order Subtotal</span>
                <span>
                  {storeConfig.currencySymbol} {order.subtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-[#666]">
                <span>Delivery Charge</span>
                <span>
                  {order.deliveryFee === 0 ? (
                    <span className="text-emerald-700 font-semibold">FREE (Over threshold)</span>
                  ) : (
                    `${storeConfig.currencySymbol} ${order.deliveryFee.toLocaleString()}`
                  )}
                </span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Applied Promo ({order.couponCode || 'Coupon'})</span>
                  <span>
                    - {storeConfig.currencySymbol} {order.discount.toLocaleString()}
                  </span>
                </div>
              )}
              <div className="pt-2 border-t border-[#E5DEC9] flex justify-between font-bold text-sm text-[#141414]">
                <span>Total Amount Due</span>
                <span className="font-serif text-base text-[#8C6D2C]">
                  {storeConfig.currencySymbol} {order.total.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Shipping Address Detail */}
          <div className="bg-white border border-[#E8E4DA] rounded-2xl p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#8C6D2C]" />
              <h3 className="font-serif text-base font-bold text-[#141414]">
                Shipping & Recipient Details
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-[11px] text-[#7A705E] block">Full Recipient Name</span>
                <span className="font-semibold text-[#141414]">
                  {order.shippingAddress.fullName}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-[#7A705E] block">Contact Mobile</span>
                <span className="font-mono font-semibold text-[#141414]">
                  {order.shippingAddress.mobileNumber}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-[#7A705E] block">Province / Territory</span>
                <span className="text-[#141414]">{order.shippingAddress.province}</span>
              </div>
              <div>
                <span className="text-[11px] text-[#7A705E] block">City / Town</span>
                <span className="text-[#141414] font-medium">{order.shippingAddress.city}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-[11px] text-[#7A705E] block">Complete Street Address</span>
                <span className="text-[#141414] leading-relaxed">
                  {order.shippingAddress.completeAddress}
                  {order.shippingAddress.area && ` (${order.shippingAddress.area})`}
                  {order.shippingAddress.landmark && ` · Landmark: ${order.shippingAddress.landmark}`}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Status & Logistics Management Panel (1 col) */}
        <div className="space-y-6">
          <div className="bg-white border border-[#E8E4DA] rounded-2xl p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#EFECE5] pb-3">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#8C6D2C]" />
                <h3 className="font-serif text-base font-bold text-[#141414]">
                  Fulfillment Status
                </h3>
              </div>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                {order.status}
              </span>
            </div>

            {/* Change Status Dropdown */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#141414] block">
                Update Order Status
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as Order['status'])}
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C] cursor-pointer"
              >
                {ALL_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-[#7A705E]">
                Changes immediately sync to the customer&apos;s Order Tracking view.
              </p>
            </div>

            {/* Courier Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#141414] block">
                Logistics Courier
              </label>
              <input
                type="text"
                value={courierName}
                onChange={(e) => setCourierName(e.target.value)}
                placeholder="e.g. CallCourier, Leopards, TCS, Trax"
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
              />
            </div>

            {/* Airway Bill / Tracking */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#141414] block">
                Airway Bill (Tracking Number)
              </label>
              <input
                type="text"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="e.g. CC-982187391"
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] font-mono focus:outline-none focus:border-[#8C6D2C]"
              />
            </div>

            {/* Estimated Delivery */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#141414] block">
                Estimated Delivery Window
              </label>
              <input
                type="text"
                value={estimatedDelivery}
                onChange={(e) => setEstimatedDelivery(e.target.value)}
                placeholder="e.g. Tomorrow afternoon / 2-3 business days"
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
              />
            </div>

            <button
              onClick={handleSaveChanges}
              disabled={isSaving}
              className="w-full py-2.5 bg-[#8C6D2C] hover:bg-[#A07C32] text-white text-xs font-semibold rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSaving ? 'Saving Updates...' : 'Save & Publish Updates'}</span>
            </button>
          </div>

          {/* Quick Courier Tracker Preview */}
          <div className="bg-[#FAF9F5] border border-[#E5DEC9] rounded-2xl p-4 text-xs space-y-2">
            <span className="font-semibold text-[#141414] block">Storefront Customer Sync</span>
            <p className="text-[11px] text-[#7A705E] leading-relaxed">
              When the client checks <code>/order-tracking</code> with ID{' '}
              <strong>{order.orderId}</strong>, they will immediately view the step &ldquo;
              {selectedStatus}&rdquo; with tracking code &ldquo;{trackingNumber || 'Pending'}&rdquo;.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
