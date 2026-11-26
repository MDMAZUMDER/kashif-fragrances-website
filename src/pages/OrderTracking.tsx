import React, { useState } from 'react';
import {
  Package,
  Search,
  CheckCircle2,
  Clock,
  Truck,
  MapPin,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_CONFIG } from '../data/config';
import { Order } from '../types';

interface OrderTrackingProps {
  initialOrderId?: string | null;
}

const ORDER_STEPS = [
  { key: 'Confirmed', label: 'Order Confirmed', description: 'Order logged and verified with client.' },
  { key: 'Processing', label: 'Processing at Atelier', description: 'Selected vintage distillations decanted into glass vials.' },
  { key: 'Packed', label: 'Packed & Wax Sealed', description: 'Packaged in velvet protective casing with wax seal.' },
  { key: 'Shipped', label: 'Dispatched via Courier', description: 'Handed over to courier with airway bill tracking.' },
  { key: 'Out for Delivery', label: 'Out for Delivery', description: 'Rider is en route to your shipping address.' },
  { key: 'Delivered', label: 'Delivered to Customer', description: 'Package handed over and payment received.' },
];

export const OrderTracking: React.FC<OrderTrackingProps> = ({ initialOrderId }) => {
  const { orders, getOrderById, navigateTo, language } = useStore();

  const [inputOrderId, setInputOrderId] = useState(
    initialOrderId || (orders.length > 0 ? orders[0].orderId : '')
  );
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(() => {
    if (initialOrderId) {
      const found = getOrderById(initialOrderId);
      if (found) return found;
    }
    return orders.length > 0 ? orders[0] : null;
  });

  const [searchError, setSearchError] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputOrderId.trim()) return;
    const found = getOrderById(inputOrderId.trim());
    if (found) {
      setSelectedOrder(found);
      setSearchError(null);
    } else {
      setSearchError(`No order found matching "${inputOrderId.trim()}". Try selecting one from your recent orders below.`);
    }
  };

  const getStepIndex = (status: Order['status']) => {
    const map: Record<Order['status'], number> = {
      Confirmed: 0,
      Processing: 1,
      Packed: 2,
      Shipped: 3,
      'Out for Delivery': 4,
      Delivered: 5,
    };
    return map[status] ?? 0;
  };

  const activeStepIdx = selectedOrder ? getStepIndex(selectedOrder.status) : 0;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-1">
        <span className="text-xs font-semibold uppercase tracking-widest text-gold-700">
          Nationwide Courier Tracing
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#141414]">
          {language === 'ur' ? 'آرڈر ٹریکنگ سروس' : 'Track Your Attar Order'}
        </h1>
        <p className="text-xs text-[#7A705E] max-w-md mx-auto">
          Enter your KASHIF order number (e.g. PK-KASHIF-8921) to check live status and courier dispatch logs.
        </p>
      </div>

      {/* Search Input Box */}
      <div className="bg-white border border-[#E8E4DA] rounded-lg p-4 sm:p-6 shadow-xs">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#8C7E69] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={inputOrderId}
              onChange={(e) => setInputOrderId(e.target.value)}
              placeholder="Enter Order ID (e.g. PK-KASHIF-8921)"
              className="w-full pl-9 pr-3 py-2.5 text-xs uppercase bg-[#FAF9F6] border border-[#DDD7C9] rounded focus:outline-none focus:border-gold-600 font-mono"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#121212] text-[#F5EED8] hover:bg-gold-700 text-xs font-semibold rounded uppercase tracking-wider transition-colors shrink-0"
          >
            Track
          </button>
        </form>

        {searchError && (
          <p className="text-xs text-[#A02828] mt-2 font-medium">{searchError}</p>
        )}

        {/* Quick Click Order Badges */}
        {orders.length > 0 && (
          <div className="mt-3 pt-3 border-t border-[#F2EEE4] text-xs flex items-center gap-2 flex-wrap">
            <span className="text-[#888]">Recent Orders:</span>
            {orders.map((o, idx) => (
              <button
                key={`${o.orderId}-${idx}`}
                type="button"
                onClick={() => {
                  setInputOrderId(o.orderId);
                  setSelectedOrder(o);
                  setSearchError(null);
                }}
                className={`px-2 py-1 rounded text-[11px] font-mono border transition-colors ${
                  selectedOrder?.orderId === o.orderId
                    ? 'bg-[#121212] text-[#F3ECD8] border-[#121212]'
                    : 'bg-[#FAF9F6] text-[#444] border-[#DDD7C9] hover:border-[#888]'
                }`}
              >
                {o.orderId}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Tracked Order Details */}
      {selectedOrder ? (
        <div className="space-y-6">
          {/* Order Header Summary Card */}
          <div className="bg-white border border-[#E8E4DA] rounded-lg p-5 space-y-4 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F0ECE2] pb-3">
              <div>
                <span className="text-[10px] text-[#8C7D66] uppercase font-bold tracking-wider">
                  Order Reference
                </span>
                <h3 className="font-mono text-base sm:text-lg font-bold text-[#141414]">
                  {selectedOrder.orderId}
                </h3>
                <span className="text-xs text-[#666]">Placed on {selectedOrder.date}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gold-100 text-gold-900 border border-gold-300">
                  Status: {selectedOrder.status}
                </span>
              </div>
            </div>

            {/* Courier Tracking Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-[#FAF8F3] p-3 rounded border border-[#EDE8DC]">
                <span className="text-[10px] text-[#888] uppercase block font-semibold">Courier Partner</span>
                <span className="font-bold text-[#141414] mt-0.5 block">{selectedOrder.courierName || 'CallCourier Pakistan'}</span>
              </div>
              <div className="bg-[#FAF8F3] p-3 rounded border border-[#EDE8DC]">
                <span className="text-[10px] text-[#888] uppercase block font-semibold">Airway Tracking Number</span>
                <span className="font-mono font-bold text-[#141414] mt-0.5 block">{selectedOrder.trackingNumber || 'Pending Generation'}</span>
              </div>
              <div className="bg-[#FAF8F3] p-3 rounded border border-[#EDE8DC]">
                <span className="text-[10px] text-[#888] uppercase block font-semibold">Expected Arrival</span>
                <span className="font-bold text-[#141414] mt-0.5 block">{selectedOrder.estimatedDelivery}</span>
              </div>
            </div>

            {/* LIVE TIMELINE (Visual Steps) */}
            <div className="pt-4 border-t border-[#F0ECE2]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#8A795A] block mb-4">
                Delivery Timeline Progress
              </span>

              <div className="relative pl-6 space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-[#E0D8C8]">
                {ORDER_STEPS.map((step, idx) => {
                  const isDone = idx < activeStepIdx;
                  const isCurrent = idx === activeStepIdx;
                  const isPending = idx > activeStepIdx;

                  return (
                    <div key={step.key} className="relative">
                      {/* Step Indicator Dot */}
                      <div
                        className={`absolute -left-[30px] top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs transition-colors ${
                          isDone
                            ? 'bg-emerald-700 text-white'
                            : isCurrent
                            ? 'bg-[#121212] text-gold-300 ring-4 ring-gold-200'
                            : 'bg-[#EDE8DE] text-[#999]'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : isCurrent ? (
                          <Clock className="w-3 h-3 animate-pulse" />
                        ) : (
                          <span>{idx + 1}</span>
                        )}
                      </div>

                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <h4
                            className={`text-xs font-bold ${
                              isDone || isCurrent ? 'text-[#141414]' : 'text-[#888]'
                            }`}
                          >
                            {step.label}
                          </h4>
                          {isCurrent && (
                            <span className="text-[10px] bg-gold-600 text-white font-bold px-1.5 py-0.2 rounded">
                              Current Stage
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#6D6352]">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Delivery Address & Items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white border border-[#E8E4DA] rounded-lg p-4 space-y-2 text-xs">
              <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-gold-800 text-[11px]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Destination Address</span>
              </div>
              <p className="font-bold text-[#141414]">
                {selectedOrder.shippingAddress.fullName}
              </p>
              <p className="text-[#555]">
                {selectedOrder.shippingAddress.completeAddress}, {selectedOrder.shippingAddress.area}, {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.province}
              </p>
              <p className="font-mono text-[#222]">
                Contact: {selectedOrder.shippingAddress.mobileNumber}
              </p>
            </div>

            <div className="bg-white border border-[#E8E4DA] rounded-lg p-4 space-y-2 text-xs">
              <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-gold-800 text-[11px]">
                <Package className="w-3.5 h-3.5" />
                <span>Ordered Fragrances</span>
              </div>
              <div className="space-y-1.5">
                {selectedOrder.items.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${item.selectedVariant.size}-${idx}`}
                    className="flex justify-between"
                  >
                    <span className="text-[#333]">
                      {item.product.name} ({item.selectedVariant.size}) × {item.quantity}
                    </span>
                    <span className="font-mono font-semibold text-[#111] tabular-nums flex items-baseline">
                      <span className="font-serif font-bold text-[#8C6D2C] mr-0.5">₨</span>
                      <span>{(item.selectedVariant.price * item.quantity).toLocaleString()}</span>
                    </span>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-[#F0ECE2] flex justify-between font-bold text-sm text-[#121212]">
                <span>Total Amount:</span>
                <span className="font-mono tabular-nums flex items-baseline">
                  <span className="font-serif font-bold text-[#8C6D2C] mr-0.5">₨</span>
                  <span>{selectedOrder.total.toLocaleString()} ({selectedOrder.paymentMethod})</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
