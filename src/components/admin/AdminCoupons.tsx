import React, { useState } from 'react';
import {
  Tag,
  Plus,
  Trash2,
  CheckCircle,
  AlertCircle,
  Copy,
  Percent,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CouponRule } from '../../data/config';

export const AdminCoupons: React.FC = () => {
  const { couponsList, addCoupon, deleteCoupon, storeConfig, showToast } = useStore();

  const [isCreating, setIsCreating] = useState(false);
  const [code, setCode] = useState('');
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>('percentage');
  const [discountValue, setDiscountValue] = useState<number>(10);
  const [minOrderValue, setMinOrderValue] = useState<number>(2000);
  const [description, setDescription] = useState('');

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();

    const cleanCode = code.trim().toUpperCase();
    if (!cleanCode) {
      showToast('Coupon code is required.', 'error');
      return;
    }

    if (couponsList.some((c) => c.code === cleanCode)) {
      showToast(`Coupon code ${cleanCode} already exists.`, 'error');
      return;
    }

    const newRule: CouponRule = {
      code: cleanCode,
      discountType,
      discountValue: Number(discountValue),
      minOrderValue: Number(minOrderValue),
      description:
        description.trim() ||
        `${discountType === 'percentage' ? `${discountValue}%` : `₨ ${discountValue}`} off on orders above ₨ ${minOrderValue}`,
    };

    addCoupon(newRule);
    showToast(`Coupon "${cleanCode}" activated for storefront checkout!`, 'success');
    setIsCreating(false);
    setCode('');
    setDescription('');
  };

  const handleDelete = (couponCode: string) => {
    if (confirm(`Deactivate promo code "${couponCode}"?`)) {
      deleteCoupon(couponCode);
      showToast(`Coupon ${couponCode} deactivated.`, 'info');
    }
  };

  const handleCopyCode = (couponCode: string) => {
    navigator.clipboard.writeText(couponCode);
    showToast(`Copied code "${couponCode}" to clipboard!`, 'info');
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#141414]">Promotions & Coupon Rules</h1>
          <p className="text-xs text-[#7A705E] mt-0.5">
            Discount codes actively validated during customer cart & checkout calculation
          </p>
        </div>

        <button
          onClick={() => setIsCreating(true)}
          className="px-4 py-2.5 bg-[#8C6D2C] hover:bg-[#A07C32] text-white text-xs font-semibold rounded-xl transition-all shadow-sm flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Promo Code</span>
        </button>
      </div>

      {/* Creation Modal / Inline Drawer */}
      {isCreating && (
        <form
          onSubmit={handleCreateCoupon}
          className="bg-white border border-[#D4AF37] rounded-2xl p-5 shadow-md space-y-4 animate-in fade-in"
        >
          <div className="flex items-center justify-between border-b border-[#EFECE5] pb-3">
            <h3 className="font-serif text-base font-bold text-[#141414]">
              New Promotional Campaign
            </h3>
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="text-xs text-[#777] hover:text-[#111] cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-[#141414] block">Promo Code *</label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="e.g. JUMMAH20"
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs font-mono font-bold text-[#8C6D2C] focus:outline-none focus:border-[#8C6D2C]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-[#141414] block">Discount Type</label>
              <select
                value={discountType}
                onChange={(e) => setDiscountType(e.target.value as 'percentage' | 'fixed')}
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C] cursor-pointer"
              >
                <option value="percentage">Percentage Off (%)</option>
                <option value="fixed">Fixed PKR Off (₨)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-[#141414] block">
                Value ({discountType === 'percentage' ? '%' : '₨'})
              </label>
              <input
                type="number"
                min={1}
                required
                value={discountValue}
                onChange={(e) => setDiscountValue(Number(e.target.value))}
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-[#141414] block">Minimum Order (PKR)</label>
              <input
                type="number"
                min={0}
                required
                value={minOrderValue}
                onChange={(e) => setMinOrderValue(Number(e.target.value))}
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
              />
            </div>

            <div className="sm:col-span-2 md:col-span-4 space-y-1">
              <label className="font-semibold text-[#141414] block">Marketing Description</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. 15% discount for Eid-ul-Fitr orders above ₨ 5,000"
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-[#EFECE5]">
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="px-3.5 py-2 text-xs font-semibold text-[#555] hover:text-[#111] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#8C6D2C] hover:bg-[#A07C32] text-white text-xs font-semibold rounded-xl transition-all shadow-sm cursor-pointer"
            >
              Activate Promo Code
            </button>
          </div>
        </form>
      )}

      {/* Coupons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {couponsList.map((cp) => (
          <div
            key={cp.code}
            className="bg-white border border-[#E8E4DA] rounded-2xl p-5 shadow-xs space-y-4 hover:border-[#8C6D2C]/40 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#FAF6EE] text-[#8C6D2C] border border-[#E5DEC9] flex items-center justify-center font-bold">
                  {cp.discountType === 'percentage' ? '%' : '₨'}
                </div>
                <div>
                  <span className="font-mono font-bold text-sm text-[#141414]">{cp.code}</span>
                  <span className="text-[10px] text-emerald-700 font-semibold block">
                    Active on Storefront
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleCopyCode(cp.code)}
                  className="p-1.5 text-[#777] hover:text-[#8C6D2C] rounded-lg transition-colors cursor-pointer"
                  title="Copy code"
                >
                  <Copy className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(cp.code)}
                  className="p-1.5 text-[#777] hover:text-rose-600 rounded-lg transition-colors cursor-pointer"
                  title="Delete code"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <p className="text-xs text-[#555] leading-relaxed">{cp.description}</p>

            <div className="pt-3 border-t border-[#F0EDE6] flex items-center justify-between text-[11px] text-[#7A705E]">
              <span>
                Discount:{' '}
                <strong className="text-[#141414]">
                  {cp.discountType === 'percentage'
                    ? `${cp.discountValue}%`
                    : `${storeConfig.currencySymbol} ${cp.discountValue}`}
                </strong>
              </span>
              <span>
                Min Order:{' '}
                <strong className="text-[#141414]">
                  {storeConfig.currencySymbol} {cp.minOrderValue.toLocaleString()}
                </strong>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
