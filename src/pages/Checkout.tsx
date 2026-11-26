import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Lock,
  Phone,
  User,
  MapPin,
  Building2,
  ShoppingBag,
  Banknote,
  CreditCard,
  Check,
  Copy,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  PROVINCES_OF_PAKISTAN,
  CITIES_BY_PROVINCE,
} from '../data/config';
import { PaymentMethod } from '../types';

export const Checkout: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    deliveryFee,
    cartDiscount,
    cartTotal,
    appliedCoupon,
    createOrder,
    navigateTo,
    showToast,
  } = useStore();

  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);

  // Form states
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [province, setProvince] = useState(PROVINCES_OF_PAKISTAN[0]);
  const [city, setCity] = useState(CITIES_BY_PROVINCE[PROVINCES_OF_PAKISTAN[0]]?.[0] || 'Lahore');
  const [customCity, setCustomCity] = useState('');
  const [area, setArea] = useState('');
  const [completeAddress, setCompleteAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('COD');

  const [copiedRaast, setCopiedRaast] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableCities = CITIES_BY_PROVINCE[province] || [];

  const handleProvinceChange = (newProvince: string) => {
    setProvince(newProvince);
    const newCities = CITIES_BY_PROVINCE[newProvince] || [];
    setCity(newCities.length > 0 ? newCities[0] : 'Other');
    setCustomCity('');
  };

  const handleCitySelect = (selectedCity: string) => {
    setCity(selectedCity);
    if (selectedCity !== 'Other') {
      setCustomCity('');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#F5F2EB] flex items-center justify-center text-[#8C6D2C] mx-auto mb-4 border border-[#E8E2D2]">
          <ShoppingBag className="w-7 h-7 stroke-[1.4]" />
        </div>
        <h2 className="text-xl font-bold text-[#141414] tracking-tight">Your bag is empty</h2>
        <button
          onClick={() => navigateTo('shop')}
          className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 bg-[#121212] hover:bg-[#8C6D2C] text-[#F3ECD8] text-xs font-semibold rounded-xl transition-all cursor-pointer shadow-xs"
        >
          <span>Explore Fragrances</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  // Validate Step 1
  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) newErrors.fullName = 'Full Name is required';

    let cleanPhone = mobileNumber.replace(/[\s\-()]/g, '');
    if (cleanPhone.startsWith('+92')) cleanPhone = '0' + cleanPhone.slice(3);
    else if (cleanPhone.startsWith('92')) cleanPhone = '0' + cleanPhone.slice(2);
    else if (cleanPhone.startsWith('3')) cleanPhone = '0' + cleanPhone;

    const phoneRegex = /^03[0-9]{9}$/;
    if (!cleanPhone) {
      newErrors.mobileNumber = 'Mobile number is required';
    } else if (!phoneRegex.test(cleanPhone)) {
      newErrors.mobileNumber = 'Enter a valid 11-digit mobile number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Validate Step 2
  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    if (city === 'Other' && !customCity.trim()) {
      newErrors.city = 'City name is required';
    }
    if (!area.trim()) {
      newErrors.area = 'Area is required';
    }
    if (!completeAddress.trim()) {
      newErrors.completeAddress = 'Street address is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextFromStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep1()) {
      setCurrentStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextFromStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep2()) {
      setCurrentStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCopyRaast = () => {
    navigator.clipboard.writeText('01838024795');
    setCopiedRaast(true);
    showToast('Copied: 01838024795', 'info');
    setTimeout(() => setCopiedRaast(false), 2000);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep1()) {
      setCurrentStep(1);
      return;
    }
    if (!validateStep2()) {
      setCurrentStep(2);
      return;
    }

    setIsSubmitting(true);
    const resolvedCity = city === 'Other' ? customCity.trim() || 'Pakistan' : city;

    try {
      const order = createOrder({
        shippingAddress: {
          fullName: fullName.trim(),
          mobileNumber: mobileNumber.trim(),
          province,
          city: resolvedCity,
          area: area.trim(),
          completeAddress: completeAddress.trim(),
        },
        paymentMethod,
      });

      showToast('Order confirmed!', 'success');
      navigateTo('order-confirmation', { orderId: order.orderId });
    } catch {
      showToast('Failed to place order. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-24">
      {/* Sleek Segmented Step Controller */}
      <div className="mb-6 bg-[#F6F3EC] p-1.5 rounded-2xl border border-[#E7DFCF] grid grid-cols-3 gap-1 shadow-xs">
        <button
          type="button"
          onClick={() => setCurrentStep(1)}
          className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            currentStep === 1
              ? 'bg-[#141414] text-[#F5EED8] shadow-sm'
              : currentStep > 1
              ? 'bg-white text-emerald-800 border border-emerald-200/80 shadow-xs'
              : 'text-[#888] hover:text-[#333]'
          }`}
        >
          <span
            className={`w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center ${
              currentStep === 1
                ? 'bg-[#8C6D2C] text-white'
                : currentStep > 1
                ? 'bg-emerald-600 text-white'
                : 'bg-[#DDD5C7] text-[#666]'
            }`}
          >
            {currentStep > 1 ? '✓' : '1'}
          </span>
          <span className="truncate">Contact</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (validateStep1()) setCurrentStep(2);
          }}
          className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            currentStep === 2
              ? 'bg-[#141414] text-[#F5EED8] shadow-sm'
              : currentStep > 2
              ? 'bg-white text-emerald-800 border border-emerald-200/80 shadow-xs'
              : 'text-[#888] hover:text-[#333]'
          }`}
        >
          <span
            className={`w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center ${
              currentStep === 2
                ? 'bg-[#8C6D2C] text-white'
                : currentStep > 2
                ? 'bg-emerald-600 text-white'
                : 'bg-[#DDD5C7] text-[#666]'
            }`}
          >
            {currentStep > 2 ? '✓' : '2'}
          </span>
          <span className="truncate">Address</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (validateStep1() && validateStep2()) setCurrentStep(3);
          }}
          className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            currentStep === 3
              ? 'bg-[#141414] text-[#F5EED8] shadow-sm'
              : 'text-[#888] hover:text-[#333]'
          }`}
        >
          <span
            className={`w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center ${
              currentStep === 3 ? 'bg-[#8C6D2C] text-white' : 'bg-[#DDD5C7] text-[#666]'
            }`}
          >
            3
          </span>
          <span className="truncate">Payment</span>
        </button>
      </div>

      {/* Main Container: Form (7 col) + Cart Summary (5 col) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Step Form Box */}
        <div className="lg:col-span-7">
          {/* STEP 1: Contact */}
          {currentStep === 1 && (
            <div className="bg-white border border-[#E8E2D2] rounded-3xl p-6 sm:p-7 space-y-5 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-[#F0EAE0]">
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#141414]">
                  Contact Information
                </h2>
                <span className="text-[11px] font-bold text-[#8C6D2C] bg-[#FAF5EB] px-2.5 py-0.5 rounded-full border border-[#E9DDC2]">
                  Step 1 / 3
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#141414] mb-1.5">
                    Full Name <span className="text-[#A02828]">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#A89F91] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Tariq Mehmood"
                      className={`w-full pl-10 pr-3.5 py-3 text-xs bg-[#FAF9F6] border rounded-2xl transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#141414]/10 ${
                        errors.fullName ? 'border-[#A02828]' : 'border-[#D9D3C7]'
                      }`}
                    />
                  </div>
                  {errors.fullName && (
                    <p className="text-[11px] text-[#A02828] font-medium mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#141414] mb-1.5">
                    Mobile Number <span className="text-[#A02828]">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#A89F91] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="tel"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="0300 1234567"
                      className={`w-full pl-10 pr-3.5 py-3 text-xs bg-[#FAF9F6] border rounded-2xl transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#141414]/10 ${
                        errors.mobileNumber ? 'border-[#A02828]' : 'border-[#D9D3C7]'
                      }`}
                    />
                  </div>
                  {errors.mobileNumber && (
                    <p className="text-[11px] text-[#A02828] font-medium mt-1">{errors.mobileNumber}</p>
                  )}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleNextFromStep1}
                  className="w-full py-3.5 bg-[#141414] hover:bg-[#8C6D2C] active:scale-[0.99] text-[#F5EED8] text-xs font-bold uppercase tracking-wider rounded-2xl transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  <span>Continue to Address</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Shipping Address */}
          {currentStep === 2 && (
            <div className="bg-white border border-[#E8E2D2] rounded-3xl p-6 sm:p-7 space-y-5 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-[#F0EAE0]">
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#141414]">
                  Shipping Address
                </h2>
                <span className="text-[11px] font-bold text-[#8C6D2C] bg-[#FAF5EB] px-2.5 py-0.5 rounded-full border border-[#E9DDC2]">
                  Step 2 / 3
                </span>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#141414] mb-1.5">
                      Province <span className="text-[#A02828]">*</span>
                    </label>
                    <select
                      value={province}
                      onChange={(e) => handleProvinceChange(e.target.value)}
                      className="w-full py-3 px-3 text-xs bg-[#FAF9F6] border border-[#D9D3C7] rounded-2xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#141414]/10"
                    >
                      {PROVINCES_OF_PAKISTAN.map((prov) => (
                        <option key={prov} value={prov}>
                          {prov}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#141414] mb-1.5">
                      City <span className="text-[#A02828]">*</span>
                    </label>
                    <select
                      value={city}
                      onChange={(e) => handleCitySelect(e.target.value)}
                      className="w-full py-3 px-3 text-xs bg-[#FAF9F6] border border-[#D9D3C7] rounded-2xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#141414]/10"
                    >
                      {availableCities.map((ct) => (
                        <option key={ct} value={ct}>
                          {ct}
                        </option>
                      ))}
                      <option value="Other">Other City / Town</option>
                    </select>
                  </div>
                </div>

                {city === 'Other' && (
                  <div>
                    <label className="block text-xs font-semibold text-[#141414] mb-1.5">
                      Enter City / Town Name <span className="text-[#A02828]">*</span>
                    </label>
                    <input
                      type="text"
                      value={customCity}
                      onChange={(e) => setCustomCity(e.target.value)}
                      placeholder="e.g. Wah Cantt / Chakwal"
                      className={`w-full py-3 px-3.5 text-xs bg-[#FAF9F6] border rounded-2xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#141414]/10 ${
                        errors.city ? 'border-[#A02828]' : 'border-[#D9D3C7]'
                      }`}
                    />
                    {errors.city && <p className="text-[11px] text-[#A02828] font-medium mt-1">{errors.city}</p>}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#141414] mb-1.5">
                    Area / Sector <span className="text-[#A02828]">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-[#A89F91] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="e.g. DHA Phase 5 / Gulberg III"
                      className={`w-full pl-10 pr-3.5 py-3 text-xs bg-[#FAF9F6] border rounded-2xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#141414]/10 ${
                        errors.area ? 'border-[#A02828]' : 'border-[#D9D3C7]'
                      }`}
                    />
                  </div>
                  {errors.area && <p className="text-[11px] text-[#A02828] font-medium mt-1">{errors.area}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#141414] mb-1.5">
                    Street Address & House No. <span className="text-[#A02828]">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#A89F91] absolute left-3.5 top-3.5 pointer-events-none" />
                    <textarea
                      rows={2}
                      value={completeAddress}
                      onChange={(e) => setCompleteAddress(e.target.value)}
                      placeholder="e.g. House # 42-B, Street 14"
                      className={`w-full pl-10 pr-3.5 py-3 text-xs bg-[#FAF9F6] border rounded-2xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#141414]/10 ${
                        errors.completeAddress ? 'border-[#A02828]' : 'border-[#D9D3C7]'
                      }`}
                    />
                  </div>
                  {errors.completeAddress && (
                    <p className="text-[11px] text-[#A02828] font-medium mt-1">{errors.completeAddress}</p>
                  )}
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="px-4 py-3.5 border border-[#D9D3C7] hover:bg-[#F6F3EC] text-[#141414] text-xs font-bold rounded-2xl transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextFromStep2}
                  className="flex-1 py-3.5 bg-[#141414] hover:bg-[#8C6D2C] active:scale-[0.99] text-[#F5EED8] text-xs font-bold uppercase tracking-wider rounded-2xl transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Payment Method */}
          {currentStep === 3 && (
            <div className="bg-white border border-[#E8E2D2] rounded-3xl p-6 sm:p-7 space-y-5 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-[#F0EAE0]">
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#141414]">
                  Payment Method
                </h2>
                <span className="text-[11px] font-bold text-[#8C6D2C] bg-[#FAF5EB] px-2.5 py-0.5 rounded-full border border-[#E9DDC2]">
                  Step 3 / 3
                </span>
              </div>

              {/* Delivery Destination Mini Tag */}
              <div className="bg-[#FAF8F5] border border-[#E8E2D4] rounded-2xl p-3 flex items-center justify-between text-xs">
                <div className="min-w-0 pr-2">
                  <span className="text-[10px] text-[#8C6D2C] font-bold uppercase tracking-wider block">Deliver To</span>
                  <span className="font-semibold text-[#141414] truncate block">
                    {fullName} · {city === 'Other' ? customCity : city}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="text-[11px] font-semibold text-[#8C6D2C] hover:underline cursor-pointer shrink-0"
                >
                  Edit
                </button>
              </div>

              <div className="space-y-3">
                {/* COD Option */}
                <label
                  className={`flex items-center justify-between p-4 border rounded-2xl cursor-pointer transition-all ${
                    paymentMethod === 'COD'
                      ? 'border-[#141414] bg-[#FDFBF7] ring-1 ring-[#141414] shadow-xs'
                      : 'border-[#E0DCD3] bg-white hover:border-[#BBB]'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="COD"
                      checked={paymentMethod === 'COD'}
                      onChange={() => setPaymentMethod('COD')}
                      className="w-4 h-4 accent-[#121212]"
                    />
                    <div className="flex items-center gap-2.5 font-bold text-xs text-[#141414]">
                      <div className="w-7 h-7 rounded-xl bg-[#FAF5EB] border border-[#DFC47F]/40 flex items-center justify-center text-[#8C6D2C]">
                        <Banknote className="w-4 h-4" />
                      </div>
                      <span>Cash on Delivery (COD)</span>
                    </div>
                  </div>
                  <span className="text-[10px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">
                    Pay on Delivery
                  </span>
                </label>

                {/* Online Transfer Option */}
                <label
                  className={`flex flex-col p-4 border rounded-2xl cursor-pointer transition-all ${
                    paymentMethod === 'ONLINE_TRANSFER'
                      ? 'border-[#141414] bg-[#FDFBF7] ring-1 ring-[#141414] shadow-xs'
                      : 'border-[#E0DCD3] bg-white hover:border-[#BBB]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3.5">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="ONLINE_TRANSFER"
                        checked={paymentMethod === 'ONLINE_TRANSFER'}
                        onChange={() => setPaymentMethod('ONLINE_TRANSFER')}
                        className="w-4 h-4 accent-[#121212]"
                      />
                      <div className="flex items-center gap-2.5 font-bold text-xs text-[#141414]">
                        <div className="w-7 h-7 rounded-xl bg-[#FAF5EB] border border-[#DFC47F]/40 flex items-center justify-center text-[#8C6D2C]">
                          <CreditCard className="w-4 h-4" />
                        </div>
                        <span>Online Transfer / Raast</span>
                      </div>
                    </div>
                  </div>

                  {paymentMethod === 'ONLINE_TRANSFER' && (
                    <div className="mt-3 pt-3 border-t border-[#EAE4D8]">
                      <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-[#EDE8DE]">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-[#7A705E]">Raast / Account:</span>
                          <span className="font-mono text-xs font-bold text-[#141414]">01838024795</span>
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyRaast}
                          className="px-2.5 py-1 text-[10px] font-bold bg-[#FAF8F5] border border-[#DDD7CB] hover:bg-[#F2ECE1] rounded-lg text-[#141414] flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          {copiedRaast ? <Check className="w-3 h-3 text-emerald-700" /> : <Copy className="w-3 h-3 text-[#777]" />}
                          <span>{copiedRaast ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </label>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-4 py-3.5 border border-[#D9D3C7] hover:bg-[#F6F3EC] text-[#141414] text-xs font-bold rounded-2xl transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting}
                  className="flex-1 py-3.5 bg-[#121212] hover:bg-[#8C6D2C] active:scale-[0.99] text-[#F5EED8] font-bold text-xs uppercase tracking-wider rounded-2xl transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer disabled:opacity-70"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>
                    {isSubmitting
                      ? 'Confirming...'
                      : `Place Order · ₨ ${cartTotal.toLocaleString()}`}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary (Luxury Modern Card) */}
        <div className="lg:col-span-5 bg-gradient-to-b from-white to-[#FDFBF7] border border-[#E7DFCF] rounded-3xl p-5 sm:p-6 shadow-sm sticky top-20">
          {/* Header */}
          <div className="flex items-center justify-between pb-3.5 border-b border-[#F0EAE0]">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#8C6D2C]" />
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#141414]">
                Order Summary
              </h3>
            </div>
            <span className="text-[11px] font-bold text-[#8C6D2C] bg-[#FAF3E3] px-2.5 py-1 rounded-full border border-[#E8DAB7]">
              {cart.reduce((s, i) => s + i.quantity, 0)} Items
            </span>
          </div>

          {/* Mini Items List */}
          <div className="max-h-60 overflow-y-auto divide-y divide-[#F4EFE6] pr-1 py-1">
            {cart.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.selectedVariant.size}-${idx}`}
                className="py-3 flex items-center justify-between gap-3 text-xs group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-12 h-12 object-cover rounded-xl bg-[#EDE8DE] shrink-0 border border-[#E0D7C6] shadow-xs group-hover:scale-105 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#141414] text-[#F5EED8] text-[9px] font-bold flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-[#141414] truncate text-xs">
                      {item.product.name}
                    </p>
                    <span className="text-[11px] text-[#8C6D2C] font-medium block mt-0.5">
                      {item.selectedVariant.size}
                    </span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="font-mono tabular-nums font-bold text-[#141414] text-xs">
                    ₨ {(item.selectedVariant.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Breakdown Card */}
          <div className="bg-[#FAF8F5] border border-[#ECE5D8] rounded-2xl p-3.5 space-y-2.5 text-xs text-[#555]">
            <div className="flex justify-between items-center">
              <span>Subtotal</span>
              <span className="text-[#141414] font-semibold font-mono">
                ₨ {cartSubtotal.toLocaleString()}
              </span>
            </div>

            {cartDiscount > 0 && (
              <div className="flex justify-between items-center text-emerald-700 font-semibold">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                  <span>Discount {appliedCoupon ? `(${appliedCoupon.code})` : ''}</span>
                </span>
                <span className="font-mono">-₨ {cartDiscount.toLocaleString()}</span>
              </div>
            )}

            <div className="flex justify-between items-center">
              <span>Nationwide Delivery</span>
              <span className="font-mono">
                {deliveryFee === 0 ? (
                  <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60 text-[10px]">
                    FREE
                  </span>
                ) : (
                  <span className="text-[#141414] font-semibold">₨ {deliveryFee.toLocaleString()}</span>
                )}
              </span>
            </div>
          </div>

          {/* Total Highlight Banner */}
          <div className="bg-[#141414] text-[#F5EED8] rounded-2xl p-4 flex items-center justify-between shadow-sm">
            <div>
              <span className="text-[10px] text-[#A89F91] uppercase tracking-wider block font-medium">
                Total Payable
              </span>
              <span className="text-[11px] text-[#C7B58C] font-semibold">All taxes & duties incl.</span>
            </div>
            <div className="text-right">
              <span className="font-mono text-xl font-bold tracking-tight text-white flex items-baseline justify-end gap-1">
                <span className="text-xs font-serif text-[#C7B58C]">₨</span>
                <span>{cartTotal.toLocaleString()}</span>
              </span>
            </div>
          </div>

          {/* Trust Guarantees */}
          <div className="pt-2 flex items-center justify-around text-[10px] text-[#8C6D2C] font-semibold">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> 100% Pure Attar
            </span>
            <span className="text-[#D9D3C7]">•</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Secure Checkout
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
