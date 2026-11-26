import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getGeneralConciergeMessage, getWhatsAppUrl } from '../utils/whatsapp';

export const Contact: React.FC = () => {
  const { showToast, language, storeConfig } = useStore();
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <div className="text-center space-y-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F6D2C]">
          Concierge & Client Care
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111]">
          Connect with KASHIF Fragrance Studio
        </h1>
        <p className="text-xs sm:text-sm text-[#5A5347] max-w-md mx-auto">
          Reach our team for bespoke fragrance guidance, wedding favor inquiries, order tracking assistance, or corporate gifting.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Contact Details (5 cols) */}
        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="bg-white border border-[#E5DEC9] rounded-sm p-6 space-y-5">
            <h2 className="font-serif text-lg font-semibold text-[#111111] border-b border-[#EFE9D8] pb-3">
              Atelier Coordinates
            </h2>

            <div className="space-y-4 text-[#5A5347]">
              <div className="flex items-start gap-3">
                <MessageSquare className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#111111] block mb-0.5">WhatsApp Concierge</strong>
                  <a
                    href={getWhatsAppUrl(getGeneralConciergeMessage(language), storeConfig.whatsappNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8F6D2C] hover:text-[#111111] hover:underline font-semibold"
                  >
                    {storeConfig.displayWhatsapp} (Direct Reply)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#8F6D2C] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#111111] block mb-0.5">Telephone Helpline</strong>
                  <a href={`tel:${storeConfig.phone}`} className="hover:text-[#111111] hover:underline">
                    {storeConfig.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#8F6D2C] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#111111] block mb-0.5">Email Concierge</strong>
                  <a href={`mailto:${storeConfig.email}`} className="hover:text-[#111111] hover:underline break-all">
                    {storeConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#8F6D2C] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#111111] block mb-0.5">Studio Location</strong>
                  <span>{storeConfig.officeAddress}</span>
                  <span className="block text-[11px] text-[#7A7060] mt-0.5">{storeConfig.cityStudio}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#8F6D2C] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#111111] block mb-0.5">Operational Hours</strong>
                  <span>Monday – Saturday: 10:00 AM – 9:00 PM PKT</span>
                  <span className="block text-[11px] text-[#7A7060] mt-0.5">Sunday: 2:00 PM – 8:00 PM PKT</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Message Form (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-[#E5DEC9] rounded-sm p-6 space-y-5">
          <h2 className="font-serif text-lg font-semibold text-[#111111] border-b border-[#EFE9D8] pb-3">
            Send an Inquiry
          </h2>

          {submitted ? (
            <div className="py-8 text-center space-y-3 bg-[#F5F0E7] rounded-sm p-6 border border-[#E5DEC9]">
              <CheckCircle2 className="w-8 h-8 text-emerald-700 mx-auto" />
              <h3 className="font-serif text-lg font-semibold text-[#111111]">
                Inquiry Received
              </h3>
              <p className="text-xs text-[#5A5347] max-w-sm mx-auto">
                Our fragrance concierge will reach out to your mobile number via WhatsApp or call shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 text-xs font-semibold text-[#8F6D2C] hover:text-[#111111] underline cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block font-semibold text-[#111111] mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tariq Mehmood"
                    className="w-full p-2.5 bg-[#F5F0E7]/50 border border-[#DDD7C9] rounded-sm text-[#111111] focus:outline-none focus:border-[#C5A15B]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block font-semibold text-[#111111] mb-1.5">
                    Mobile Number (WhatsApp) *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300-1234567"
                    className="w-full p-2.5 bg-[#F5F0E7]/50 border border-[#DDD7C9] rounded-sm text-[#111111] focus:outline-none focus:border-[#C5A15B]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block font-semibold text-[#111111] mb-1.5">
                  Subject / Inquiry Type
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Wedding Gift Chest Inquiry / Fragrance Recommendation"
                  className="w-full p-2.5 bg-[#F5F0E7]/50 border border-[#DDD7C9] rounded-sm text-[#111111] focus:outline-none focus:border-[#C5A15B]"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block font-semibold text-[#111111] mb-1.5">
                  Message Details *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what scent profile you are looking for or describe your order inquiry..."
                  className="w-full p-2.5 bg-[#F5F0E7]/50 border border-[#DDD7C9] rounded-sm text-[#111111] focus:outline-none focus:border-[#C5A15B]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#111111] text-[#F5F0E7] hover:bg-[#C5A15B] hover:text-[#111111] font-bold uppercase tracking-[0.16em] rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
