import React, { useState } from 'react';
import {
  User,
  Package,
  Heart,
  MapPin,
  LogOut,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Account: React.FC = () => {
  const { orders, wishlist, navigateTo, showToast } = useStore();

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
      phone: phoneOrEmail.includes('@') ? '01838-024795' : phoneOrEmail,
      email: phoneOrEmail.includes('@') ? phoneOrEmail : 'client@kashiffragrances.pk',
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#141414]">
          Customer Account & Orders
        </h1>
        <p className="text-xs text-[#7A705E] mt-0.5">
          Review your order history, manage saved deliveries, or track active dispatches.
        </p>
      </div>

      {customerUser ? (
        <div className="space-y-6">
          {/* Profile Overview */}
          <div className="bg-white border border-[#E8E4DA] rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#121212] text-gold-300 font-serif text-lg font-bold flex items-center justify-center">
                {customerUser.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#141414]">
                  {customerUser.name}
                </h3>
                <span className="text-xs text-[#777] block">
                  {customerUser.phone} · {customerUser.email}
                </span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="text-xs text-[#8A7D69] hover:text-[#A02828] flex items-center gap-1.5 self-start sm:self-auto"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </div>

          {/* Quick Shortcuts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              onClick={() => navigateTo('wishlist')}
              className="bg-white border border-[#E8E4DA] rounded-lg p-4 flex items-center justify-between hover:border-gold-600 cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-3">
                <Heart className="w-5 h-5 text-gold-700" />
                <div>
                  <span className="text-xs font-bold text-[#141414] block">Saved Wishlist</span>
                  <span className="text-[11px] text-[#777]">{wishlist.length} fragrances saved</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#999]" />
            </div>

            <div
              onClick={() => navigateTo('order-tracking')}
              className="bg-white border border-[#E8E4DA] rounded-lg p-4 flex items-center justify-between hover:border-gold-600 cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-3">
                <Package className="w-5 h-5 text-gold-700" />
                <div>
                  <span className="text-xs font-bold text-[#141414] block">Live Dispatch Tracker</span>
                  <span className="text-[11px] text-[#777]">Trace courier milestones</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#999]" />
            </div>
          </div>

          {/* My Orders */}
          <div className="bg-white border border-[#E8E4DA] rounded-lg p-5 space-y-4 shadow-xs">
            <h3 className="font-serif text-base font-bold text-[#141414] border-b border-[#F0ECE2] pb-2">
              My Orders ({orders.length})
            </h3>
            {orders.length > 0 ? (
              <div className="divide-y divide-[#F2EFE8]">
                {orders.map((order) => (
                  <div key={order.orderId} className="py-4 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                      <div>
                        <span className="font-mono font-bold text-[#141414] text-sm">
                          {order.orderId}
                        </span>
                        <span className="text-[#888] ml-2">Placed: {order.date}</span>
                      </div>
                      <span className="self-start sm:self-auto px-2 py-0.5 rounded text-[11px] font-semibold bg-gold-50 text-gold-900 border border-gold-300">
                        {order.status}
                      </span>
                    </div>

                    <div className="text-xs text-[#555]">
                      {order.items.map((it, itemIdx) => (
                        <span key={`${it.product.id}-${it.selectedVariant.size}-${itemIdx}`} className="mr-3">
                          {it.product.name} ({it.selectedVariant.size}) × {it.quantity}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="font-bold text-xs text-[#111] tabular-nums font-mono flex items-baseline">
                        <span className="font-serif font-bold text-[#8C6D2C] mr-0.5">₨</span>
                        <span>{order.total.toLocaleString()} ({order.paymentMethod})</span>
                      </span>
                      <button
                        onClick={() =>
                          navigateTo('order-tracking', { orderId: order.orderId })
                        }
                        className="text-xs font-semibold text-gold-800 hover:text-black underline"
                      >
                        Track Shipment →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#888] py-4 text-center">No orders found on this device.</p>
            )}
          </div>
        </div>
      ) : (
        /* Simple Non-intrusive Login / Signup Form */
        <div className="max-w-md mx-auto bg-white border border-[#E8E4DA] rounded-lg p-6 space-y-5 shadow-xs">
          <div className="text-center space-y-1">
            <h3 className="font-serif text-xl font-bold text-[#141414]">
              {authMode === 'login' ? 'Customer Sign In' : 'Create Customer Account'}
            </h3>
            <p className="text-xs text-[#7A705E]">
              Account creation is completely optional. You can always check out as guest.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-3 text-xs">
            {authMode === 'signup' && (
              <div>
                <label className="block font-semibold text-[#333] mb-1">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  placeholder="e.g. Tariq Mehmood"
                  className="w-full p-2.5 bg-[#FAF9F6] border border-[#DDD7C9] rounded focus:outline-none focus:border-gold-600"
                />
              </div>
            )}

            <div>
              <label className="block font-semibold text-[#333] mb-1">
                Mobile Number or Email
              </label>
              <input
                type="text"
                required
                value={phoneOrEmail}
                onChange={(e) => setPhoneOrEmail(e.target.value)}
                placeholder="0300-1234567 or email@domain.pk"
                className="w-full p-2.5 bg-[#FAF9F6] border border-[#DDD7C9] rounded focus:outline-none focus:border-gold-600"
              />
            </div>

            <div>
              <label className="block font-semibold text-[#333] mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full p-2.5 bg-[#FAF9F6] border border-[#DDD7C9] rounded focus:outline-none focus:border-gold-600"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#121212] text-[#F5EED8] hover:bg-gold-700 font-bold uppercase tracking-wider rounded transition-colors text-xs"
            >
              {authMode === 'login' ? 'Sign In' : 'Register Account'}
            </button>
          </form>

          <div className="text-center text-xs text-[#777] pt-2 border-t border-[#F0ECE2] space-y-2">
            <div>
              {authMode === 'login' ? (
                <span>
                  Don&apos;t have an account?{' '}
                  <button
                    onClick={() => setAuthMode('signup')}
                    className="font-semibold text-gold-800 underline cursor-pointer"
                  >
                    Create one here
                  </button>
                </span>
              ) : (
                <span>
                  Already have an account?{' '}
                  <button
                    onClick={() => setAuthMode('login')}
                    className="font-semibold text-gold-800 underline cursor-pointer"
                  >
                    Sign in
                  </button>
                </span>
              )}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigateTo('admin')}
                className="text-[11px] text-[#8C6D2C] hover:text-[#5E4717] font-semibold underline cursor-pointer"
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
