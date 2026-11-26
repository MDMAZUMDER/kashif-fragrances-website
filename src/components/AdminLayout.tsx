import React, { useState } from 'react';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Boxes,
  MessageSquare,
  Tag,
  Users,
  Settings,
  LogOut,
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  Shield,
  Bell,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AdminTab } from '../types/admin';
import { AdminDashboardHome } from './admin/AdminDashboardHome';
import { AdminOrdersList } from './admin/AdminOrdersList';
import { AdminOrderDetail } from './admin/AdminOrderDetail';
import { AdminProductsList } from './admin/AdminProductsList';
import { AdminProductForm } from './admin/AdminProductForm';
import { AdminInventory } from './admin/AdminInventory';
import { AdminReviews } from './admin/AdminReviews';
import { AdminCoupons } from './admin/AdminCoupons';
import { AdminCustomers } from './admin/AdminCustomers';
import { AdminSettings } from './admin/AdminSettings';

export const AdminLayout: React.FC = () => {
  const {
    adminUser,
    logoutAdmin,
    navigateTo,
    orders,
    productsList,
    storeConfig,
  } = useStore();

  const [currentTab, setCurrentTab] = useState<AdminTab>('dashboard');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Pending orders badge count
  const pendingOrdersCount = orders.filter(
    (o) => o.status === 'Confirmed' || o.status === 'Processing' || o.status === 'Packed'
  ).length;

  const handleTabChange = (
    tab: AdminTab,
    payload?: { orderId?: string; productId?: string }
  ) => {
    if (payload?.orderId) {
      setSelectedOrderId(payload.orderId);
      setCurrentTab('order-detail');
    } else if (payload?.productId !== undefined) {
      setSelectedProductId(payload.productId === 'new' ? null : payload.productId);
      setCurrentTab('product-edit');
    } else {
      setCurrentTab(tab);
    }
    setIsMobileSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { id: 'dashboard' as AdminTab, label: 'Dashboard', icon: LayoutDashboard },
    {
      id: 'orders' as AdminTab,
      label: 'Orders',
      icon: Package,
      badge: pendingOrdersCount > 0 ? pendingOrdersCount : undefined,
    },
    { id: 'products' as AdminTab, label: 'Attars & Catalog', icon: ShoppingBag },
    { id: 'inventory' as AdminTab, label: 'Inventory & Pricing', icon: Boxes },
    { id: 'customers' as AdminTab, label: 'Patrons & Buyers', icon: Users },
    { id: 'reviews' as AdminTab, label: 'Customer Reviews', icon: MessageSquare },
    { id: 'coupons' as AdminTab, label: 'Promo Coupons', icon: Tag },
    { id: 'settings' as AdminTab, label: 'Store Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F6F5F0] text-[#141414] flex flex-col md:flex-row antialiased">
      {/* Mobile Top Header */}
      <div className="md:hidden bg-[#141414] text-white px-4 py-3 flex items-center justify-between sticky top-0 z-40 border-b border-[#2C2C2C]">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsMobileSidebarOpen(true)}
            className="p-1.5 text-white/80 hover:text-white cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-serif font-bold text-sm tracking-wider text-[#FAF6EE]">
            {storeConfig.brandName} ATELIER
          </span>
          <span className="px-1.5 py-0.5 rounded text-[9px] bg-[#8C6D2C] text-white font-semibold">
            ADMIN
          </span>
        </div>

        <button
          onClick={() => navigateTo('home')}
          className="text-xs text-[#C9B078] hover:text-white flex items-center gap-1 cursor-pointer font-medium"
        >
          <span>Store</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Sidebar for Desktop / Mobile Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#141414] text-white flex flex-col transition-transform duration-200 ease-in-out md:static md:translate-x-0 ${
          isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="p-5 border-b border-[#262626] flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif font-bold text-lg tracking-wider text-[#FAF7F2]">
                {storeConfig.brandName}
              </span>
              <span className="px-1.5 py-0.5 text-[9px] font-bold rounded bg-[#8C6D2C] text-white tracking-widest uppercase">
                Admin
              </span>
            </div>
            <span className="font-urdu text-[11px] text-[#C9B078] block mt-0.5">
              {storeConfig.brandNameUrdu}
            </span>
          </div>

          <button
            onClick={() => setIsMobileSidebarOpen(false)}
            className="md:hidden text-white/70 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              currentTab === item.id ||
              (item.id === 'orders' && currentTab === 'order-detail') ||
              (item.id === 'products' && currentTab === 'product-edit');

            return (
              <button
                key={item.id}
                onClick={() => handleTabChange(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#8C6D2C] text-white shadow-sm'
                    : 'text-[#BBB] hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-500 text-black">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User Card & Store Link Footer */}
        <div className="p-3 border-t border-[#262626] space-y-2">
          {/* Quick link back to customer site */}
          <button
            onClick={() => navigateTo('home')}
            className="w-full flex items-center justify-between px-3 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs text-[#C9B078] hover:text-white transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Live Storefront</span>
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
          </button>

          {/* Admin Profile & Logout */}
          <div className="p-2.5 bg-[#1C1C1C] rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-full bg-[#8C6D2C] text-white font-bold text-xs flex items-center justify-center shrink-0">
                {adminUser?.avatarInitials || 'KA'}
              </div>
              <div className="truncate">
                <div className="text-xs font-semibold text-white truncate">
                  {adminUser?.name || 'Administrator'}
                </div>
                <div className="text-[10px] text-[#888] truncate">{adminUser?.role}</div>
              </div>
            </div>

            <button
              onClick={logoutAdmin}
              title="Sign Out of Admin"
              className="p-1.5 text-white/60 hover:text-rose-400 hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Backdrop for mobile */}
      {isMobileSidebarOpen && (
        <div
          onClick={() => setIsMobileSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
        {currentTab === 'dashboard' && (
          <AdminDashboardHome onNavigateTab={handleTabChange} />
        )}
        {currentTab === 'orders' && (
          <AdminOrdersList
            onSelectOrder={(id) => handleTabChange('order-detail', { orderId: id })}
          />
        )}
        {currentTab === 'order-detail' && selectedOrderId && (
          <AdminOrderDetail
            orderId={selectedOrderId}
            onBack={() => handleTabChange('orders')}
          />
        )}
        {currentTab === 'products' && (
          <AdminProductsList
            onAddProduct={() => handleTabChange('product-edit', { productId: 'new' })}
            onEditProduct={(id) => handleTabChange('product-edit', { productId: id })}
          />
        )}
        {currentTab === 'product-edit' && (
          <AdminProductForm
            productId={selectedProductId || undefined}
            onBack={() => handleTabChange('products')}
          />
        )}
        {currentTab === 'inventory' && <AdminInventory />}
        {currentTab === 'reviews' && <AdminReviews />}
        {currentTab === 'coupons' && <AdminCoupons />}
        {currentTab === 'customers' && (
          <AdminCustomers
            onViewCustomerOrders={(phone) => handleTabChange('orders')}
          />
        )}
        {currentTab === 'settings' && <AdminSettings />}
      </main>
    </div>
  );
};
