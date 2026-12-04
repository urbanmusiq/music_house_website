import React, { useState } from 'react';
import { Disc3 } from 'lucide-react';

interface MuseumPhotoFrameProps {
  src: string;
  alt: string;
  caption: string;
  plateNumber: string;
  aspectClass?: string;
  imgFit?: 'cover' | 'contain';
  frameBgClass?: string;
}

export const MuseumPhotoFrame: React.FC<MuseumPhotoFrameProps> = ({
  src,
  alt,
  caption,
  plateNumber,
  aspectClass = 'aspect-[4/3]',
  imgFit = 'cover',
  frameBgClass = 'bg-[#1E1A16]',
}) => {
  const [hasError, setHasError] = useState(false);
  // Prefix public image paths with Vite's deployment base so they work on
  // both the local root and the GitHub Pages project subpath.
  const imageSrc = src.startsWith('/')
    ? `${import.meta.env.BASE_URL}${src.slice(1)}`
    : src;

  return (
    <figure className="museum-mat flex flex-col h-full justify-between">
      <div
        className={`relative w-full ${aspectClass} overflow-hidden ${frameBgClass} border border-[#2C2620]`}
      >
        {!hasError ? (
          <img
            src={imageSrc}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`w-full h-full ${
              imgFit === 'contain' ? 'object-contain p-3' : 'object-cover'
            } transition-transform duration-500 ease-out hover:scale-[1.015]`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#231F1A] to-[#151310] text-[#EDE4D2]">
            <Disc3 className="w-10 h-10 text-[#B8913A] mb-3" />
            <p className="font-serif text-base text-[#F7F2E7]">{caption}</p>
            <p className="font-mono text-xs text-[#EDE4D2]/60 mt-1">{plateNumber}</p>
          </div>
        )}
      </div>

      <figcaption className="pt-3 pb-1 px-1 flex items-baseline justify-between gap-4 border-t border-[#2A251F] mt-3">
        <span className="font-serif text-sm text-[#F7F2E7] leading-snug">{caption}</span>
        <span className="font-mono text-[11px] text-[#B8913A] uppercase tracking-wider shrink-0 tabular-nums">
          {plateNumber}
        </span>
      </figcaption>
    </figure>
  );
};
