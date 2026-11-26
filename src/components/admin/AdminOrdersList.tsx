import React, { useState } from 'react';
import {
  Search,
  Filter,
  Eye,
  Truck,
  CheckCircle,
  Clock,
  ChevronDown,
  ArrowUpDown,
  Download,
  Calendar,
  AlertCircle,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Order } from '../../types';
import { AdminTab } from '../../types/admin';

interface AdminOrdersListProps {
  onSelectOrder: (orderId: string) => void;
}

export const AdminOrdersList: React.FC<AdminOrdersListProps> = ({ onSelectOrder }) => {
  const { orders, updateOrderStatus, storeConfig, showToast } = useStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [cityFilter, setCityFilter] = useState<string>('All');
  const [paymentFilter, setPaymentFilter] = useState<string>('All');

  // Extract unique cities from current orders
  const availableCities = Array.from(new Set(orders.map((o) => o.shippingAddress.city))).sort();

  // Filtered orders
  const filteredOrders = orders.filter((o) => {
    // Status
    if (statusFilter !== 'All' && o.status !== statusFilter) return false;
    // City
    if (cityFilter !== 'All' && o.shippingAddress.city !== cityFilter) return false;
    // Payment
    if (paymentFilter !== 'All' && o.paymentMethod !== paymentFilter) return false;
    // Search query: orderId, name, phone, address
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchId = o.orderId.toLowerCase().includes(q);
      const matchName = o.shippingAddress.fullName.toLowerCase().includes(q);
      const matchPhone = o.shippingAddress.mobileNumber.toLowerCase().includes(q);
      const matchTracking = o.trackingNumber?.toLowerCase().includes(q) || false;
      const matchCity = o.shippingAddress.city.toLowerCase().includes(q);
      if (!matchId && !matchName && !matchPhone && !matchTracking && !matchCity) {
        return false;
      }
    }
    return true;
  });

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

  const handleExportCSV = () => {
    if (filteredOrders.length === 0) {
      showToast('No orders to export.', 'info');
      return;
    }
    const headers = [
      'Order ID',
      'Date',
      'Customer Name',
      'Phone',
      'City',
      'Province',
      'Address',
      'Items Count',
      'Payment Method',
      'Total (PKR)',
      'Status',
      'Tracking Number',
      'Courier',
    ];
    const rows = filteredOrders.map((o) => [
      o.orderId,
      `"${o.date}"`,
      `"${o.shippingAddress.fullName}"`,
      `"${o.shippingAddress.mobileNumber}"`,
      `"${o.shippingAddress.city}"`,
      `"${o.shippingAddress.province}"`,
      `"${(o.shippingAddress.completeAddress || '').replace(/"/g, '""')}"`,
      o.items.reduce((s, it) => s + it.quantity, 0),
      o.paymentMethod,
      o.total,
      o.status,
      o.trackingNumber || '',
      o.courierName || '',
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `kashif_orders_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Orders exported to CSV.', 'success');
  };

  return (
    <div className="space-y-5">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#141414]">Customer Orders</h1>
          <p className="text-xs text-[#7A705E] mt-0.5">
            Manage dispatch statuses, track courier shipments, and process client packages
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 bg-white hover:bg-[#FAF9F5] border border-[#DDD7C9] text-xs font-semibold text-[#141414] rounded-xl transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#8C6D2C]" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white border border-[#E8E4DA] rounded-2xl p-4 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Input */}
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-[#888] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by Order ID, Customer name, 03xx phone, city, or tracking..."
              className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl pl-9 pr-4 py-2 text-xs text-[#141414] placeholder-[#888] focus:bg-white focus:outline-none focus:border-[#8C6D2C]"
            />
          </div>

          {/* Quick Select Status Dropdown */}
          <div className="flex items-center gap-2 flex-wrap">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C] cursor-pointer"
            >
              <option value="All">All Statuses ({orders.length})</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Processing">Processing</option>
              <option value="Packed">Packed</option>
              <option value="Shipped">Shipped</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
            </select>

            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C] cursor-pointer"
            >
              <option value="All">All Cities</option>
              {availableCities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C] cursor-pointer"
            >
              <option value="All">All Payments</option>
              <option value="COD">Cash on Delivery (COD)</option>
              <option value="ONLINE_TRANSFER">Online / Raast</option>
            </select>

            {(statusFilter !== 'All' ||
              cityFilter !== 'All' ||
              paymentFilter !== 'All' ||
              searchTerm.trim()) && (
              <button
                onClick={() => {
                  setStatusFilter('All');
                  setCityFilter('All');
                  setPaymentFilter('All');
                  setSearchTerm('');
                }}
                className="px-2.5 py-1.5 text-xs text-[#8C6D2C] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white border border-[#E8E4DA] rounded-2xl shadow-xs overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <AlertCircle className="w-8 h-8 text-[#AAA] mx-auto" />
            <h3 className="font-semibold text-sm text-[#141414]">No matching orders found</h3>
            <p className="text-xs text-[#7A705E]">
              Try adjusting your search criteria or clearing filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#FAF8F5] text-[#7A705E] uppercase text-[10px] tracking-wider font-semibold border-b border-[#EFECE5]">
                  <th className="py-3 px-4">Order ID</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Customer Info</th>
                  <th className="py-3 px-4">Delivery City</th>
                  <th className="py-3 px-4">Items</th>
                  <th className="py-3 px-4">Total</th>
                  <th className="py-3 px-4">Payment</th>
                  <th className="py-3 px-4">Fulfillment Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EDE6]">
                {filteredOrders.map((ord) => (
                  <tr key={ord.orderId} className="hover:bg-[#FAF9F6] transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#141414]">
                      {ord.orderId}
                      {ord.trackingNumber && (
                        <div className="text-[10px] text-[#7A705E] font-normal font-sans">
                          AWB: {ord.trackingNumber}
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-[#666] whitespace-nowrap">{ord.date}</td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[#141414]">
                        {ord.shippingAddress.fullName}
                      </div>
                      <div className="text-[11px] text-[#7A705E] font-mono">
                        {ord.shippingAddress.mobileNumber}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-[#141414]">{ord.shippingAddress.city}</div>
                      <div className="text-[10px] text-[#888]">{ord.shippingAddress.province}</div>
                    </td>
                    <td className="py-3.5 px-4 text-[#555]">
                      <span className="font-medium text-[#141414]">
                        {ord.items.reduce((acc, it) => acc + it.quantity, 0)} vial(s)
                      </span>
                      <div className="text-[10px] text-[#888] truncate max-w-[140px]">
                        {ord.items.map((it) => it.product.name).join(', ')}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#141414] whitespace-nowrap">
                      {storeConfig.currencySymbol} {ord.total.toLocaleString()}
                      {ord.discount > 0 && (
                        <div className="text-[10px] text-emerald-600 font-normal">
                          -₨ {ord.discount} off
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                          ord.paymentMethod === 'COD'
                            ? 'bg-amber-100/70 text-amber-800'
                            : 'bg-emerald-100/70 text-emerald-800'
                        }`}
                      >
                        {ord.paymentMethod === 'COD' ? 'Cash on Delivery' : 'Raast / Online'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${getStatusBadge(
                          ord.status
                        )}`}
                      >
                        {ord.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => onSelectOrder(ord.orderId)}
                        className="px-3 py-1.5 bg-[#FAF6EE] hover:bg-[#8C6D2C] hover:text-white text-[#8C6D2C] border border-[#E5DEC9] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                      >
                        View & Update
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
