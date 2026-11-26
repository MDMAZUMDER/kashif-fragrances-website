import React from 'react';
import { Truck, ShieldCheck, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import { STORE_CONFIG, PROVINCES_OF_PAKISTAN } from '../data/config';
import { useStore } from '../context/StoreContext';

export const ShippingInfo: React.FC = () => {
  const { navigateTo } = useStore();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div>
        <span className="text-xs font-semibold uppercase tracking-widest text-gold-700">
          Logistics & Doorstep Delivery
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#141414] mt-1">
          Shipping & Cash on Delivery (Pakistan)
        </h1>
        <p className="text-xs text-[#7A705E] mt-0.5">
          Everything you need to know about our courier dispatches, fees, and timelines.
        </p>
      </div>

      {/* 4 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
        <div className="bg-white border border-[#E8E4DA] rounded-lg p-4 space-y-2">
          <Truck className="w-5 h-5 text-gold-700" />
          <h3 className="font-bold text-[#141414]">Standard Shipping</h3>
          <p className="text-[#666]">
            Flat ₨ {STORE_CONFIG.standardShippingFee} anywhere in Pakistan for small orders.
          </p>
        </div>

        <div className="bg-white border border-[#E8E4DA] rounded-lg p-4 space-y-2">
          <ShieldCheck className="w-5 h-5 text-emerald-700" />
          <h3 className="font-bold text-[#141414]">Free Delivery</h3>
          <p className="text-[#666]">
            Automatically free nationwide shipping on all orders of ₨ {STORE_CONFIG.freeShippingThreshold.toLocaleString()} or more.
          </p>
        </div>

        <div className="bg-white border border-[#E8E4DA] rounded-lg p-4 space-y-2">
          <Clock className="w-5 h-5 text-gold-700" />
          <h3 className="font-bold text-[#141414]">Delivery Timeline</h3>
          <p className="text-[#666]">
            2 to 4 business days for major cities (Lahore, Karachi, Islamabad, Rawalpindi). 3 to 5 days for outer districts.
          </p>
        </div>

        <div className="bg-white border border-[#E8E4DA] rounded-lg p-4 space-y-2">
          <MapPin className="w-5 h-5 text-gold-700" />
          <h3 className="font-bold text-[#141414]">Cash on Delivery</h3>
          <p className="text-[#666]">
            Available in 250+ cities, towns, and tehsils across all provinces.
          </p>
        </div>
      </div>

      {/* Detailed Sections */}
      <div className="bg-white border border-[#E8E4DA] rounded-lg p-6 space-y-6 text-xs text-[#555] leading-relaxed">
        <div>
          <h2 className="font-serif text-base font-bold text-[#141414] mb-2">
            Coverage Across Pakistani Provinces
          </h2>
          <p className="mb-3">
            Our atelier dispatches daily from Lahore via CallCourier, TCS, and Leopards Courier. We serve all provinces and territories:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] text-[#333]">
            {PROVINCES_OF_PAKISTAN.map((p) => (
              <div key={p} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[#F0ECE2] pt-4">
          <h2 className="font-serif text-base font-bold text-[#141414] mb-2">
            Packaging & Transit Safety
          </h2>
          <p>
            Attar bottles are fragile crystal and glass flacons containing volatile concentrated botanical oils. Each vial is sealed with artisanal sealing wax, wrapped in protective shock-absorbing velvet casing, and boxed in rigid cardboard to ensure 100% leak-proof arrival.
          </p>
        </div>

        <div className="border-t border-[#F0ECE2] pt-4">
          <h2 className="font-serif text-base font-bold text-[#141414] mb-2">
            Tracking Your Shipment
          </h2>
          <p>
            As soon as your parcel is booked with the courier, you will receive an SMS and WhatsApp notification containing your Airway Bill (AWB) number. You can also paste your order number directly into our live tracking console.
          </p>
        </div>
      </div>

      <div className="text-center pt-2">
        <button
          onClick={() => navigateTo('shop')}
          className="px-6 py-2.5 bg-[#121212] text-[#F3ECD8] text-xs font-semibold rounded hover:bg-gold-700 transition-colors"
        >
          Explore Attars
        </button>
      </div>
    </div>
  );
};
