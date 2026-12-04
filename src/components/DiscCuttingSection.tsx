import React from 'react';
import { MuseumPhotoFrame } from './MuseumPhotoFrame';

interface DiscCuttingSectionProps {
  onSelectService: (service: string) => void;
}

export const DiscCuttingSection: React.FC<DiscCuttingSectionProps> = ({ onSelectService }) => {
  return (
    <section
      id="disc-cutting"
      className="py-16 sm:py-24 bg-[#F7F2E7] border-b border-[#171411]/15"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C44C22]">
              01 · Disc Cutting
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#171411] tracking-tight">
              Dubplate &amp; Master Disc Cutting
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#3F3932] leading-relaxed">
              Every cut is handled by hand at the lathe in Tottenham Hale—continuing decades of
              dedicated London dubplate and vinyl master cutting.
            </p>
          </div>
        </div>

        <div className="double-rule mb-12" aria-hidden="true" />

        {/* Two Museum-Mat Framed Studio Photographs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <MuseumPhotoFrame
              src="/assets/aistudio/leon_double-1024x744_4cd8b9b8.jpg"
              alt="Leon at the disc-cutting lathe in the lamp-lit Music House mastering room"
              caption="Leon at the disc-cutting lathe — Music House"
              plateNumber="Plate 01"
              aspectClass="aspect-[1024/744]"
            />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <MuseumPhotoFrame
              src="/assets/aistudio/Neumann_VMS-70_Cutting_Lathe_dc127949.png"
              alt="Neumann VMS 70 Discs Mastering Machine"
              caption="Neumann VMS 70 Discs Mastering Machine"
              plateNumber="Plate 02"
              aspectClass="aspect-[3/2]"
            />

            {/* Strict Factual Equipment Ledger */}
            <div className="bg-[#EDE4D2] border border-[#171411]/20 p-6 space-y-4">
              <div className="flex items-baseline justify-between border-b border-[#171411]/15 pb-3">
                <h3 className="font-serif text-xl font-bold text-[#171411]">
                  Cutting Lathes at the Studio
                </h3>
                <span className="font-mono text-xs text-[#554D44] uppercase">Inventory</span>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="pb-4 border-b border-[#171411]/12">
                  <dt className="flex items-baseline justify-between gap-4">
                    <span className="font-semibold text-[#171411] text-base">
                      Neumann VMS 70
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wider text-[#6F6E2E] font-medium">
                      In active use
                    </span>
                  </dt>
                  <dd className="mt-1.5 text-[#3F3932] leading-relaxed">
                    Our primary disc mastering lathe, in daily active operation for cutting
                    dubplates and vinyl masters.
                  </dd>
                </div>

                <div>
                  <dt className="flex items-baseline justify-between gap-4">
                    <span className="font-semibold text-[#171411] text-base">
                      Neumann VMS 80
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wider text-[#554D44]">
                      Not currently in use
                    </span>
                  </dt>
                  <dd className="mt-1.5 text-[#3F3932] leading-relaxed">
                    Music House also owns a Neumann VMS 80 lathe; it is held at the studio and is
                    not currently in active use.
                  </dd>
                </div>
              </dl>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService('Disc Cutting')}
                  className="w-full sm:w-auto px-5 py-2.5 bg-[#171411] text-[#F7F2E7] text-xs font-semibold tracking-wide hover:bg-[#C44C22] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C44C22]"
                >
                  Enquire about disc cutting
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
