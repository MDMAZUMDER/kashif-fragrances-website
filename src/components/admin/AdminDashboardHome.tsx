import React from 'react';
import {
  Package,
  TrendingUp,
  ShoppingBag,
  Users,
  Clock,
  CheckCircle,
  Truck,
  AlertTriangle,
  ArrowUpRight,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Percent,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { AdminTab } from '../../types/admin';
import { Order } from '../../types';

interface AdminDashboardHomeProps {
  onNavigateTab: (tab: AdminTab, payload?: { orderId?: string; productId?: string }) => void;
}

export const AdminDashboardHome: React.FC<AdminDashboardHomeProps> = ({ onNavigateTab }) => {
  const { orders, productsList, couponsList, storeConfig } = useStore();

  // Real financial & order statistics derived strictly from orders
  const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
  const pendingOrders = orders.filter(
    (o) => o.status === 'Confirmed' || o.status === 'Processing' || o.status === 'Packed'
  );
  const shippedOrders = orders.filter((o) => o.status === 'Shipped' || o.status === 'Out for Delivery');
  const deliveredOrders = orders.filter((o) => o.status === 'Delivered');

  // Customer calculations from orders
  const uniqueCustomerPhones = new Set(orders.map((o) => o.shippingAddress.mobileNumber.trim()));
  const totalCustomersCount = uniqueCustomerPhones.size;

  // Inventory stats
  const lowStockThreshold = 10;
  let outOfStockCount = 0;
  let totalVariantsCount = 0;
  productsList.forEach((prod) => {
    prod.variants.forEach((v) => {
      totalVariantsCount++;
      if (!v.inStock) {
        outOfStockCount++;
      }
    });
  });

  // Recent 5 orders
  const recentOrders = orders.slice(0, 5);

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Processing':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Packed':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Shipped':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Out for Delivery':
        return 'bg-cyan-50 text-cyan-700 border-cyan-200';
      case 'Delivered':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#181818] via-[#222] to-[#2B2317] rounded-2xl p-6 sm:p-7 text-white border border-[#3E3524] shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#8C6D2C]/20 border border-[#8C6D2C]/40 text-[#DFC47F] text-xs font-medium tracking-wide mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#DFC47F]" />
            <span>Store Operations Hub · Pakistan Live</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#FAF7F0]">
            {storeConfig.brandName} Atelier Control
          </h1>
          <p className="text-xs sm:text-sm text-[#BFB6A4] mt-1 max-w-xl">
            Live synchronization between customer orders, nationwide courier tracking, artisanal inventory, and digital storefront.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onNavigateTab('products', { productId: 'new' })}
            className="px-4 py-2.5 bg-[#8C6D2C] hover:bg-[#A07C32] text-[#FAF8F5] text-xs font-semibold rounded-xl transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
          >
            <span>+ Add Attar</span>
          </button>
          <button
            onClick={() => onNavigateTab('orders')}
            className="px-4 py-2.5 bg-white/10 hover:bg-white/15 text-white text-xs font-medium rounded-xl border border-white/15 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>Review Orders</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {/* Total Revenue */}
        <div className="bg-white border border-[#E8E4DA] rounded-2xl p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#7A705E]">Total Revenue</span>
            <div className="w-8 h-8 rounded-xl bg-[#FAF6EE] text-[#8C6D2C] flex items-center justify-center border border-[#ECE5D6]">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-xl sm:text-2xl font-bold text-[#141414] font-serif">
              {storeConfig.currencySymbol} {totalRevenue.toLocaleString()}
            </div>
            <div className="flex items-center gap-1 text-[11px] text-[#7A705E] mt-1">
              <span>From {orders.length} lifetime orders</span>
            </div>
          </div>
        </div>

        {/* Pending Fulfillment */}
        <div className="bg-white border border-[#E8E4DA] rounded-2xl p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#7A705E]">Awaiting Dispatch</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center border border-amber-200">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-xl sm:text-2xl font-bold text-amber-700 font-serif">
              {pendingOrders.length}
            </div>
            <div className="flex items-center gap-1 text-[11px] text-[#7A705E] mt-1">
              <span>{shippedOrders.length} in transit via courier</span>
            </div>
          </div>
        </div>

        {/* Total Unique Customers */}
        <div className="bg-white border border-[#E8E4DA] rounded-2xl p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#7A705E]">Active Customers</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center border border-blue-200">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-xl sm:text-2xl font-bold text-[#141414] font-serif">
              {totalCustomersCount}
            </div>
            <div className="flex items-center gap-1 text-[11px] text-[#7A705E] mt-1">
              <span>Across Pakistani cities</span>
            </div>
          </div>
        </div>

        {/* Catalog & Inventory */}
        <div className="bg-white border border-[#E8E4DA] rounded-2xl p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#7A705E]">Catalog Health</span>
            <div className="w-8 h-8 rounded-xl bg-[#FAF6EE] text-[#8C6D2C] flex items-center justify-center border border-[#ECE5D6]">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-xl sm:text-2xl font-bold text-[#141414] font-serif">
              {productsList.length} <span className="text-xs font-sans font-normal text-[#888]">Attars</span>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-[#7A705E] mt-1">
              {outOfStockCount > 0 ? (
                <span className="text-rose-600 font-medium">
                  {outOfStockCount} variant(s) out of stock
                </span>
              ) : (
                <span className="text-emerald-600 font-medium">All variants in stock</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Matrix */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          onClick={() => onNavigateTab('orders')}
          className="p-3.5 bg-[#FAF9F5] hover:bg-[#F3EFE7] border border-[#E4DEC9] rounded-xl text-left transition-colors flex items-center justify-between cursor-pointer group"
        >
          <div>
            <span className="text-xs font-semibold text-[#141414] block">All Orders</span>
            <span className="text-[11px] text-[#7A705E]">{orders.length} total orders</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#8C6D2C] group-hover:translate-x-0.5 transition-transform" />
        </button>

        <button
          onClick={() => onNavigateTab('inventory')}
          className="p-3.5 bg-[#FAF9F5] hover:bg-[#F3EFE7] border border-[#E4DEC9] rounded-xl text-left transition-colors flex items-center justify-between cursor-pointer group"
        >
          <div>
            <span className="text-xs font-semibold text-[#141414] block">Inventory</span>
            <span className="text-[11px] text-[#7A705E]">{totalVariantsCount} SKUs tracked</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#8C6D2C] group-hover:translate-x-0.5 transition-transform" />
        </button>

        <button
          onClick={() => onNavigateTab('reviews')}
          className="p-3.5 bg-[#FAF9F5] hover:bg-[#F3EFE7] border border-[#E4DEC9] rounded-xl text-left transition-colors flex items-center justify-between cursor-pointer group"
        >
          <div>
            <span className="text-xs font-semibold text-[#141414] block">Reviews</span>
            <span className="text-[11px] text-[#7A705E]">
              {productsList.reduce((acc, p) => acc + (p.reviews?.length || 0), 0)} client reviews
            </span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#8C6D2C] group-hover:translate-x-0.5 transition-transform" />
        </button>

        <button
          onClick={() => onNavigateTab('coupons')}
          className="p-3.5 bg-[#FAF9F5] hover:bg-[#F3EFE7] border border-[#E4DEC9] rounded-xl text-left transition-colors flex items-center justify-between cursor-pointer group"
        >
          <div>
            <span className="text-xs font-semibold text-[#141414] block">Discounts</span>
            <span className="text-[11px] text-[#7A705E]">{couponsList.length} active promo codes</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#8C6D2C] group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Recent Orders Section */}
      <div className="bg-white border border-[#E8E4DA] rounded-2xl shadow-xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-[#EFECE5] flex items-center justify-between">
          <div>
            <h2 className="font-serif text-lg font-bold text-[#141414]">Recent Customer Orders</h2>
            <p className="text-xs text-[#7A705E] mt-0.5">
              Real-time dispatches from storefront checkout
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('orders')}
            className="text-xs font-semibold text-[#8C6D2C] hover:text-[#5E4717] transition-colors flex items-center gap-1 cursor-pointer"
          >
            <span>View All ({orders.length})</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {recentOrders.length === 0 ? (
          <div className="p-10 text-center text-xs text-[#888]">No orders recorded yet.</div>
        ) : (
          <div className="divide-y divide-[#F0EDE6] overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#FAF8F5] text-[#7A705E] uppercase text-[10px] tracking-wider font-semibold">
                  <th className="py-3 px-4">Order ID & Date</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Destination</th>
                  <th className="py-3 px-4">Items</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EDE6]">
                {recentOrders.map((ord) => (
                  <tr key={ord.orderId} className="hover:bg-[#FAF9F6] transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[#141414] font-mono">{ord.orderId}</div>
                      <div className="text-[11px] text-[#7A705E] mt-0.5">{ord.date}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-[#141414]">{ord.shippingAddress.fullName}</div>
                      <div className="text-[11px] text-[#7A705E] font-mono">
                        {ord.shippingAddress.mobileNumber}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="text-[#141414]">
                        {ord.shippingAddress.city}, {ord.shippingAddress.province}
                      </div>
                      <div className="text-[11px] text-[#888] truncate max-w-[150px]">
                        {ord.shippingAddress.area || ord.shippingAddress.completeAddress}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-[#555]">
                      {ord.items.reduce((s, it) => s + it.quantity, 0)} vial(s)
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#141414]">
                      {storeConfig.currencySymbol} {ord.total.toLocaleString()}
                      <div className="text-[10px] text-[#888] font-normal">{ord.paymentMethod}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${getStatusBadge(
                          ord.status
                        )}`}
                      >
                        {ord.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => onNavigateTab('order-detail', { orderId: ord.orderId })}
                        className="px-2.5 py-1 bg-[#FAF6EE] hover:bg-[#8C6D2C] hover:text-white text-[#8C6D2C] border border-[#E5DEC9] text-[11px] font-semibold rounded-md transition-colors cursor-pointer"
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Fast Operational Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Logistics & Courier Status */}
        <div className="bg-white border border-[#E8E4DA] rounded-2xl p-5 shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <Truck className="w-4 h-4 text-[#8C6D2C]" />
            <h3 className="font-serif text-base font-bold text-[#141414]">Logistics Configuration</h3>
          </div>
          <p className="text-xs text-[#7A705E] leading-relaxed">
            Active standard shipping fee: <strong>{storeConfig.currencySymbol} {storeConfig.standardShippingFee}</strong>.
            Free shipping unlocks above <strong>{storeConfig.currencySymbol} {storeConfig.freeShippingThreshold.toLocaleString()}</strong>.
          </p>
          <div className="mt-4 pt-4 border-t border-[#F0EDE6] flex items-center justify-between text-xs">
            <span className="text-[#666]">Dispatch partner: CallCourier & Leopards</span>
            <button
              onClick={() => onNavigateTab('settings')}
              className="font-semibold text-[#8C6D2C] hover:underline cursor-pointer"
            >
              Configure Delivery Rates
            </button>
          </div>
        </div>

        {/* Promo Codes & Marketing */}
        <div className="bg-white border border-[#E8E4DA] rounded-2xl p-5 shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <Percent className="w-4 h-4 text-[#8C6D2C]" />
            <h3 className="font-serif text-base font-bold text-[#141414]">Active Promotions</h3>
          </div>
          <div className="space-y-2">
            {couponsList.slice(0, 2).map((cp) => (
              <div
                key={cp.code}
                className="flex items-center justify-between p-2.5 bg-[#FAF9F5] border border-[#EFECE5] rounded-lg text-xs"
              >
                <div>
                  <span className="font-mono font-bold text-[#8C6D2C]">{cp.code}</span>
                  <span className="text-[#666] text-[11px] block">{cp.description}</span>
                </div>
                <span className="font-medium text-[#141414]">
                  Min {storeConfig.currencySymbol} {cp.minOrderValue.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 text-right">
            <button
              onClick={() => onNavigateTab('coupons')}
              className="text-xs font-semibold text-[#8C6D2C] hover:underline cursor-pointer"
            >
              Manage Promo Codes ({couponsList.length}) →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
