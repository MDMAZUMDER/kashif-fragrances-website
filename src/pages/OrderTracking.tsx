import React, { useState } from 'react';
import {
  Package,
  Search,
  CheckCircle2,
  Clock,
  MapPin,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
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
  const { orders, getOrderById, language, storeConfig } = useStore();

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
      setSearchError(`No order found matching "${inputOrderId.trim()}".`);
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
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 pb-24 sm:pb-16 space-y-8">
      <div className="text-center space-y-1">
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8F6D2C]">
          Nationwide Courier Tracing
        </span>
        <h1 className="font-serif text-3xl font-semibold text-[#111111]">
          {language === 'ur' ? 'آرڈر ٹریکنگ سروس' : 'Track Your Attar Order'}
        </h1>
        <p className="text-xs text-[#5C5549] max-w-md mx-auto">
          Enter your KASHIF order number (e.g. PK-KASHIF-8921) to view dispatch milestones.
        </p>
      </div>

      <div className="bg-white border border-[#E2D9C9] rounded-sm p-4 sm:p-6">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#8A8172] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={inputOrderId}
              onChange={(e) => setInputOrderId(e.target.value)}
              placeholder="Enter Order ID (e.g. PK-KASHIF-8921)"
              className="w-full pl-9 pr-3 py-2.5 text-xs uppercase bg-[#FAF7F2] border border-[#D4CBB8] rounded-xs focus:outline-none focus:border-[#111111] font-mono"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 bg-[#111111] text-[#F5F0E7] hover:bg-[#C5A15B] hover:text-[#111111] text-xs font-semibold rounded-xs uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
          >
            Track
          </button>
        </form>

        {searchError && (
          <p className="text-xs text-[#8B2626] mt-2 font-medium">{searchError}</p>
        )}

        {orders.length > 0 && (
          <div className="mt-3 pt-3 border-t border-[#EFE9DD] text-xs flex items-center gap-2 flex-wrap">
            <span className="text-[#6B6254]">Recent Orders:</span>
            {orders.map((o, idx) => (
              <button
                key={`${o.orderId}-${idx}`}
                type="button"
                onClick={() => {
                  setInputOrderId(o.orderId);
                  setSelectedOrder(o);
                  setSearchError(null);
                }}
                className={`px-2.5 py-1 rounded-xs text-[11px] font-mono border transition-colors cursor-pointer ${
                  selectedOrder?.orderId === o.orderId
                    ? 'bg-[#111111] text-[#F5F0E7] border-[#111111]'
                    : 'bg-[#FAF7F2] text-[#3B352C] border-[#DDD4C2] hover:border-[#111111]'
                }`}
              >
                {o.orderId}
              </button>
            ))}
          </div>
        )}
      </div>

      {selectedOrder && (
        <div className="space-y-6">
          <div className="bg-white border border-[#E2D9C9] rounded-sm p-5 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EFE9DD] pb-4">
              <div>
                <span className="text-[10px] text-[#8F6D2C] uppercase font-semibold tracking-wider">
                  Order Reference
                </span>
                <h3 className="font-mono text-lg font-semibold text-[#111111]">
                  {selectedOrder.orderId}
                </h3>
                <span className="text-xs text-[#5C5549]">Placed on {selectedOrder.date}</span>
              </div>

              <span className="self-start sm:self-auto px-3 py-1 rounded-xs text-xs font-semibold bg-[#111111] text-[#C5A15B] border border-[#C5A15B]/40">
                Status: {selectedOrder.status}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-[#FAF7F2] p-3 rounded-xs border border-[#E2D9C9]">
                <span className="text-[10px] text-[#6B6254] uppercase block font-semibold">Courier Partner</span>
                <span className="font-semibold text-[#111111] mt-0.5 block">
                  {selectedOrder.courierName || 'CallCourier Pakistan'}
                </span>
              </div>
              <div className="bg-[#FAF7F2] p-3 rounded-xs border border-[#E2D9C9]">
                <span className="text-[10px] text-[#6B6254] uppercase block font-semibold">Tracking Number</span>
                <span className="font-mono font-semibold text-[#111111] mt-0.5 block">
                  {selectedOrder.trackingNumber || 'Pending Generation'}
                </span>
              </div>
              <div className="bg-[#FAF7F2] p-3 rounded-xs border border-[#E2D9C9]">
                <span className="text-[10px] text-[#6B6254] uppercase block font-semibold">Expected Arrival</span>
                <span className="font-semibold text-[#111111] mt-0.5 block">
                  {selectedOrder.estimatedDelivery}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#EFE9DD]">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F6D2C] block mb-4">
                Delivery Timeline
              </span>

              <div className="relative pl-6 space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-[#DDD4C2]">
                {ORDER_STEPS.map((step, idx) => {
                  const isDone = idx < activeStepIdx;
                  const isCurrent = idx === activeStepIdx;

                  return (
                    <div key={step.key} className="relative">
                      <div
                        className={`absolute -left-[30px] top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                          isDone
                            ? 'bg-emerald-700 text-white'
                            : isCurrent
                            ? 'bg-[#111111] text-[#C5A15B] ring-2 ring-[#C5A15B]'
                            : 'bg-[#EDE6D8] text-[#7A7060]'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : isCurrent ? (
                          <Clock className="w-3 h-3" />
                        ) : (
                          <span>{idx + 1}</span>
                        )}
                      </div>

                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <h4
                            className={`text-xs font-semibold ${
                              isDone || isCurrent ? 'text-[#111111]' : 'text-[#7A7060]'
                            }`}
                          >
                            {step.label}
                          </h4>
                          {isCurrent && (
                            <span className="text-[10px] bg-[#C5A15B] text-[#111111] font-semibold px-1.5 py-0.5 rounded-xs">
                              Current Stage
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#5C5549]">{step.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white border border-[#E2D9C9] rounded-sm p-4 space-y-2 text-xs">
              <div className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#8F6D2C] text-[10px]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Destination Address</span>
              </div>
              <p className="font-semibold text-[#111111]">
                {selectedOrder.shippingAddress.fullName}
              </p>
              <p className="text-[#5C5549]">
                {selectedOrder.shippingAddress.completeAddress}, {selectedOrder.shippingAddress.area},{' '}
                {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.province}
              </p>
              <p className="font-mono text-[#111111]">
                Contact: {selectedOrder.shippingAddress.mobileNumber}
              </p>
            </div>

            <div className="bg-white border border-[#E2D9C9] rounded-sm p-4 space-y-2 text-xs">
              <div className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#8F6D2C] text-[10px]">
                <Package className="w-3.5 h-3.5" />
                <span>Ordered Fragrances</span>
              </div>
              <div className="space-y-1.5">
                {selectedOrder.items.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${item.selectedVariant.size}-${idx}`}
                    className="flex justify-between"
                  >
                    <span className="text-[#3B352C]">
                      {item.product.name} ({item.selectedVariant.size}) × {item.quantity}
                    </span>
                    <span className="font-semibold text-[#111111] tabular-nums">
                      {storeConfig.currencySymbol}{' '}
                      {(item.selectedVariant.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-[#EFE9DD] flex justify-between font-semibold text-sm text-[#111111]">
                <span>Total Amount</span>
                <span className="tabular-nums">
                  {storeConfig.currencySymbol} {selectedOrder.total.toLocaleString()} ({selectedOrder.paymentMethod})
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
