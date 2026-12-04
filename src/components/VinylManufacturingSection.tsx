import React from 'react';
import { ArrowRight } from 'lucide-react';
import { MuseumPhotoFrame } from './MuseumPhotoFrame';

interface VinylManufacturingSectionProps {
  onSelectService: (service: string) => void;
}

export const VinylManufacturingSection: React.FC<VinylManufacturingSectionProps> = ({
  onSelectService,
}) => (
  <section
    id="vinyl-manufacturing"
    className="py-16 sm:py-24 bg-[#EDE4D2] paper-grain border-b border-[#171411]/15"
  >
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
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
          <p className="text-sm text-[#3F3932] leading-relaxed">
            Every project is different — request a quote.
          </p>
          <button
            type="button"
            onClick={() => onSelectService('Vinyl Manufacturing')}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#C44C22] text-[#F7F2E7] text-xs sm:text-sm font-semibold hover:bg-[#D6582B] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Request a manufacturing quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="museum-mat">
            <MuseumPhotoFrame
              src="/assets/aistudio/Short_Run_Pressing_9acea9c1.jpg"
              alt="Vinyl record pressing equipment"
              caption="Short-run vinyl pressing"
              plateNumber="Plate 03"
              aspectClass="aspect-[4/3]"
              imgFit="cover"
            />
          </div>
          <div className="museum-mat">
            <MuseumPhotoFrame
              src="/assets/aistudio/box_of_pressed_records_c6553453.png"
              alt="Boxes of finished pressed records ready for dispatch"
              caption="Packed pressed records"
              plateNumber="Plate 04"
              aspectClass="aspect-[4/3]"
              imgFit="contain"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);
