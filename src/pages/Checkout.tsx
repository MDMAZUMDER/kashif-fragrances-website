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
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  PROVINCES_OF_PAKISTAN,
  CITIES_BY_PROVINCE,
} from '../data/config';
import { PaymentMethod } from '../types';
import { getResponsiveImageProps } from '../utils/images';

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
    storeConfig,
  } = useStore();

  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);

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
        <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-[#8F6D2C] mx-auto mb-4 border border-[#E2D9C9]">
          <ShoppingBag className="w-7 h-7 stroke-[1.4]" />
        </div>
        <h1 className="font-serif text-2xl font-semibold text-[#111111]">Your bag is empty</h1>
        <a
          href="/shop"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('shop');
          }}
          className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 bg-[#111111] hover:bg-[#C5A15B] hover:text-[#111111] text-[#F5F0E7] text-xs font-semibold uppercase tracking-wider rounded-xs transition-colors cursor-pointer"
        >
          <span>Explore Fragrances</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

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
      newErrors.mobileNumber = 'Enter a valid 11-digit Pakistani mobile number (03XXXXXXXXX)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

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

  const handleNextFromStep1 = () => {
    if (validateStep1()) {
      setCurrentStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextFromStep2 = () => {
    if (validateStep2()) {
      setCurrentStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCopyRaast = () => {
    const cleanNum = storeConfig.whatsappNumber.replace(/^880/, '0');
    navigator.clipboard.writeText(cleanNum);
    setCopiedRaast(true);
    showToast(`Copied: ${cleanNum}`, 'info');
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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 pb-24 sm:pb-16">
      <div className="mb-6">
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8F6D2C] block">
          Guest Checkout
        </span>
        <h1 className="font-serif text-3xl font-semibold text-[#111111] mt-0.5">
          Complete Your Order
        </h1>
      </div>

      {/* Step Controller */}
      <div className="mb-6 bg-white p-1.5 rounded-sm border border-[#E2D9C9] grid grid-cols-3 gap-1.5">
        <button
          type="button"
          onClick={() => setCurrentStep(1)}
          className={`py-2.5 px-3 rounded-xs text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
            currentStep === 1
              ? 'bg-[#111111] text-[#F5F0E7]'
              : currentStep > 1
              ? 'bg-[#FAF7F2] text-emerald-800 border border-emerald-200'
              : 'text-[#6B6254]'
          }`}
        >
          <span>{currentStep > 1 ? '✓' : '1.'}</span>
          <span>Contact</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (validateStep1()) setCurrentStep(2);
          }}
          className={`py-2.5 px-3 rounded-xs text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
            currentStep === 2
              ? 'bg-[#111111] text-[#F5F0E7]'
              : currentStep > 2
              ? 'bg-[#FAF7F2] text-emerald-800 border border-emerald-200'
              : 'text-[#6B6254]'
          }`}
        >
          <span>{currentStep > 2 ? '✓' : '2.'}</span>
          <span>Address</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (validateStep1() && validateStep2()) setCurrentStep(3);
          }}
          className={`py-2.5 px-3 rounded-xs text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
            currentStep === 3 ? 'bg-[#111111] text-[#F5F0E7]' : 'text-[#6B6254]'
          }`}
        >
          <span>3.</span>
          <span>Payment</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          {currentStep === 1 && (
            <div className="bg-white border border-[#E2D9C9] rounded-sm p-6 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-[#EFE9DD]">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#111111]">
                  Contact Information
                </h2>
                <span className="text-[11px] font-semibold text-[#8F6D2C]">Step 1 of 3</span>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="checkout-fullname" className="block text-xs font-semibold text-[#111111] mb-1.5">
                    Full Name <span className="text-[#8B2626]">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#8A8172] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                    <input
                      id="checkout-fullname"
                      type="text"
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Tariq Mehmood"
                      className={`w-full pl-10 pr-3.5 py-3 text-xs bg-[#FAF7F2] border rounded-xs focus:bg-white focus:outline-none focus:border-[#111111] ${
                        errors.fullName ? 'border-[#8B2626]' : 'border-[#D4CBB8]'
                      }`}
                    />
                  </div>
                  {errors.fullName && (
                    <p className="text-[11px] text-[#8B2626] font-medium mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-mobile" className="block text-xs font-semibold text-[#111111] mb-1.5">
                    Mobile Number <span className="text-[#8B2626]">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#8A8172] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                    <input
                      id="checkout-mobile"
                      type="tel"
                      autoComplete="tel"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="0300 1234567"
                      className={`w-full pl-10 pr-3.5 py-3 text-xs bg-[#FAF7F2] border rounded-xs focus:bg-white focus:outline-none focus:border-[#111111] ${
                        errors.mobileNumber ? 'border-[#8B2626]' : 'border-[#D4CBB8]'
                      }`}
                    />
                  </div>
                  {errors.mobileNumber && (
                    <p className="text-[11px] text-[#8B2626] font-medium mt-1">{errors.mobileNumber}</p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleNextFromStep1}
                className="w-full min-h-[44px] py-3.5 bg-[#111111] hover:bg-[#C5A15B] hover:text-[#111111] text-[#F5F0E7] text-xs font-semibold uppercase tracking-[0.14em] rounded-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Continue to Address</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {currentStep === 2 && (
            <div className="bg-white border border-[#E2D9C9] rounded-sm p-6 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-[#EFE9DD]">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#111111]">
                  Shipping Address
                </h2>
                <span className="text-[11px] font-semibold text-[#8F6D2C]">Step 2 of 3</span>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="checkout-province" className="block text-xs font-semibold text-[#111111] mb-1.5">
                      Province <span className="text-[#8B2626]">*</span>
                    </label>
                    <select
                      id="checkout-province"
                      value={province}
                      onChange={(e) => handleProvinceChange(e.target.value)}
                      className="w-full py-3 px-3 text-xs bg-[#FAF7F2] border border-[#D4CBB8] rounded-xs focus:bg-white focus:outline-none focus:border-[#111111]"
                    >
                      {PROVINCES_OF_PAKISTAN.map((prov) => (
                        <option key={prov} value={prov}>
                          {prov}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="checkout-city" className="block text-xs font-semibold text-[#111111] mb-1.5">
                      City <span className="text-[#8B2626]">*</span>
                    </label>
                    <select
                      id="checkout-city"
                      value={city}
                      onChange={(e) => handleCitySelect(e.target.value)}
                      className="w-full py-3 px-3 text-xs bg-[#FAF7F2] border border-[#D4CBB8] rounded-xs focus:bg-white focus:outline-none focus:border-[#111111]"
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
                    <label htmlFor="checkout-custom-city" className="block text-xs font-semibold text-[#111111] mb-1.5">
                      City / Town Name <span className="text-[#8B2626]">*</span>
                    </label>
                    <input
                      id="checkout-custom-city"
                      type="text"
                      value={customCity}
                      onChange={(e) => setCustomCity(e.target.value)}
                      placeholder="e.g. Wah Cantt / Chakwal"
                      className={`w-full py-3 px-3.5 text-xs bg-[#FAF7F2] border rounded-xs focus:bg-white focus:outline-none focus:border-[#111111] ${
                        errors.city ? 'border-[#8B2626]' : 'border-[#D4CBB8]'
                      }`}
                    />
                    {errors.city && (
                      <p className="text-[11px] text-[#8B2626] font-medium mt-1">{errors.city}</p>
                    )}
                  </div>
                )}

                <div>
                  <label htmlFor="checkout-area" className="block text-xs font-semibold text-[#111111] mb-1.5">
                    Area / Sector <span className="text-[#8B2626]">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-[#8A8172] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                    <input
                      id="checkout-area"
                      type="text"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="e.g. Clifton Block 4 / DHA Phase 6"
                      className={`w-full pl-10 pr-3.5 py-3 text-xs bg-[#FAF7F2] border rounded-xs focus:bg-white focus:outline-none focus:border-[#111111] ${
                        errors.area ? 'border-[#8B2626]' : 'border-[#D4CBB8]'
                      }`}
                    />
                  </div>
                  {errors.area && (
                    <p className="text-[11px] text-[#8B2626] font-medium mt-1">{errors.area}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-address" className="block text-xs font-semibold text-[#111111] mb-1.5">
                    Street Address & House No. <span className="text-[#8B2626]">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#8A8172] absolute left-3.5 top-3.5 pointer-events-none" aria-hidden="true" />
                    <textarea
                      id="checkout-address"
                      rows={2}
                      autoComplete="street-address"
                      value={completeAddress}
                      onChange={(e) => setCompleteAddress(e.target.value)}
                      placeholder="e.g. House # 42-B, Street 14"
                      className={`w-full pl-10 pr-3.5 py-3 text-xs bg-[#FAF7F2] border rounded-xs focus:bg-white focus:outline-none focus:border-[#111111] ${
                        errors.completeAddress ? 'border-[#8B2626]' : 'border-[#D4CBB8]'
                      }`}
                    />
                  </div>
                  {errors.completeAddress && (
                    <p className="text-[11px] text-[#8B2626] font-medium mt-1">
                      {errors.completeAddress}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="px-4 py-3.5 border border-[#D4CBB8] hover:bg-[#FAF7F2] text-[#111111] text-xs font-semibold rounded-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextFromStep2}
                  className="flex-1 min-h-[44px] py-3.5 bg-[#111111] hover:bg-[#C5A15B] hover:text-[#111111] text-[#F5F0E7] text-xs font-semibold uppercase tracking-[0.14em] rounded-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="bg-white border border-[#E2D9C9] rounded-sm p-6 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-[#EFE9DD]">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#111111]">
                  Payment Method
                </h2>
                <span className="text-[11px] font-semibold text-[#8F6D2C]">Step 3 of 3</span>
              </div>

              <div className="bg-[#FAF7F2] border border-[#E2D9C9] rounded-xs p-3.5 flex items-center justify-between text-xs">
                <div className="min-w-0 pr-2">
                  <span className="text-[10px] text-[#8F6D2C] font-semibold uppercase tracking-wider block">
                    Deliver To
                  </span>
                  <span className="font-semibold text-[#111111] truncate block">
                    {fullName} · {city === 'Other' ? customCity : city}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="text-xs font-semibold text-[#8F6D2C] hover:underline cursor-pointer shrink-0"
                >
                  Edit
                </button>
              </div>

              <div className="space-y-3">
                <label
                  className={`flex items-center justify-between p-4 border rounded-xs cursor-pointer transition-colors ${
                    paymentMethod === 'COD'
                      ? 'border-[#111111] bg-[#FAF7F2]'
                      : 'border-[#DDD4C2] bg-white hover:border-[#8F6D2C]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="COD"
                      checked={paymentMethod === 'COD'}
                      onChange={() => setPaymentMethod('COD')}
                      className="w-4 h-4 accent-[#111111]"
                    />
                    <div className="flex items-center gap-2.5 font-semibold text-xs text-[#111111]">
                      <Banknote className="w-4 h-4 text-[#8F6D2C]" />
                      <span>Cash on Delivery (COD)</span>
                    </div>
                  </div>
                  <span className="text-[10px] text-emerald-800 font-semibold">
                    Pay on Receipt
                  </span>
                </label>

                <label
                  className={`flex flex-col p-4 border rounded-xs cursor-pointer transition-colors ${
                    paymentMethod === 'ONLINE_TRANSFER'
                      ? 'border-[#111111] bg-[#FAF7F2]'
                      : 'border-[#DDD4C2] bg-white hover:border-[#8F6D2C]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="ONLINE_TRANSFER"
                      checked={paymentMethod === 'ONLINE_TRANSFER'}
                      onChange={() => setPaymentMethod('ONLINE_TRANSFER')}
                      className="w-4 h-4 accent-[#111111]"
                    />
                    <div className="flex items-center gap-2.5 font-semibold text-xs text-[#111111]">
                      <CreditCard className="w-4 h-4 text-[#8F6D2C]" />
                      <span>Online Bank Transfer / Raast</span>
                    </div>
                  </div>

                  {paymentMethod === 'ONLINE_TRANSFER' && (
                    <div className="mt-3 pt-3 border-t border-[#E2D9C9]">
                      <div className="flex items-center justify-between p-2.5 bg-white rounded-xs border border-[#DDD4C2]">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-[#5C5549]">Account / Raast:</span>
                          <span className="font-mono text-xs font-semibold text-[#111111]">
                            {storeConfig.whatsappNumber.replace(/^880/, '0')}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyRaast}
                          className="px-2.5 py-1 text-[10px] font-semibold bg-[#FAF7F2] border border-[#DDD4C2] hover:border-[#111111] rounded-xs text-[#111111] flex items-center gap-1 cursor-pointer"
                        >
                          {copiedRaast ? (
                            <Check className="w-3 h-3 text-emerald-700" />
                          ) : (
                            <Copy className="w-3 h-3 text-[#5C5549]" />
                          )}
                          <span>{copiedRaast ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </label>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-4 py-3.5 border border-[#D4CBB8] hover:bg-[#FAF7F2] text-[#111111] text-xs font-semibold rounded-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting}
                  className="flex-1 min-h-[46px] py-3.5 bg-[#111111] hover:bg-[#C5A15B] hover:text-[#111111] text-[#F5F0E7] font-semibold text-xs uppercase tracking-[0.14em] rounded-xs transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>
                    {isSubmitting
                      ? 'Confirming...'
                      : `Place Order · ${storeConfig.currencySymbol} ${cartTotal.toLocaleString()}`}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <aside aria-label="Order Summary" className="lg:col-span-5 bg-white border border-[#E2D9C9] rounded-sm p-6 space-y-4 lg:sticky lg:top-24">
          <div className="flex items-center justify-between pb-3 border-b border-[#EFE9DD]">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#111111]">
              Order Summary
            </h2>
            <span className="text-xs font-semibold text-[#8F6D2C] tabular-nums">
              {cart.reduce((s, i) => s + i.quantity, 0)} Items
            </span>
          </div>

          <div className="max-h-60 overflow-y-auto divide-y divide-[#EFE9DD] pr-1">
            {cart.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.selectedVariant.size}-${idx}`}
                className="py-3 flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    {...getResponsiveImageProps(item.product.image, '48px')}
                    alt={`${item.product.name} (${item.selectedVariant.size}) – Pure Attar Oil`}
                    loading="lazy"
                    decoding="async"
                    className="w-12 h-14 object-cover rounded-xs bg-[#EFE9DD] shrink-0 border border-[#DDD4C2]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0">
                    <p className="font-semibold text-[#111111] truncate">{item.product.name}</p>
                    <span className="text-[11px] text-[#5C5549] block mt-0.5">
                      {item.selectedVariant.size} × {item.quantity}
                    </span>
                  </div>
                </div>
                <span className="tabular-nums font-semibold text-[#111111] shrink-0">
                  {storeConfig.currencySymbol}{' '}
                  {(item.selectedVariant.price * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          <div className="bg-[#FAF7F2] border border-[#E2D9C9] rounded-xs p-3.5 space-y-2 text-xs text-[#5C5549]">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-[#111111] font-medium tabular-nums">
                {storeConfig.currencySymbol} {cartSubtotal.toLocaleString()}
              </span>
            </div>

            {cartDiscount > 0 && (
              <div className="flex justify-between text-emerald-800 font-semibold">
                <span>Discount {appliedCoupon ? `(${appliedCoupon.code})` : ''}</span>
                <span className="tabular-nums">
                  - {storeConfig.currencySymbol} {cartDiscount.toLocaleString()}
                </span>
              </div>
            )}

            <div className="flex justify-between">
              <span>Nationwide Delivery</span>
              <span className="tabular-nums">
                {deliveryFee === 0 ? (
                  <span className="text-emerald-800 font-semibold">FREE</span>
                ) : (
                  <span className="text-[#111111] font-medium">
                    {storeConfig.currencySymbol} {deliveryFee.toLocaleString()}
                  </span>
                )}
              </span>
            </div>
          </div>

          <div className="bg-[#111111] text-[#F5F0E7] rounded-xs p-4 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-[#C5A15B] uppercase tracking-[0.16em] block font-semibold">
                Total Payable
              </span>
              <span className="text-[11px] text-[#D6CFC2]">Wax-sealed packaging included</span>
            </div>
            <span className="text-xl font-semibold text-white tabular-nums">
              {storeConfig.currencySymbol} {cartTotal.toLocaleString()}
            </span>
          </div>

          <div className="pt-1 flex items-center justify-center gap-3 text-[11px] text-[#6B6254]">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#8F6D2C]" /> 0% Alcohol Guarantee
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
};
