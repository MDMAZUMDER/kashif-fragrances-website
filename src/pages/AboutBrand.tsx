import React from 'react';
import { Sparkles, Award, ShieldCheck, Heart } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';
import { STORE_CONFIG } from '../data/config';
import { useStore } from '../context/StoreContext';
import { Logo } from '../components/Logo';

export const AboutBrand: React.FC = () => {
  const { navigateTo } = useStore();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="flex justify-center mb-2">
          <Logo size="xl" />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#141414]">
          Reviving the Heritage of Eastern Artisanal Perfumery
        </h1>
        <p className="text-xs sm:text-sm text-[#736855] max-w-xl mx-auto leading-relaxed">
          Rooted in Lahore&apos;s ancient fragrance traditions, crafted for the modern Pakistani connoisseur.
        </p>
      </div>

      {/* Featured Banner */}
      <div className="relative aspect-16/9 sm:aspect-21/9 rounded-lg overflow-hidden border border-[#DDD7C9]">
        <img
          src={HERO_IMAGE}
          alt="KASHIF Atelier Still Life"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6">
          <p className="text-white text-xs sm:text-sm font-serif italic max-w-md">
            &ldquo;A fragrance does not merely announce your presence; it lingers as a sacred memory long after you have departed.&rdquo;
          </p>
        </div>
      </div>

      {/* Four Core Sections */}
      <div className="space-y-8 text-xs sm:text-sm text-[#555] leading-relaxed">
        {/* 1. Our Story */}
        <section className="bg-white border border-[#E8E4DA] rounded-lg p-6 space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-800">
            <Sparkles className="w-4 h-4" />
            <span>01. Our Story</span>
          </div>
          <h2 className="font-serif text-xl font-bold text-[#141414]">
            Born from the Ancient Courtyards of Lahore
          </h2>
          <p>
            For centuries, the Indian subcontinent and Central Asia shared a profound reverence for concentrated attar oils—pure botanical essences captured in copper degs and bhapka receivers. In an era dominated by synthetic alcohol sprays, KASHIF was founded in Lahore to preserve and celebrate genuine artisanal hydro-distillation.
          </p>
        </section>

        {/* 2. Fragrance Philosophy */}
        <section className="bg-white border border-[#E8E4DA] rounded-lg p-6 space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-800">
            <Award className="w-4 h-4" />
            <span>02. Our Fragrance Philosophy</span>
          </div>
          <h2 className="font-serif text-xl font-bold text-[#141414]">
            Concentration, Depth, and Living Sillage
          </h2>
          <p>
            Unlike mass-market perfumes that evaporate in bursts of ethanol within two hours, our attars are viscous, natural perfume oils that interact intimately with skin heat. They unfold over 12 to 24+ hours in gradual, harmonious chapters—from the sharp raw smoke of aged Aquilaria agarwood to the velvet solace of white musk and dewy Kashmiri roses.
          </p>
        </section>

        {/* 3. Our Products */}
        <section className="bg-white border border-[#E8E4DA] rounded-lg p-6 space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-800">
            <ShieldCheck className="w-4 h-4" />
            <span>03. Our Products</span>
          </div>
          <h2 className="font-serif text-xl font-bold text-[#141414]">
            Pure Concentrated Oils, Zero Alcohol
          </h2>
          <p>
            Every flacon leaving our studio contains 100% pure alcohol-free concentrated oil. Our core collections span single-origin wild Cambodi Oud, pure Mysore Sandalwood, time-honored Shamama-tul-Amber, and silky Velvet White Musk. Each bottle is fitted with an artisanal glass dip wand applicator for ceremonial precision.
          </p>
        </section>

        {/* 4. Our Promise */}
        <section className="bg-white border border-[#E8E4DA] rounded-lg p-6 space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-800">
            <Heart className="w-4 h-4" />
            <span>04. Our Promise</span>
          </div>
          <h2 className="font-serif text-xl font-bold text-[#141414]">
            Transparency & Uncompromising Dignity
          </h2>
          <p>
            We never make exaggerated, unsupported claims. We clearly label each bottle&apos;s botanical origin, fragrance profile, longevity metrics, and ingredients. We deliver across Pakistan with Cash on Delivery and standing guarantees for transit safety.
          </p>
        </section>
      </div>

      <div className="text-center pt-2">
        <button
          onClick={() => navigateTo('shop')}
          className="px-6 py-3 bg-[#121212] text-[#F5EED8] hover:bg-gold-700 text-xs font-bold uppercase tracking-wider rounded transition-colors"
        >
          Discover The Fragrances
        </button>
      </div>
    </div>
  );
};
