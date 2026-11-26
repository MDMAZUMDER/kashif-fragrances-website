import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const FAQ: React.FC = () => {
  const { storeConfig } = useStore();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const faqItems: FAQItem[] = [
    {
      category: 'Products & Attar Usage',
      question: 'What is the difference between Attar (Ittar) and spray perfume?',
      answer:
        'Attar is a 100% pure concentrated perfume oil free from alcohol, water, or chemical propellants. Because it is oil-based, it adheres directly to your pulse points and diffuses gently with your body heat, lasting significantly longer without an abrupt alcohol burst.',
    },
    {
      category: 'Products & Attar Usage',
      question: 'Are KASHIF attars 100% alcohol-free?',
      answer:
        'Yes, all KASHIF attars and concentrated oils are strictly 0.0% alcohol, suitable for prayers (namaz / Jummah), and gentle on skin.',
    },
    {
      category: 'Products & Attar Usage',
      question: 'How should I properly apply concentrated Attar oil?',
      answer:
        'Use the glass dip wand to dab a small droplet onto your inner wrist pulse points. Lightly touch your wrists together and press gently against the base of your throat, behind the ears, or across fabric cuffs. Avoid rubbing vigorously, as friction bruises delicate top notes.',
    },
    {
      category: 'Orders & Payment',
      question: 'Is Cash on Delivery (COD) available in my city?',
      answer:
        'Yes. We offer Cash on Delivery across Pakistan in major metropolitan hubs and outer districts including Karachi, Lahore, Islamabad, Rawalpindi, Peshawar, Faisalabad, Multan, Quetta, Sialkot, and Azad Kashmir.',
    },
    {
      category: 'Orders & Payment',
      question: 'What is the delivery fee and free shipping threshold?',
      answer:
        `Our standard nationwide delivery fee is ${storeConfig.currency} ${storeConfig.standardShippingFee}. Orders totaling ${storeConfig.currency} ${storeConfig.freeShippingThreshold.toLocaleString()} or above qualify automatically for free nationwide delivery.`,
    },
    {
      category: 'Orders & Payment',
      question: 'Do I need to create an account before placing an order?',
      answer:
        'No account is required. We offer frictionless Guest Checkout where you only enter your name, phone number, and delivery address to place an order immediately.',
    },
    {
      category: 'Delivery & Logistics',
      question: 'How long does nationwide delivery take?',
      answer:
        `Orders are dispatched from our ${storeConfig.cityStudio} atelier within 24 hours. Delivery takes 2 to 4 business days for major metropolitan areas and 3 to 5 business days for outer districts.`,
    },
    {
      category: 'Delivery & Logistics',
      question: 'How can I track my parcel once dispatched?',
      answer:
        'Visit our "Track Order" page anytime and enter your KASHIF Order ID (e.g. PK-KASHIF-8921) to view live dispatch milestone updates.',
    },
    {
      category: 'Returns & Exchanges',
      question: 'What happens if my crystal bottle is damaged in transit?',
      answer:
        'Send a clear photo of the parcel and bottle to our WhatsApp Concierge within 48 hours of delivery and we will dispatch a replacement at no extra courier cost.',
    },
  ];

  const categories = ['All', 'Products & Attar Usage', 'Orders & Payment', 'Delivery & Logistics', 'Returns & Exchanges'];

  const filteredFaqs =
    selectedCategory === 'All'
      ? faqItems
      : faqItems.filter((f) => f.category === selectedCategory);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <div className="text-center space-y-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F6D2C]">
          Frequently Asked Questions
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111]">
          How Can We Help You?
        </h1>
        <p className="text-xs sm:text-sm text-[#5A5347] max-w-md mx-auto">
          Find answers to common inquiries regarding our artisanal attar formulations, Cash on Delivery, and packaging.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar justify-start sm:justify-center pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              setOpenIndex(null);
            }}
            className={`px-3.5 py-2 rounded-sm text-xs font-medium whitespace-nowrap transition-colors border cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#111111] text-[#F5F0E7] border-[#111111]'
                : 'bg-white text-[#5A5347] border-[#E5DEC9] hover:border-[#C5A15B]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Accordion List */}
      <div className="bg-white border border-[#E5DEC9] rounded-sm divide-y divide-[#EFE9D8]">
        {filteredFaqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={faq.question} className="p-4 sm:p-5">
              <button
                type="button"
                onClick={() => toggle(idx)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${idx}`}
                className="w-full flex items-center justify-between text-left gap-4 group cursor-pointer"
              >
                <span className="font-serif text-sm sm:text-base font-semibold text-[#111111] group-hover:text-[#8F6D2C] transition-colors">
                  {faq.question}
                </span>
                <span className="p-1.5 rounded-sm bg-[#F5F0E7] text-[#5A5347] shrink-0" aria-hidden="true">
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </span>
              </button>
              {isOpen && (
                <div id={`faq-answer-${idx}`} role="region" className="mt-3 text-xs sm:text-sm text-[#5A5347] leading-relaxed pr-6">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
