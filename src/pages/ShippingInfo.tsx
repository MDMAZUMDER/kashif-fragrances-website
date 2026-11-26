import React from 'react';
import { Truck, ShieldCheck, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import { PROVINCES_OF_PAKISTAN } from '../data/config';
import { useStore } from '../context/StoreContext';

export const ShippingInfo: React.FC = () => {
  const { navigateTo, storeConfig } = useStore();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F6D2C]">
          Logistics & Doorstep Delivery
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111] mt-1">
          Shipping & Cash on Delivery (Pakistan)
        </h1>
        <p className="text-xs sm:text-sm text-[#5A5347] mt-1">
          Everything you need to know about our courier dispatches, fees, and timelines.
        </p>
      </div>

      {/* 4 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
        <div className="bg-white border border-[#E5DEC9] rounded-sm p-5 space-y-2">
          <Truck className="w-5 h-5 text-[#8F6D2C]" aria-hidden="true" />
          <h2 className="font-semibold text-[#111111]">Standard Shipping</h2>
          <p className="text-[#5A5347]">
            Flat {storeConfig.currency} {storeConfig.standardShippingFee} anywhere in Pakistan for smaller orders.
          </p>
        </div>

        <div className="bg-white border border-[#E5DEC9] rounded-sm p-5 space-y-2">
          <ShieldCheck className="w-5 h-5 text-emerald-700" aria-hidden="true" />
          <h2 className="font-semibold text-[#111111]">Free Delivery</h2>
          <p className="text-[#5A5347]">
            Automatically free nationwide shipping on all orders of {storeConfig.currency} {storeConfig.freeShippingThreshold.toLocaleString()} or more.
          </p>
        </div>

        <div className="bg-white border border-[#E5DEC9] rounded-sm p-5 space-y-2">
          <Clock className="w-5 h-5 text-[#8F6D2C]" aria-hidden="true" />
          <h2 className="font-semibold text-[#111111]">Delivery Timeline</h2>
          <p className="text-[#5A5347]">
            2 to 4 business days for major cities (Karachi, Lahore, Islamabad, Rawalpindi). 3 to 5 days for outer districts.
          </p>
        </div>

        <div className="bg-white border border-[#E5DEC9] rounded-sm p-5 space-y-2">
          <MapPin className="w-5 h-5 text-[#8F6D2C]" aria-hidden="true" />
          <h2 className="font-semibold text-[#111111]">Cash on Delivery</h2>
          <p className="text-[#5A5347]">
            Available across 250+ cities, towns, and tehsils across all provinces.
          </p>
        </div>
      </div>

      {/* Detailed Sections */}
      <div className="bg-white border border-[#E5DEC9] rounded-sm p-6 space-y-6 text-xs sm:text-sm text-[#5A5347] leading-relaxed">
        <div>
          <h2 className="font-serif text-lg font-semibold text-[#111111] mb-2">
            Coverage Across Pakistani Provinces
          </h2>
          <p className="mb-3">
            Our atelier dispatches daily from {storeConfig.cityStudio} via CallCourier, TCS, and Leopards Courier. We serve all provinces and territories:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs text-[#111111]">
            {PROVINCES_OF_PAKISTAN.map((p) => (
              <div key={p} className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[#EFE9D8] pt-5">
          <h2 className="font-serif text-lg font-semibold text-[#111111] mb-2">
            Packaging & Transit Safety
          </h2>
          <p>
            Attar bottles are delicate crystal and glass flacons containing concentrated botanical oils. Each vial is sealed securely, cushioned in protective casing, and boxed in rigid cardboard to ensure leak-proof arrival.
          </p>
        </div>

        <div className="border-t border-[#EFE9D8] pt-5">
          <h2 className="font-serif text-lg font-semibold text-[#111111] mb-2">
            Tracking Your Shipment
          </h2>
          <p>
            As soon as your parcel is booked with the courier, you receive your Airway Bill (AWB) / Order ID details. You can check your parcel status anytime through our Track Order page.
          </p>
        </div>
      </div>

      <div className="text-center pt-2">
        <a
          href="/shop"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('shop');
          }}
          className="inline-block px-7 py-3 bg-[#111111] text-[#F5F0E7] text-xs font-bold uppercase tracking-[0.16em] rounded-sm hover:bg-[#C5A15B] hover:text-[#111111] transition-colors cursor-pointer"
        >
          Explore Attars
        </a>
      </div>
    </div>
  );
};
