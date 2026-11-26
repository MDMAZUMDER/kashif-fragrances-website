import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { STORE_CONFIG } from '../data/config';
import { useStore } from '../context/StoreContext';
import { getGeneralConciergeMessage, getWhatsAppUrl } from '../utils/whatsapp';

export const Contact: React.FC = () => {
  const { showToast, language } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }
    setSubmitted(true);
    showToast('Your inquiry has been received. Our concierge will contact you shortly.');
    setName('');
    setPhone('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="text-center space-y-1">
        <span className="text-xs font-semibold uppercase tracking-widest text-gold-700">
          Concierge & Client Care
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#141414]">
          Connect with KASHIF Fragrance Studio
        </h1>
        <p className="text-xs text-[#7A705E] max-w-md mx-auto">
          Reach our team for bespoke formulation advice, wedding favor inquiries, order tracking assistance, or corporate gifting.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Contact Details (5 cols) */}
        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="bg-white border border-[#E8E4DA] rounded-lg p-5 space-y-4 shadow-xs">
            <h2 className="font-serif text-base font-bold text-[#141414] border-b border-[#F0ECE2] pb-2">
              Atelier Coordinates
            </h2>

            <div className="space-y-3 text-[#555]">
              <div className="flex items-start gap-3">
                <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#141414] block">WhatsApp Concierge</strong>
                  <a
                    href={getWhatsAppUrl(getGeneralConciergeMessage(language))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold-800 hover:underline font-medium"
                  >
                    {STORE_CONFIG.displayWhatsapp} (Instant Replies)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#141414] block">Telephone Helpline</strong>
                  <a href={`tel:${STORE_CONFIG.phone}`} className="hover:underline">
                    {STORE_CONFIG.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#141414] block">Email Concierge</strong>
                  <a href={`mailto:${STORE_CONFIG.email}`} className="hover:underline">
                    {STORE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#141414] block">Studio Location</strong>
                  <span>{STORE_CONFIG.officeAddress}</span>
                  <span className="block text-[11px] text-[#888]">{STORE_CONFIG.cityStudio}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-gold-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#141414] block">Operational Hours</strong>
                  <span>Monday – Saturday: 10:00 AM – 9:00 PM PKT</span>
                  <span className="block text-[11px] text-[#888]">Sunday: 2:00 PM – 8:00 PM PKT</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Message Form (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-[#E8E4DA] rounded-lg p-5 sm:p-6 space-y-4 shadow-xs">
          <h2 className="font-serif text-base font-bold text-[#141414] border-b border-[#F0ECE2] pb-2">
            Send an Inquiry
          </h2>

          {submitted ? (
            <div className="py-8 text-center space-y-3 bg-[#FAF8F3] rounded p-6">
              <CheckCircle2 className="w-8 h-8 text-emerald-700 mx-auto" />
              <h3 className="font-serif text-base font-bold text-[#141414]">
                Inquiry Successfully Transmitted
              </h3>
              <p className="text-xs text-[#666]">
                Our fragrance concierge will reach out to your mobile number via WhatsApp or call within a few hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 text-xs font-semibold text-gold-800 underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#333] mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tariq Mehmood"
                    className="w-full p-2.5 bg-[#FAF9F6] border border-[#DDD7C9] rounded focus:outline-none focus:border-gold-600"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#333] mb-1">
                    Mobile Number (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300-1234567"
                    className="w-full p-2.5 bg-[#FAF9F6] border border-[#DDD7C9] rounded focus:outline-none focus:border-gold-600"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#333] mb-1">
                  Subject / Inquiry Type
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Wedding Gift Chest Inquiry / Fragrance Recommendation"
                  className="w-full p-2.5 bg-[#FAF9F6] border border-[#DDD7C9] rounded focus:outline-none focus:border-gold-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#333] mb-1">
                  Message Details *
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what scent profile you are looking for or describe your order inquiry..."
                  className="w-full p-2.5 bg-[#FAF9F6] border border-[#DDD7C9] rounded focus:outline-none focus:border-gold-600"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#121212] text-[#F5EED8] hover:bg-gold-700 font-bold uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
