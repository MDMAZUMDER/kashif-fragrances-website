import React, { useState } from 'react';
import {
  Users,
  Search,
  Phone,
  MapPin,
  ShoppingBag,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface AdminCustomersProps {
  onViewCustomerOrders: (customerPhone: string) => void;
}

export const AdminCustomers: React.FC<AdminCustomersProps> = ({ onViewCustomerOrders }) => {
  const { orders, storeConfig, showToast } = useStore();
  const [searchTerm, setSearchTerm] = useState('');

  // Group orders by mobile number
  const customersMap = new Map<
    string,
    {
      fullName: string;
      mobileNumber: string;
      city: string;
      province: string;
      completeAddress: string;
      orderCount: number;
      totalSpent: number;
      latestOrderDate: string;
    }
  >();

  orders.forEach((o) => {
    const phone = o.shippingAddress.mobileNumber.trim();
    if (!customersMap.has(phone)) {
      customersMap.set(phone, {
        fullName: o.shippingAddress.fullName,
        mobileNumber: phone,
        city: o.shippingAddress.city,
        province: o.shippingAddress.province,
        completeAddress: o.shippingAddress.completeAddress,
        orderCount: 1,
        totalSpent: o.total,
        latestOrderDate: o.date,
      });
    } else {
      const existing = customersMap.get(phone)!;
      existing.orderCount += 1;
      existing.totalSpent += o.total;
    }
  });

  const customerList = Array.from(customersMap.values());

  const filtered = customerList.filter((c) => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      c.fullName.toLowerCase().includes(q) ||
      c.mobileNumber.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q)
    );
  });

  const handleWhatsApp = (phone: string, name: string) => {
    let cleanPhone = phone.replace(/[\s\-()]/g, '');
    if (cleanPhone.startsWith('0')) {
      cleanPhone = '92' + cleanPhone.slice(1);
    }
    const msg = encodeURIComponent(
      `Assalam-o-Alaikum ${name}, this is ${storeConfig.brandName} Concierge. How may we assist your olfactory journey today?`
    );
    window.open(`https://wa.me/${cleanPhone}?text=${msg}`, '_blank');
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="font-serif text-2xl font-bold text-[#141414]">Registered & Guest Patrons</h1>
        <p className="text-xs text-[#7A705E] mt-0.5">
          Audited buyer profiles derived strictly from verified Pakistani shipping dispatches
        </p>
      </div>

      {/* Search */}
      <div className="bg-white border border-[#E8E4DA] rounded-2xl p-4 shadow-xs">
        <div className="relative">
          <Search className="w-4 h-4 text-[#888] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by patron name, phone number (03xx), or city..."
            className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl pl-9 pr-4 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
          />
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white border border-[#E8E4DA] rounded-2xl shadow-xs overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-xs text-[#888]">No matching customers found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#FAF8F5] text-[#7A705E] uppercase text-[10px] tracking-wider font-semibold border-b border-[#EFECE5]">
                  <th className="py-3 px-4">Patron Name</th>
                  <th className="py-3 px-4">Mobile Contact</th>
                  <th className="py-3 px-4">Primary Destination</th>
                  <th className="py-3 px-4">Orders Placed</th>
                  <th className="py-3 px-4">Lifetime Spend</th>
                  <th className="py-3 px-4">Recent Activity</th>
                  <th className="py-3 px-4 text-right">Concierge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EDE6]">
                {filtered.map((c) => (
                  <tr key={c.mobileNumber} className="hover:bg-[#FAF9F6] transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-[#121212] text-gold-300 font-serif font-bold text-xs flex items-center justify-center shrink-0">
                          {c.fullName.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-semibold text-[#141414]">{c.fullName}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[#555]">{c.mobileNumber}</td>
                    <td className="py-3.5 px-4">
                      <span className="font-medium text-[#141414]">{c.city}</span>
                      <span className="text-[10px] text-[#888] block">{c.province}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-[#141414]">{c.orderCount}</span> order(s)
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#8C6D2C]">
                      {storeConfig.currencySymbol} {c.totalSpent.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-[#666]">{c.latestOrderDate}</td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleWhatsApp(c.mobileNumber, c.fullName)}
                        className="px-2.5 py-1.5 bg-[#FAF6EE] hover:bg-emerald-600 hover:text-white text-emerald-700 border border-[#E5DEC9] text-xs font-semibold rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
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
