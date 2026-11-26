import React from 'react';
import { MapPin, Droplet } from 'lucide-react';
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

const YouTubeIcon: React.FC<{ className?: string }> = ({ className }) => (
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
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3v6Z" />
  </svg>
);

export const Footer: React.FC = () => {
  const { navigateTo, storeConfig } = useStore();
  const currentYear = new Date().getFullYear();

  const socialConfig = storeConfig.socialLinks as Record<string, string | undefined>;

  const socialItems = [
    {
      key: 'instagram',
      label: 'Instagram',
      url: socialConfig.instagram,
      Icon: InstagramIcon,
    },
    {
      key: 'facebook',
      label: 'Facebook',
      url: socialConfig.facebook,
      Icon: FacebookIcon,
    },
    {
      key: 'tiktok',
      label: 'TikTok',
      url: socialConfig.tiktok,
      Icon: TikTokIcon,
    },
    {
      key: 'youtube',
      label: 'YouTube',
      url: socialConfig.youtube,
      Icon: YouTubeIcon,
    },
  ].filter((item): item is typeof item & { url: string } => Boolean(item.url && item.url.trim()));

  return (
    <footer className="relative bg-[#100F0D] text-[#EDE6D8] overflow-x-hidden">
      {/* Subtle Champagne Gold Hairline Top Border */}
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-[#C5A15B]/55 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-6 pt-14 pb-24 sm:pt-18 sm:pb-12 flex flex-col items-center text-center">
        {/* Brand Identity + Logo */}
        <div className="flex flex-col items-center space-y-4">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="group flex flex-col items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B] rounded-md px-3 py-1 cursor-pointer"
            aria-label="KASHIF FRAGRANCE Home"
          >
            <span
              aria-hidden="true"
              className="w-10 h-10 rounded-full border border-[#C5A15B]/35 bg-[#181612] flex items-center justify-center text-[#C5A15B] group-hover:border-[#C5A15B]/75 group-hover:text-[#DFC180] transition-colors duration-200"
            >
              <Droplet className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </span>

            <Logo
              size="lg"
              theme="dark"
              className="group-hover:opacity-90 transition-opacity"
            />
          </button>

          <p className="font-sans text-xs sm:text-[13px] tracking-[0.12em] uppercase text-[#ABA190] font-normal">
            Discover Your Signature Scent
          </p>
        </div>

        {/* Architectural Divider */}
        <div
          className="w-full max-w-3xl border-t border-[#24211B] my-10 sm:my-12"
          aria-hidden="true"
        />

        {/* Registered Business Address & Follow Us */}
        <div className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-0 md:divide-x md:divide-[#24211B] items-center">
          {/* Registered Business Address */}
          <div className="flex flex-col items-center md:px-10 space-y-3">
            <h2 className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#C5A15B]">
              REGISTERED BUSINESS ADDRESS
            </h2>
            <div className="inline-flex items-start justify-center gap-2.5 text-[#E4DDD0]">
              <MapPin
                className="w-4 h-4 text-[#C5A15B] shrink-0 mt-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <address className="not-italic font-sans text-[13.5px] sm:text-sm leading-relaxed text-[#E7E0D3]">
                Karachi, Sindh, 75230
                <br />
                Pakistan
              </address>
            </div>
          </div>

          {/* Social Media Section */}
          {socialItems.length > 0 && (
            <div className="flex flex-col items-center md:px-10 space-y-3.5">
              <h2 className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#C5A15B]">
                FOLLOW US
              </h2>
              <div className="flex items-center justify-center gap-3.5 sm:gap-4">
                {socialItems.map(({ key, label, url, Icon }) => (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow KASHIF FRAGRANCE on ${label}`}
                    title={label}
                    className="w-11 h-11 rounded-full border border-[#2C2820] bg-[#161512] text-[#DCD4C6] hover:text-[#E2C584] hover:border-[#C5A15B]/80 hover:bg-[#1D1A15] hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15B]"
                  >
                    <Icon className="w-[18px] h-[18px]" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Divider & Copyright */}
        <div className="w-full max-w-3xl border-t border-[#221F1A] mt-12 pt-7">
          <p className="font-sans text-[11.5px] tracking-[0.05em] text-[#8D8477] text-center">
            &copy; {currentYear} KASHIF FRAGRANCE. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
