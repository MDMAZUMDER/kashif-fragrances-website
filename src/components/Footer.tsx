import React from 'react';
import { MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Logo } from './Logo';

const InstagramIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TikTokIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export const Footer: React.FC = () => {
  const { navigateTo, storeConfig } = useStore();
  const currentYear = new Date().getFullYear();

  const socialItems = [
    {
      key: 'instagram',
      label: 'Instagram',
      url: storeConfig.socialLinks.instagram,
      Icon: InstagramIcon,
    },
    {
      key: 'facebook',
      label: 'Facebook',
      url: storeConfig.socialLinks.facebook,
      Icon: FacebookIcon,
    },
    {
      key: 'tiktok',
      label: 'TikTok',
      url: storeConfig.socialLinks.tiktok,
      Icon: TikTokIcon,
    },
  ].filter((item) => Boolean(item.url && item.url.trim()));

  return (
    <footer className="bg-[#111111] text-[#F5F0E7] border-t border-[#26231D] overflow-x-hidden">
      <div className="max-w-4xl mx-auto px-5 pt-9 pb-20 sm:px-8 sm:pt-11 sm:pb-9 flex flex-col items-center text-center">
        {/* Brand Identity */}
        <div className="flex flex-col items-center">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="inline-flex flex-col items-center rounded-sm px-2 py-1 transition-opacity duration-200 hover:opacity-85 active:opacity-75 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B] cursor-pointer"
            aria-label="KASHIF FRAGRANCES Home"
          >
            <Logo size="md" theme="dark" />
          </button>

          <p className="mt-2.5 font-sans text-[10.5px] sm:text-[11px] tracking-[0.22em] uppercase text-[#A8A095] font-normal">
            DISCOVER YOUR SIGNATURE SCENT
          </p>
        </div>

        {/* Subtle Dark Gold Divider */}
        <div
          className="w-full max-w-2xl border-t border-[#26231D] my-6 sm:my-7"
          aria-hidden="true"
        />

        {/* Registered Business Address & Social Media */}
        <div className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-0 md:divide-x md:divide-[#26231D] items-center">
          {/* Registered Business Address */}
          <div className="flex flex-col items-center md:px-8 space-y-2">
            <h2 className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C5A15B]">
              REGISTERED BUSINESS ADDRESS
            </h2>
            <div className="inline-flex items-start justify-center gap-2 text-[#D6CFC2]">
              <MapPin
                className="w-3.5 h-3.5 text-[#C5A15B] shrink-0 mt-1"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <address className="not-italic font-sans text-[13px] sm:text-[13.5px] leading-relaxed text-[#D6CFC2]">
                Karachi, Sindh, 75230
                <br />
                Pakistan
              </address>
            </div>
          </div>

          {/* Social Media Links */}
          {socialItems.length > 0 && (
            <div className="flex flex-col items-center md:px-8 space-y-2.5">
              <h2 className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C5A15B]">
                FOLLOW US
              </h2>
              <div className="flex items-center justify-center gap-3.5">
                {socialItems.map(({ key, label, url, Icon }) => (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow KASHIF FRAGRANCES on ${label}`}
                    title={label}
                    className="w-10 h-10 rounded-full border border-[#2C2820] bg-[#161513] text-[#D6CFC2] hover:border-[#C5A15B] hover:text-[#D5B574] hover:bg-[#1C1A16] active:scale-95 transition-all duration-200 motion-reduce:transition-none motion-reduce:active:scale-100 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
                  >
                    <Icon className="w-[17px] h-[17px]" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Copyright Section */}
        <div className="w-full max-w-2xl border-t border-[#26231D] mt-7 pt-5 px-12 sm:px-16">
          <p className="font-sans text-[11px] tracking-[0.04em] text-[#8E8578] text-center">
            &copy; {currentYear} KASHIF FRAGRANCE. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
