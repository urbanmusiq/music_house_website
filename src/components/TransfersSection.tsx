import React from 'react';
import { ArrowRight, AlertCircle } from 'lucide-react';

interface TransfersSectionProps {
  onSelectService: (service: string) => void;
}

const CONFIRMED_FORMATS = [
  {
    index: '01',
    title: '8-track ADAT transfers',
    note: 'Transferred retaining original track numbers and format.',
  },
  {
    index: '02',
    title: '2-track transfers',
    note: 'Stereo recordings preserved faithfully without alteration.',
  },
  {
    index: '03',
    title: '24-track transfers',
    note: 'Multitrack transfers maintaining original track layout.',
  },
  {
    index: '04',
    title: 'Digital file delivery in WAV or AIFF',
    note: 'Delivered as clean digital files ready for archival or mastering use.',
  },
];

export const TransfersSection: React.FC<TransfersSectionProps> = ({ onSelectService }) => {
  return (
    <section
      id="transfers"
      className="py-20 sm:py-28 bg-[#151310] text-[#F7F2E7] border-b border-[#2A251F]"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 70% 55% at 22% 20%, rgba(184, 145, 58, 0.11), transparent 65%), radial-gradient(ellipse 55% 45% at 85% 80%, rgba(196, 76, 34, 0.08), transparent 60%)',
      }}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Mastering-Room Editorial Column */}
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[#B8913A]">
              03 · Recording Transfers
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.1] tracking-wide text-[#F7F2E7]">
              YOUR ORIGINAL RECORDINGS. PRESERVED AS THEY WERE MADE.
            </h2>

            <div className="double-rule-dark w-24" aria-hidden="true" />

            <p className="text-base sm:text-lg text-[#EDE4D2]/90 leading-relaxed max-w-xl tracking-[0.01em]">
              Music House transfers original multitrack and stereo recordings, retaining the
              original track numbers and format. The aim is to preserve the recordings faithfully,
              not remix or alter them.
            </p>

            {/* Clear Important Notice (all-around hairline border, no border-l-4) */}
            <div className="border border-[#B8913A]/50 bg-[#1D1A15] p-5 flex items-start gap-3.5">
              <AlertCircle className="w-5 h-5 text-[#B8913A] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1.5">
                <p className="text-sm sm:text-base font-semibold text-[#F7F2E7] tracking-[0.01em]">
                  Important: Music House is not a mixing studio.
                </p>
                <p className="text-xs sm:text-sm text-[#EDE4D2]/80 leading-relaxed">
                  Transfers preserve recordings with the same track numbers and in their original
                  format and track layout. The service is not mixing, remixing, rearranging tracks
                  or creating stems.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSelectService('Recording Transfers')}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#C44C22] text-[#F7F2E7] text-sm font-semibold hover:bg-[#D6582B] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8913A]"
              >
                <span>Enquire about transfers</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Archival Transfer Formats Ledger */}
          <div className="lg:col-span-6 bg-[#1B1814] border border-[#2F2921] p-6 sm:p-8 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.65)]">
            <div className="flex items-baseline justify-between pb-4 border-b border-[#F7F2E7]/15">
              <h3 className="font-serif text-xl font-bold text-[#F7F2E7]">
                Supported Transfer Formats &amp; Delivery
              </h3>
              <span className="font-mono text-xs text-[#B8913A] uppercase tracking-wider">
                Archival Spec
              </span>
            </div>

            <ul className="divide-y divide-[#F7F2E7]/12 mt-2">
              {CONFIRMED_FORMATS.map((item) => (
                <li key={item.index} className="py-5 flex items-start gap-5">
                  <span className="font-mono text-sm text-[#B8913A] tabular-nums shrink-0 pt-0.5">
                    {item.index}
                  </span>
                  <div className="space-y-1">
                    <p className="font-serif text-lg font-semibold text-[#F7F2E7]">
                      {item.title}
                    </p>
                    <p className="text-sm text-[#EDE4D2]/75 leading-relaxed">{item.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
