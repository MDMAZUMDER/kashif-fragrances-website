import React from 'react';
import { Award, ShieldCheck, Heart, Droplets } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';
import { useStore } from '../context/StoreContext';
import { Logo } from '../components/Logo';
import { getResponsiveImageProps } from '../utils/images';

export const AboutBrand: React.FC = () => {
  const { navigateTo, storeConfig } = useStore();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="flex justify-center mb-3">
          <Logo size="xl" theme="dark" />
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F6D2C] block">
          House Heritage
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111]">
          Reviving the Heritage of Eastern Artisanal Perfumery
        </h1>
        <p className="text-xs sm:text-sm text-[#5A5347] max-w-xl mx-auto leading-relaxed">
          Handcrafted in {storeConfig.cityStudio} from time-honored distillation traditions for the modern connoisseur.
        </p>
      </div>

      {/* Featured Banner */}
      <div className="relative aspect-16/9 sm:aspect-21/9 rounded-sm overflow-hidden border border-[#E5DEC9] bg-[#111111]">
        <img
          {...getResponsiveImageProps(HERO_IMAGE, '(max-width: 896px) 94vw, 848px')}
          alt="KASHIF Fragrances Atelier – Traditional Hydro-Distilled Attar Flacons and Oud Craftsmanship"
          decoding="async"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-[#111111]/25 to-transparent flex items-end p-6 sm:p-8">
          <p className="text-[#F5F0E7] text-xs sm:text-sm font-serif italic max-w-md leading-relaxed">
            &ldquo;A fragrance does not merely announce your presence; it lingers as a sacred memory long after you have departed.&rdquo;
          </p>
        </div>
      </div>

      {/* Four Core Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs sm:text-sm text-[#5A5347] leading-relaxed">
        {/* 1. Our Story */}
        <section className="bg-white border border-[#E5DEC9] rounded-sm p-6 space-y-3">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8F6D2C]">
            <Droplets className="w-4 h-4" />
            <span>01. Our Story</span>
          </div>
          <h2 className="font-serif text-xl font-semibold text-[#111111]">
            Crafted in {storeConfig.cityStudio}
          </h2>
          <p>
            For centuries, South and Central Asia shared a profound reverence for concentrated attar oils—pure botanical essences captured in copper degs and bhapka receivers. In an era dominated by synthetic alcohol sprays, KASHIF was established in {storeConfig.cityStudio} to preserve genuine artisanal hydro-distillation.
          </p>
        </section>

        {/* 2. Fragrance Philosophy */}
        <section className="bg-white border border-[#E5DEC9] rounded-sm p-6 space-y-3">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8F6D2C]">
            <Award className="w-4 h-4" />
            <span>02. Fragrance Philosophy</span>
          </div>
          <h2 className="font-serif text-xl font-semibold text-[#111111]">
            Concentration, Depth, and Living Sillage
          </h2>
          <p>
            Unlike mass-market perfumes that evaporate in bursts of ethanol within two hours, our attars are viscous, natural perfume oils that warm intimately with your skin. They unfold over 12 to 24+ hours in harmonious chapters—from aged Aquilaria agarwood to silky white musk and rose.
          </p>
        </section>

        {/* 3. Our Products */}
        <section className="bg-white border border-[#E5DEC9] rounded-sm p-6 space-y-3">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8F6D2C]">
            <ShieldCheck className="w-4 h-4" />
            <span>03. Our Oils</span>
          </div>
          <h2 className="font-serif text-xl font-semibold text-[#111111]">
            Pure Concentrated Oils, Zero Alcohol
          </h2>
          <p>
            Every flacon leaving our atelier contains 100% alcohol-free concentrated oil. Our core collection spans single-origin Cambodi Oud, Sandalwood, Shamama-tul-Amber, and Velvet White Musk—each fitted with a precision glass dip wand applicator.
          </p>
        </section>

        {/* 4. Our Promise */}
        <section className="bg-white border border-[#E5DEC9] rounded-sm p-6 space-y-3">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8F6D2C]">
            <Heart className="w-4 h-4" />
            <span>04. Our Promise</span>
          </div>
          <h2 className="font-serif text-xl font-semibold text-[#111111]">
            Transparency & Uncompromising Dignity
          </h2>
          <p>
            We never make exaggerated claims. We clearly state each bottle&apos;s botanical notes, longevity profile, and available sizes, and deliver across Pakistan with Cash on Delivery and standing guarantees for transit protection.
          </p>
        </section>
      </div>

      <div className="text-center pt-2">
        <a
          href="/shop"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('shop');
          }}
          className="inline-block px-7 py-3.5 bg-[#111111] text-[#F5F0E7] hover:bg-[#C5A15B] hover:text-[#111111] text-xs font-bold uppercase tracking-[0.18em] rounded-sm transition-colors cursor-pointer"
        >
          Discover The Fragrances
        </a>
      </div>
    </div>
  );
};
