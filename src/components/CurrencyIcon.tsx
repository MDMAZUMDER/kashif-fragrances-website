import React from 'react';

interface CurrencyIconProps {
  className?: string;
  size?: number;
}

/**
 * Pakistani Currency Icon (₨ / Pakistani Rupee)
 * Features an authentic, crisp vector SVG / typography symbol.
 */
export const CurrencyIcon: React.FC<CurrencyIconProps> = ({ className = 'w-3.5 h-3.5', size = 14 }) => {
  return (
    <span
      className={`inline-flex items-center justify-center font-serif font-bold text-[#8C6D2C] select-none leading-none ${className}`}
      title="Pakistani Rupee (₨)"
      aria-label="Pakistani Rupee"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="inline-block shrink-0 align-middle fill-current"
      >
        {/* Pakistani Rupee ₨ symbol path */}
        <text
          x="50%"
          y="70%"
          dominantBaseline="central"
          textAnchor="middle"
          fontSize="20"
          fontFamily="Georgia, serif"
          fontWeight="bold"
          fill="currentColor"
        >
          ₨
        </text>
      </svg>
    </span>
  );
};

interface PriceDisplayProps {
  amount: number;
  originalAmount?: number;
  className?: string;
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl';
  showDiscount?: boolean;
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({
  amount,
  originalAmount,
  className = '',
  size = 'base',
}) => {
  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
    '2xl': 'text-2xl',
    '3xl': 'text-3xl',
  }[size];

  return (
    <span className={`inline-flex items-baseline gap-1.5 tabular-nums ${className}`}>
      <span className={`font-bold flex items-baseline ${sizeClasses} text-[#141414]`}>
        <span className="font-serif font-bold mr-0.5 text-[0.9em] text-[#8C6D2C]">₨</span>
        <span>{amount.toLocaleString()}</span>
      </span>
      {originalAmount && originalAmount > amount && (
        <span className="text-[#8C8474] line-through text-[0.8em] flex items-baseline">
          <span className="font-serif mr-0.5">₨</span>
          <span>{originalAmount.toLocaleString()}</span>
        </span>
      )}
    </span>
  );
};

