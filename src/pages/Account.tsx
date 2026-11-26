import React, { useState } from 'react';
import {
  Package,
  Heart,
  LogOut,
  ChevronRight,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Account: React.FC = () => {
  const { orders, wishlist, navigateTo, showToast, storeConfig } = useStore();

  const [customerUser, setCustomerUser] = useState<{
    name: string;
    phone: string;
    email: string;
  } | null>(() => {
    try {
      const saved = localStorage.getItem('kashif_customer_profile');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [signupName, setSignupName] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneOrEmail.trim() || !password.trim()) {
      showToast('Please enter your credentials.', 'error');
      return;
    }
    const profile = {
      name: signupName || 'Valued Customer',
      phone: phoneOrEmail.includes('@') ? storeConfig.phone : phoneOrEmail,
      email: phoneOrEmail.includes('@') ? phoneOrEmail : 'client@kashiffragrances.com',
    };
    setCustomerUser(profile);
    localStorage.setItem('kashif_customer_profile', JSON.stringify(profile));
    showToast('Signed in successfully!', 'success');
  };

  const handleLogout = () => {
    setCustomerUser(null);
    localStorage.removeItem('kashif_customer_profile');
    showToast('Logged out of session.');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F6D2C] block mb-1">
          Client Portal
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111]">
          Customer Account & Orders
        </h1>
        <p className="text-xs sm:text-sm text-[#5A5347] mt-1">
          Review your order history on this device or track active dispatches.
        </p>
      </div>

      {customerUser ? (
        <div className="space-y-6">
          {/* Profile Overview */}
          <div className="bg-white border border-[#E5DEC9] rounded-sm p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-[#111111] text-[#C5A15B] font-serif text-lg font-bold flex items-center justify-center border border-[#C5A15B]/40">
                {customerUser.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#111111]">
                  {customerUser.name}
                </h3>
                <span className="text-xs text-[#6A6050] block">
                  {customerUser.phone} · {customerUser.email}
                </span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="text-xs text-[#6A6050] hover:text-[#A02828] flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </div>

          {/* Quick Shortcuts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => navigateTo('wishlist')}
              className="text-left bg-white border border-[#E5DEC9] rounded-sm p-4 flex items-center justify-between hover:border-[#C5A15B] cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-3">
                <Heart className="w-5 h-5 text-[#8F6D2C]" />
                <div>
                  <span className="text-xs font-bold text-[#111111] block">Saved Wishlist</span>
                  <span className="text-[11px] text-[#6A6050]">{wishlist.length} fragrances saved</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#8F6D2C]" />
            </button>

            <button
              type="button"
              onClick={() => navigateTo('order-tracking')}
              className="text-left bg-white border border-[#E5DEC9] rounded-sm p-4 flex items-center justify-between hover:border-[#C5A15B] cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-3">
                <Package className="w-5 h-5 text-[#8F6D2C]" />
                <div>
                  <span className="text-xs font-bold text-[#111111] block">Live Dispatch Tracker</span>
                  <span className="text-[11px] text-[#6A6050]">Trace courier milestones</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#8F6D2C]" />
            </button>
          </div>

          {/* My Orders */}
          <div className="bg-white border border-[#E5DEC9] rounded-sm p-6 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-[#111111] border-b border-[#EFE9D8] pb-3">
              My Orders ({orders.length})
            </h3>
            {orders.length > 0 ? (
              <div className="divide-y divide-[#EFE9D8]">
                {orders.map((order) => (
                  <div key={order.orderId} className="py-4 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                      <div>
                        <span className="font-mono font-bold text-[#111111] text-sm">
                          {order.orderId}
                        </span>
                        <span className="text-[#6A6050] ml-2">Placed: {order.date}</span>
                      </div>
                      <span className="self-start sm:self-auto px-2.5 py-0.5 rounded-sm text-[11px] font-semibold bg-[#F5F0E7] text-[#8F6D2C] border border-[#C5A15B]/40">
                        {order.status}
                      </span>
                    </div>

                    <div className="text-xs text-[#5A5347]">
                      {order.items.map((it, itemIdx) => (
                        <span key={`${it.product.id}-${it.selectedVariant.size}-${itemIdx}`} className="mr-3">
                          {it.product.name} ({it.selectedVariant.size}) × {it.quantity}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="font-bold text-xs text-[#111111] tabular-nums font-mono flex items-baseline">
                        <span className="font-serif font-bold text-[#8F6D2C] mr-1">{storeConfig.currency}</span>
                        <span>{order.total.toLocaleString()} ({order.paymentMethod})</span>
                      </span>
                      <button
                        onClick={() =>
                          navigateTo('order-tracking', { orderId: order.orderId })
                        }
                        className="text-xs font-semibold text-[#8F6D2C] hover:text-[#111111] underline cursor-pointer"
                      >
                        Track Shipment →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#6A6050] py-4 text-center">No orders found on this device.</p>
            )}
          </div>
        </div>
      ) : (
        /* Optional Local Profile Sign In */
        <div className="max-w-md mx-auto bg-white border border-[#E5DEC9] rounded-sm p-6 sm:p-7 space-y-5">
          <div className="text-center space-y-1">
            <h3 className="font-serif text-xl font-semibold text-[#111111]">
              {authMode === 'login' ? 'Customer Sign In' : 'Create Local Profile'}
            </h3>
            <p className="text-xs text-[#5A5347]">
              Account creation is optional. Guest checkout is always enabled.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            {authMode === 'signup' && (
              <div>
                <label className="block font-semibold text-[#111111] mb-1.5">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  placeholder="e.g. Tariq Mehmood"
                  className="w-full p-2.5 bg-[#F5F0E7]/50 border border-[#DDD7C9] rounded-sm text-[#111111] focus:outline-none focus:border-[#C5A15B]"
                />
              </div>
            )}

            <div>
              <label className="block font-semibold text-[#111111] mb-1.5">
                Mobile Number or Email
              </label>
              <input
                type="text"
                required
                value={phoneOrEmail}
                onChange={(e) => setPhoneOrEmail(e.target.value)}
                placeholder="0300-1234567 or email@domain.com"
                className="w-full p-2.5 bg-[#F5F0E7]/50 border border-[#DDD7C9] rounded-sm text-[#111111] focus:outline-none focus:border-[#C5A15B]"
              />
            </div>

            <div>
              <label className="block font-semibold text-[#111111] mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full p-2.5 bg-[#F5F0E7]/50 border border-[#DDD7C9] rounded-sm text-[#111111] focus:outline-none focus:border-[#C5A15B]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#111111] text-[#F5F0E7] hover:bg-[#C5A15B] hover:text-[#111111] font-bold uppercase tracking-[0.16em] rounded-sm transition-colors text-xs cursor-pointer"
            >
              {authMode === 'login' ? 'Sign In' : 'Save Profile'}
            </button>
          </form>

          <div className="text-center text-xs text-[#6A6050] pt-3 border-t border-[#EFE9D8] space-y-2.5">
            <div>
              {authMode === 'login' ? (
                <span>
                  Don&apos;t have a profile?{' '}
                  <button
                    onClick={() => setAuthMode('signup')}
                    className="font-semibold text-[#8F6D2C] hover:text-[#111111] underline cursor-pointer"
                  >
                    Create one here
                  </button>
                </span>
              ) : (
                <span>
                  Already have a profile?{' '}
                  <button
                    onClick={() => setAuthMode('login')}
                    className="font-semibold text-[#8F6D2C] hover:text-[#111111] underline cursor-pointer"
                  >
                    Sign in
                  </button>
                </span>
              )}
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => navigateTo('admin')}
                className="text-[11px] text-[#8F6D2C] hover:text-[#111111] font-semibold underline cursor-pointer"
              >
                Access Atelier Management Portal (Admin Login)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
