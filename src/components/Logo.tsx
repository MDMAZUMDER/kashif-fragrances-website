import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  theme?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  className = '',
  theme = 'light',
}) => {
  const isDark = theme === 'dark';

  const sizeStyles = {
    sm: {
      title: 'text-lg sm:text-xl tracking-[0.22em]',
      sub: 'text-[7px] tracking-[0.38em]',
      rule: 'w-6',
    },
    md: {
      title: 'text-xl sm:text-2xl tracking-[0.24em]',
      sub: 'text-[8px] tracking-[0.42em]',
      rule: 'w-8',
    },
    lg: {
      title: 'text-2xl sm:text-3xl tracking-[0.25em]',
      sub: 'text-[9px] tracking-[0.44em]',
      rule: 'w-10',
    },
    xl: {
      title: 'text-3xl sm:text-4xl tracking-[0.26em]',
      sub: 'text-[10px] tracking-[0.46em]',
      rule: 'w-12',
    },
  }[size];

  return (
    <div
      className={`inline-flex flex-col items-center select-none leading-none ${className}`}
      aria-label="KASHIF Fragrances"
    >
      <span
        className={`font-serif font-semibold uppercase ${sizeStyles.title} ${
          isDark ? 'text-[#F5F0E7]' : 'text-[#111111]'
        }`}
      >
        KASHIF
      </span>
      <span className="flex items-center gap-1.5 mt-1">
        <span className={`h-px bg-[#C5A15B] ${sizeStyles.rule}`} aria-hidden="true" />
        <span
          className={`font-sans font-medium uppercase ${sizeStyles.sub} ${
            isDark ? 'text-[#C5A15B]' : 'text-[#8F6D2C]'
          }`}
        >
          FRAGRANCES
        </span>
        <span className={`h-px bg-[#C5A15B] ${sizeStyles.rule}`} aria-hidden="true" />
      </span>
    </div>
  );
};
