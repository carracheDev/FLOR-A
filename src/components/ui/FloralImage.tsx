import React, { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface FloralImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
}

export const FloralImage: React.FC<FloralImageProps> = ({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`${aspectClass} w-full bg-gradient-to-br from-[#FFF8F1] via-[#F6ECE2] to-[#A8B99A]/25 flex flex-col items-center justify-center p-6 text-center border border-[#34483D]/10 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Flower2 className="w-8 h-8 text-[#C83E68]/60 mb-2" strokeWidth={1.5} />
        <span className="font-serif text-sm font-semibold text-[#542A3A] line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden bg-[#F5ECE2] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out"
      />
    </div>
  );
};
