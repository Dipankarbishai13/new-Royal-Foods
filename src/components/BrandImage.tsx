import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface BrandImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  variant?: 'logo' | 'photo';
}

export function BrandImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  variant = 'photo',
}: BrandImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    if (variant === 'logo') {
      return (
        <div
          className={`flex items-center justify-center bg-[#1C1A17] text-[#D49B35] border border-[#D49B35]/40 ${className}`}
          aria-label={alt}
        >
          <span className="font-display font-bold text-sm tracking-tight">RF</span>
        </div>
      );
    }

    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#23201C] to-[#141311] text-[#D49B35] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="w-7 h-7 opacity-80" aria-hidden="true" />
        <span className="text-xs font-medium text-[#FAF8F4]/80 max-w-[180px] truncate">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
