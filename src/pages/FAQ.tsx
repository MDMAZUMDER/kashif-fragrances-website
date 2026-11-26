import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { STORE_CONFIG } from '../data/config';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    category: 'Products & Attar Usage',
    question: 'What is the difference between Attar (Ittar) and spray perfume?',
    answer:
      'Attar is a 100% pure concentrated perfume oil free from alcohol, water, or synthetic chemical propellants. Because it is oil-based, it adheres directly to your pulse points, moisturizes the skin, and diffuses gently with your body heat, lasting far longer (12 to 24+ hours) without the harsh alcohol evaporation blast.',
  },
  {
    category: 'Products & Attar Usage',
    question: 'Are KASHIF attars 100% alcohol-free?',
    answer:
      'Yes, all KASHIF attars and concentrated oils are strictly 0.0% alcohol. They are halal, suitable for prayers (namaz / Jummah), and do not irritate sensitive skin.',
  },
  {
    category: 'Products & Attar Usage',
    question: 'How should I properly apply concentrated Attar oil?',
    answer:
      'Use the glass wand to dab a small droplet onto your inner wrist pulse points. Lightly touch your wrists together and press against the base of your throat, behind the ears, or across the lapel/collar of your Kurta or suit. Avoid rubbing vigorously, as friction can crush delicate top notes.',
  },
  {
    category: 'Orders & Payment',
    question: 'Is Cash on Delivery (COD) available in my city?',
    answer:
      'Yes! We offer Cash on Delivery across Pakistan in over 250 cities, tehsils, and towns including Lahore, Karachi, Islamabad, Rawalpindi, Peshawar, Faisalabad, Multan, Quetta, Sialkot, and Azad Kashmir.',
  },
  {
    category: 'Orders & Payment',
    question: 'What is the delivery fee and free shipping threshold?',
    answer:
      `Our standard nationwide delivery fee is ₨ ${STORE_CONFIG.standardShippingFee}. However, if your order total is ₨ ${STORE_CONFIG.freeShippingThreshold.toLocaleString()} or above, delivery is completely FREE.`,
  },
  {
    category: 'Orders & Payment',
    question: 'Do I need to create an account before placing an order?',
    answer:
      'No, you do not need an account. We offer frictionless Guest Checkout where you only enter your name, phone number, and delivery address. You will instantly receive an order confirmation.',
  },
  {
    category: 'Delivery & Logistics',
    question: 'How long does nationwide delivery take?',
    answer:
      'Orders are dispatched from our Lahore atelier within 24 hours. Delivery takes 2 to 4 business days for major metropolitan areas and 3 to 5 business days for outer districts.',
  },
  {
    category: 'Delivery & Logistics',
    question: 'How can I track my parcel once dispatched?',
    answer:
      'You can visit our "Track Order" page anytime and enter your KASHIF Order ID (e.g. PK-KASHIF-8921) to see live milestone updates from our courier partners.',
  },
  {
    category: 'Returns & Exchanges',
    question: 'What happens if my crystal bottle is damaged in transit?',
    answer:
      'We take complete responsibility. If you receive a damaged or leaking parcel, simply send a photo to our WhatsApp Concierge within 48 hours of delivery and we will dispatch a free replacement immediately.',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Products & Attar Usage', 'Orders & Payment', 'Delivery & Logistics', 'Returns & Exchanges'];

  const filteredFaqs =
    selectedCategory === 'All'
      ? FAQ_DATA
      : FAQ_DATA.filter((f) => f.category === selectedCategory);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="text-center space-y-1">
        <span className="text-xs font-semibold uppercase tracking-widest text-gold-700">
          Frequently Asked Questions
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#141414]">
          How Can We Help You?
        </h1>
        <p className="text-xs text-[#7A705E] max-w-md mx-auto">
          Find answers to common inquiries regarding our artisanal attar formulations, Cash on Delivery, and packaging.
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar justify-start sm:justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              setOpenIndex(null);
            }}
            className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap transition-colors border ${
              selectedCategory === cat
                ? 'bg-[#121212] text-[#F5EED8] border-[#121212]'
                : 'bg-white text-[#555] border-[#DDD7C9] hover:border-[#999]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Accordion List */}
      <div className="bg-white border border-[#E8E4DA] rounded-lg divide-y divide-[#EFECE4] shadow-xs">
        {filteredFaqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className="p-4 sm:p-5">
              <button
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between text-left gap-4 group"
              >
                <span className="font-serif text-sm sm:text-base font-semibold text-[#181818] group-hover:text-gold-700 transition-colors">
                  {faq.question}
                </span>
                <span className="p-1 rounded bg-[#FAF8F3] text-[#777] shrink-0">
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </span>
              </button>
              {isOpen && (
                <p className="mt-3 text-xs sm:text-sm text-[#665D4F] leading-relaxed pr-6 animate-in fade-in duration-200">
                  {faq.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
