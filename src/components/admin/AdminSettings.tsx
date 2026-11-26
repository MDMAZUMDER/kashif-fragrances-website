import React, { useState } from 'react';
import {
  Save,
  Building,
  Phone,
  Truck,
  DollarSign,
  Share2,
  Mail,
  MapPin,
  CheckCircle,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { StoreConfig } from '../../data/config';

export const AdminSettings: React.FC = () => {
  const { storeConfig, updateStoreConfig, showToast } = useStore();

  const [brandName, setBrandName] = useState(storeConfig.brandName);
  const [brandNameUrdu, setBrandNameUrdu] = useState(storeConfig.brandNameUrdu);
  const [tagline, setTagline] = useState(storeConfig.tagline);
  const [taglineUrdu, setTaglineUrdu] = useState(storeConfig.taglineUrdu);
  const [phone, setPhone] = useState(storeConfig.phone);
  const [whatsappNumber, setWhatsappNumber] = useState(storeConfig.whatsappNumber);
  const [displayWhatsapp, setDisplayWhatsapp] = useState(storeConfig.displayWhatsapp);
  const [email, setEmail] = useState(storeConfig.email);
  const [officeAddress, setOfficeAddress] = useState(storeConfig.officeAddress);
  const [standardShippingFee, setStandardShippingFee] = useState<number>(
    storeConfig.standardShippingFee
  );
  const [freeShippingThreshold, setFreeShippingThreshold] = useState<number>(
    storeConfig.freeShippingThreshold
  );
  const [estimatedDeliveryDays, setEstimatedDeliveryDays] = useState(
    storeConfig.estimatedDeliveryDays
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const updated: Partial<StoreConfig> = {
      brandName: brandName.trim(),
      brandNameUrdu: brandNameUrdu.trim(),
      tagline: tagline.trim(),
      taglineUrdu: taglineUrdu.trim(),
      phone: phone.trim(),
      whatsappNumber: whatsappNumber.replace(/[^0-9]/g, ''),
      displayWhatsapp: displayWhatsapp.trim(),
      email: email.trim(),
      officeAddress: officeAddress.trim(),
      standardShippingFee: Number(standardShippingFee),
      freeShippingThreshold: Number(freeShippingThreshold),
      estimatedDeliveryDays: estimatedDeliveryDays.trim(),
    };

    updateStoreConfig(updated);
    showToast('Store settings updated and synchronized across entire site!', 'success');
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#141414]">Storefront Configuration</h1>
          <p className="text-xs text-[#7A705E] mt-0.5">
            Configure delivery rules, free shipping thresholds, WhatsApp concierge, and brand identity
          </p>
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-[#8C6D2C] hover:bg-[#A07C32] text-white text-xs font-semibold rounded-xl transition-all shadow-sm flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Changes</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Logistics & Shipping Thresholds */}
        <div className="bg-white border border-[#E8E4DA] rounded-2xl p-5 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-[#EFECE5] pb-3">
            <Truck className="w-4 h-4 text-[#8C6D2C]" />
            <h3 className="font-serif text-base font-bold text-[#141414]">
              Nationwide Delivery & Shipping Fees
            </h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-[#141414] block">
                Standard Shipping Fee (PKR)
              </label>
              <input
                type="number"
                min={0}
                required
                value={standardShippingFee}
                onChange={(e) => setStandardShippingFee(Number(e.target.value))}
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
              />
              <p className="text-[10px] text-[#7A705E]">
                Charged on checkout if order subtotal is below the free threshold.
              </p>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-[#141414] block">
                Free Shipping Threshold (PKR)
              </label>
              <input
                type="number"
                min={0}
                required
                value={freeShippingThreshold}
                onChange={(e) => setFreeShippingThreshold(Number(e.target.value))}
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
              />
              <p className="text-[10px] text-[#7A705E]">
                Orders equal or exceeding this amount automatically receive ₨ 0 Free Delivery.
              </p>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-[#141414] block">
                Estimated Delivery Window Notice
              </label>
              <input
                type="text"
                required
                value={estimatedDeliveryDays}
                onChange={(e) => setEstimatedDeliveryDays(e.target.value)}
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
              />
            </div>
          </div>
        </div>

        {/* WhatsApp & Concierge Contact */}
        <div className="bg-white border border-[#E8E4DA] rounded-2xl p-5 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-[#EFECE5] pb-3">
            <Phone className="w-4 h-4 text-[#8C6D2C]" />
            <h3 className="font-serif text-base font-bold text-[#141414]">
              WhatsApp Direct Concierge
            </h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-[#141414] block">
                WhatsApp International Number (digits only, e.g. 8801838024795)
              </label>
              <input
                type="text"
                required
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs font-mono text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
              />
              <p className="text-[10px] text-[#7A705E]">
                Powers the floating WhatsApp concierge and Quick WhatsApp checkout buttons.
              </p>
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-[#141414] block">
                Display Phone / WhatsApp (Formatted)
              </label>
              <input
                type="text"
                required
                value={displayWhatsapp}
                onChange={(e) => setDisplayWhatsapp(e.target.value)}
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-[#141414] block">Official Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
              />
            </div>
          </div>
        </div>

        {/* Brand Information */}
        <div className="bg-white border border-[#E8E4DA] rounded-2xl p-5 shadow-xs space-y-4 md:col-span-2">
          <div className="flex items-center gap-2 border-b border-[#EFECE5] pb-3">
            <Building className="w-4 h-4 text-[#8C6D2C]" />
            <h3 className="font-serif text-base font-bold text-[#141414]">
              Brand Identity & Atelier Heritage
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <label className="font-semibold text-[#141414] block">Brand Name</label>
              <input
                type="text"
                required
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-[#141414] block">Brand Name (Urdu)</label>
              <input
                type="text"
                dir="rtl"
                required
                value={brandNameUrdu}
                onChange={(e) => setBrandNameUrdu(e.target.value)}
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs font-urdu text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-[#141414] block">Tagline (English)</label>
              <input
                type="text"
                required
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-[#141414] block">Tagline (Urdu)</label>
              <input
                type="text"
                dir="rtl"
                required
                value={taglineUrdu}
                onChange={(e) => setTaglineUrdu(e.target.value)}
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs font-urdu text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
              />
            </div>

            <div className="sm:col-span-2 space-y-1">
              <label className="font-semibold text-[#141414] block">
                Atelier Physical Studio Address
              </label>
              <input
                type="text"
                required
                value={officeAddress}
                onChange={(e) => setOfficeAddress(e.target.value)}
                className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};
