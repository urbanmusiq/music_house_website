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
              Music House offers short-run record manufacturing.
            </p>

            {/* Two-Stage Manufacturing Ledger */}
            <div className="bg-[#F7F2E7] border border-[#171411]/20 p-5 space-y-4">
              <div className="pb-3.5 border-b border-[#171411]/12">
                <p className="font-mono text-xs uppercase tracking-wider text-[#C44C22] tabular-nums">
                  01 · Pressing
                </p>
                <p className="font-serif text-base font-bold text-[#171411] mt-1">
                  Short-Run Vinyl Manufacturing
                </p>
                <p className="text-sm text-[#3F3932] mt-1 leading-relaxed">
                  Short-run record manufacturing for projects quoted individually.
                </p>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#6F6E2E] tabular-nums">
                  02 · Finished Delivery
                </p>
                <p className="font-serif text-base font-bold text-[#171411] mt-1">
                  Project-specific Manufacturing
                </p>
                <p className="text-sm text-[#3F3932] mt-1 leading-relaxed">
                  Discuss your manufacturing requirements with Music House.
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
              <div className="flex items-center justify-between border-b border-[#2A251F] pb-3 px-1">
                <span className="font-mono text-xs uppercase tracking-wider text-[#B8913A]">Plate 03 · Vinyl Manufacturing</span>
                <span className="font-mono text-xs text-[#EDE4D2]/75 uppercase tracking-wider">Short-run records</span>
              </div>
              <MuseumPhotoFrame
                src="/assets/aistudio/Short_Run_Pressing_9acea9c1.jpg"
                alt="Vinyl record manufacturing equipment"
                caption="Vinyl record manufacturing equipment"
                plateNumber="Plate 03"
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};
