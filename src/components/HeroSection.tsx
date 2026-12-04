import React, { useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { HeroVinylDisc } from './VinylMarks';

interface HeroSectionProps {
  onRequestQuote: () => void;
  onDiscussProject: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onRequestQuote,
  onDiscussProject,
}) => {
  const [spinning, setSpinning] = useState(true);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#171411]/15 bg-[#EDE4D2] paper-grain"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Broadsheet Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#554D44] tracking-wider uppercase">
              <span>London N17</span>
              <span aria-hidden="true">·</span>
              <span>Sound-System Heritage</span>
              <span aria-hidden="true">·</span>
              <span>Neumann VMS 70</span>
            </div>

            <div className="double-rule w-24" aria-hidden="true" />

            <h1 className="font-serif text-[clamp(2.5rem,5vw,4.35rem)] font-bold leading-[1.03] tracking-tight text-[#171411]">
              THE ART OF THE CUT.
            </h1>

            <p className="text-lg sm:text-xl text-[#2F2A24] leading-relaxed max-w-xl font-normal">
              Independent London dubplate and disc cutting, rooted in sound-system culture.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#C44C22] text-[#F7F2E7] font-semibold text-sm tracking-wide hover:bg-[#A83E19] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171411]"
              >
                <span>Request a quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onDiscussProject}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F7F2E7] text-[#171411] border border-[#171411]/30 font-semibold text-sm tracking-wide hover:border-[#171411] hover:bg-[#EDE4D2] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C44C22]"
              >
                <span>Discuss a project</span>
              </button>
            </div>

            {/* Quiet Unboxed Studio Coordinates Strip */}
            <div className="pt-6 border-t border-[#171411]/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <p className="font-mono uppercase tracking-wider text-[#554D44]">Cutting Room</p>
                <p className="mt-1 font-medium text-[#171411]">Tottenham Hale, London</p>
              </div>
              <div>
                <p className="font-mono uppercase tracking-wider text-[#554D44]">Active Lathe</p>
                <p className="mt-1 font-medium text-[#171411]">Neumann VMS 70</p>
              </div>
              <div>
                <p className="font-mono uppercase tracking-wider text-[#554D44]">Studio Hours</p>
                <p className="mt-1 font-medium text-[#171411] tabular-nums">Mon–Fri, 10 AM–6 PM</p>
              </div>
            </div>
          </div>

          {/* Homepage image triptych: rotating label, pressing and packed records */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] gap-3 items-stretch">
            <div
              className="relative bg-[#151310] p-5 sm:p-6 border border-[#2C2620] shadow-[0_28px_60px_-18px_rgba(21,19,16,0.52)] flex flex-col justify-center"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 38% 34%, rgba(196, 76, 34, 0.14), rgba(184, 145, 58, 0.06) 42%, rgba(21, 19, 16, 1) 78%)',
              }}
            >
              <HeroVinylDisc spinning={spinning} />
              <div className="mt-5 pt-4 border-t border-[#F7F2E7]/12 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-serif text-sm text-[#F7F2E7]">Music House Orange Label — Lacquer Cut</p>
                  <p className="font-mono text-[11px] text-[#B8913A] uppercase tracking-wider mt-0.5">London Dubplate &amp; Disc Cutting</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSpinning((s) => !s)}
                  aria-label={spinning ? 'Pause platter rotation' : 'Resume platter rotation'}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#F7F2E7]/20 text-[#F7F2E7] hover:border-[#B8913A] hover:text-[#B8913A] font-mono text-xs transition-colors cursor-pointer shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8913A]"
                >
                  {spinning ? <><Pause className="w-3.5 h-3.5" /><span>Pause</span></> : <><Play className="w-3.5 h-3.5" /><span>Rotate</span></>}
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-1 gap-3">
              <figure className="relative min-h-[150px] sm:min-h-0 overflow-hidden border border-[#2C2620] bg-[#151310]">
                <img
                  src={`${import.meta.env.BASE_URL}assets/aistudio/Short_Run_Pressing_9acea9c1.jpg`}
                  alt="Record pressing equipment at work"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="eager"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-[#151310]/85 px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-[#F7F2E7]">Record pressing</figcaption>
              </figure>
              <figure className="relative min-h-[150px] sm:min-h-0 overflow-hidden border border-[#2C2620] bg-[#151310]">
                <img
                  src={`${import.meta.env.BASE_URL}assets/aistudio/box_of_pressed_records_c6553453.png`}
                  alt="Boxes of packed pressed records"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="eager"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-[#151310]/85 px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-[#F7F2E7]">Packed records</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
