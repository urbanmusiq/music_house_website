import React from 'react';
import { ArrowRight } from 'lucide-react';
import { MuseumPhotoFrame } from './MuseumPhotoFrame';

interface VinylManufacturingSectionProps {
  onSelectService: (service: string) => void;
}

export const VinylManufacturingSection: React.FC<VinylManufacturingSectionProps> = ({
  onSelectService,
}) => {
  return (
    <section
      id="vinyl-manufacturing"
      className="py-16 sm:py-24 bg-[#EDE4D2] paper-grain border-b border-[#171411]/15"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Copy & Two-Stage Process Ledger */}
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C44C22]">
              03 · Vinyl Manufacturing
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#171411] tracking-tight">
              Short-Run Record Manufacturing
            </h2>

            <div className="double-rule w-20" aria-hidden="true" />

            <p className="text-base text-[#2F2A24] leading-relaxed">
              Alongside one-off dubplates and master cuts, Music House handles short-run vinyl
              record manufacturing—taking releases from the press through to finished boxed packages
              ready for delivery.
            </p>

            {/* Two-Stage Manufacturing Ledger */}
            <div className="bg-[#F7F2E7] border border-[#171411]/20 p-5 space-y-4">
              <div className="pb-3.5 border-b border-[#171411]/12">
                <p className="font-mono text-xs uppercase tracking-wider text-[#C44C22] tabular-nums">
                  01 · Pressing
                </p>
                <p className="font-serif text-base font-bold text-[#171411] mt-1">
                  Freshly Pressed Vinyl Discs
                </p>
                <p className="text-sm text-[#3F3932] mt-1 leading-relaxed">
                  Short-run pressing handled for independent releases, sound systems, and archival
                  editions.
                </p>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#6F6E2E] tabular-nums">
                  02 · Finished Delivery
                </p>
                <p className="font-serif text-base font-bold text-[#171411] mt-1">
                  Boxed &amp; Ready for Dispatch
                </p>
                <p className="text-sm text-[#3F3932] mt-1 leading-relaxed">
                  Completed records sleeved and packed cleanly into transit boxes, ready for studio
                  collection or delivery.
                </p>
              </div>
            </div>

            <p className="text-sm text-[#3F3932] leading-relaxed">
              Because every release has its own requirements, manufacturing enquiries are quoted
              individually according to your project brief.
            </p>
          </div>

          {/* Right Plate 03 Showcase: Pressing -> Finished Packages + Embedded Quote Action */}
          <div className="lg:col-span-7">
            <div className="museum-mat space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A251F] pb-3 px-1">
                <span className="font-mono text-xs uppercase tracking-wider text-[#B8913A] tabular-nums">
                  Plate 03 · Production &amp; Dispatch
                </span>
                <span className="font-mono text-xs text-[#EDE4D2]/75 uppercase tracking-wider">
                  Pressing → Boxed Delivery
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
                <MuseumPhotoFrame
                  src="/assets/aistudio/image_884edc65.png"
                  alt="Freshly pressed vinyl records stacked on the pressing machine"
                  caption="Pressing — Newly pressed vinyl records"
                  plateNumber="Plate 03A"
                  aspectClass="aspect-[4/5]"
                />

                <MuseumPhotoFrame
                  src="/assets/aistudio/box_of_pressed_records_c6553453.png"
                  alt="Stacked cartons of finished pressed vinyl records ready for delivery"
                  caption="Delivery — Finished packages boxed & ready"
                  plateNumber="Plate 03B"
                  aspectClass="aspect-[4/5]"
                  imgFit="contain"
                  frameBgClass="bg-white"
                />
              </div>

              {/* Embedded Plate 03 Action Bar */}
              <div className="pt-4 border-t border-[#2A251F] px-1 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="font-serif text-base font-semibold text-[#F7F2E7]">
                    Short-run pressing to boxed delivery
                  </p>
                  <p className="font-mono text-[11px] text-[#EDE4D2]/70 mt-0.5">
                    Every project is quoted individually
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService('Vinyl Manufacturing')}
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#C44C22] text-[#F7F2E7] text-xs sm:text-sm font-semibold hover:bg-[#D6582B] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8913A]"
                >
                  <span>Request a manufacturing quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
