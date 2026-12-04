import React, { useState } from 'react';

interface DiscIconProps {
  className?: string;
}

export const MusicHouseDiscIcon: React.FC<DiscIconProps> = ({ className = 'w-9 h-9' }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-full bg-[#151310] border border-[#2D2720] overflow-hidden shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Subtle outer vinyl groove rings */}
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 w-full h-full pointer-events-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="60" cy="60" r="54" stroke="#2D2720" strokeWidth="0.9" />
        <circle cx="60" cy="60" r="47" stroke="#25201A" strokeWidth="0.9" />
        <circle cx="60" cy="60" r="40" stroke="#2F2922" strokeWidth="0.9" />
      </svg>

      {/* Authentic Orange Music House Centre Label */}
      <span className="relative w-[54%] h-[54%] rounded-full overflow-hidden bg-[#C44C22] ring-1 ring-[#171411]">
        {!imgError && (
          <img
            src={`${import.meta.env.BASE_URL}assets/aistudio/Music_House_Label_b0b5a58f.jfif`}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover scale-[1.08]"
          />
        )}
        {/* Centre Spindle Punch */}
        <span className="absolute inset-0 m-auto w-[22%] h-[22%] rounded-full bg-[#EDE4D2] ring-1 ring-[#171411]" />
      </span>
    </span>
  );
};

interface HeroDiscProps {
  spinning: boolean;
}

export const HeroVinylDisc: React.FC<HeroDiscProps> = ({ spinning }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative w-full max-w-[420px] mx-auto aspect-square select-none">
      {/* Subtle warm plinth shadow */}
      <div
        className="absolute inset-4 rounded-full bg-black/60 blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      <div
        className={`relative w-full h-full rounded-full drop-shadow-[0_22px_38px_rgba(0,0,0,0.65)] vinyl-spin-slow ${
          spinning ? '' : 'vinyl-spin-paused'
        }`}
        role="img"
        aria-label="Physical vinyl disc featuring the Orange Music House London centre label"
      >
        {/* Physical Grooved Black Vinyl Disc */}
        <svg
          viewBox="0 0 500 500"
          className="w-full h-full block"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="vinylSheen" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#322C25" />
              <stop offset="35%" stopColor="#171411" />
              <stop offset="75%" stopColor="#0E0C0A" />
              <stop offset="100%" stopColor="#1B1713" />
            </radialGradient>

            <linearGradient id="specularSweep" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F7F2E7" stopOpacity="0.14" />
              <stop offset="28%" stopColor="#F7F2E7" stopOpacity="0.02" />
              <stop offset="50%" stopColor="#B8913A" stopOpacity="0.08" />
              <stop offset="72%" stopColor="#F7F2E7" stopOpacity="0.01" />
              <stop offset="100%" stopColor="#F7F2E7" stopOpacity="0.11" />
            </linearGradient>
          </defs>

          {/* Outer Lacquer Rim */}
          <circle
            cx="250"
            cy="250"
            r="244"
            fill="url(#vinylSheen)"
            stroke="#383028"
            strokeWidth="2"
          />
          <circle cx="250" cy="250" r="240" fill="url(#specularSweep)" />

          {/* Concentric Master Cut Grooves */}
          {[
            232, 226, 220, 214, 207, 201, 195, 189, 182, 176, 170, 163, 157, 151, 144, 138, 132,
            125,
          ].map((r, i) => (
            <circle
              key={r}
              cx="250"
              cy="250"
              r={r}
              fill="none"
              stroke={i % 3 === 0 ? '#2C261F' : '#211D18'}
              strokeWidth={i % 4 === 0 ? '1.1' : '0.65'}
            />
          ))}

          {/* Banded Track Separators */}
          <circle cx="250" cy="250" r="192" fill="none" stroke="#3A3229" strokeWidth="1.4" />
          <circle cx="250" cy="250" r="154" fill="none" stroke="#3A3229" strokeWidth="1.4" />
          <circle cx="250" cy="250" r="118" fill="none" stroke="#2D2720" strokeWidth="1.5" />
          <circle cx="250" cy="250" r="108" fill="#13100E" stroke="#2B251F" strokeWidth="1" />
        </svg>

        {/* Authentic Orange Music House Centre Label */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative w-[40.5%] h-[40.5%] rounded-full overflow-hidden bg-[#C44C22] ring-2 ring-[#171411] shadow-[inset_0_0_12px_rgba(0,0,0,0.35)]">
            {!imgError ? (
              <img
                src={`${import.meta.env.BASE_URL}assets/aistudio/Music_House_Label_b0b5a58f.jfif`}
                alt="Orange Music House London centre label"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover scale-[1.06]"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-serif font-bold text-[#171411] text-sm">
                Music House
              </div>
            )}
            {/* Subtle pressing ring & crisp spindle hole */}
            <div className="absolute inset-[14%] rounded-full border border-[#171411]/15 pointer-events-none" />
            <div className="absolute inset-0 m-auto w-[10.5%] h-[10.5%] rounded-full bg-[#151310] ring-1 ring-[#F7F2E7]/35 shadow-inner" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const EdenGroveLabel: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <figure className="museum-mat flex flex-col">
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#F7F2E7] border border-[#2C2620] flex items-center justify-center p-4 sm:p-5">
        {!imgError ? (
          <img
            src={`${import.meta.env.BASE_URL}assets/aistudio/Music_House_Label_alt1_78d32b7b.jpg`}
            alt="Music House Black and White Eden Grove label — Unit F, 56 Eden Grove, Holloway, London N7"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="text-center text-[#171411] p-4">
            <p className="font-serif text-lg font-bold">Music House</p>
            <p className="font-mono text-xs mt-1">Unit F, 56 Eden Grove, Holloway, London N7</p>
          </div>
        )}
      </div>

      <figcaption className="pt-3 pb-1 px-1 flex items-baseline justify-between gap-4 border-t border-[#2A251F] mt-3">
        <span className="font-serif text-sm text-[#F7F2E7] leading-snug">
          Music House Black &amp; White Eden Grove Label
        </span>
        <span className="font-mono text-[11px] text-[#B8913A] uppercase tracking-wider shrink-0 tabular-nums">
          Plate 06
        </span>
      </figcaption>
    </figure>
  );
};
