import React from 'react';
import { ArrowUpRight, Disc3, Package, RadioTower } from 'lucide-react';

const PACKAGE_AREAS = [
  {
    number: '01',
    title: 'Disc Cutting',
    description: 'Have your audio prepared for a cut at Music House Studio. Tell us about the project, format and quantity so we can advise on the right service.',
    detail: 'For dubplates and disc-cutting enquiries',
    icon: Disc3,
    href: '#/disc-cutting',
  },
  {
    number: '02',
    title: 'Recording Transfers',
    description: 'Transfer recordings from supported ADAT and multitrack formats to WAV or AIFF, preserving the original track layout.',
    detail: 'For archive and recording transfers',
    icon: RadioTower,
    href: '#/transfers',
  },
  {
    number: '03',
    title: 'Vinyl Manufacturing',
    description: 'Discuss a short-run vinyl manufacturing project, including the format, quantity and production requirements.',
    detail: 'For short-run vinyl projects',
    icon: Package,
    href: '#/vinyl-manufacturing',
  },
];

export const PackagesSection: React.FC = () => {
  return (
    <section className="bg-[#EDE4D2] text-[#171411]">
      <div className="bg-[#151310] text-[#F7F2E7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#B8913A] mb-5">Music House Studio · Services</p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[0.98] max-w-4xl">Purchase packages<br /><span className="text-[#C44C22]">for your next project.</span></h1>
          <p className="mt-7 max-w-2xl text-base sm:text-lg leading-relaxed text-[#EDE4D2]/80">
            Explore the services available from Music House. Package options and pricing are confirmed with the studio to suit your format, quantity and project requirements.
          </p>
          <a href="#/contact" className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-[#C44C22] text-[#F7F2E7] text-sm font-semibold hover:bg-[#A83E19] transition-colors">
            Enquire about a package <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#6F6E2E] mb-3">Choose a service</p>
            <h2 className="font-serif text-4xl sm:text-5xl">Packages & services</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#554D44]">We’ll confirm the right specification and quote before you commit. No unconfirmed prices or checkout promises.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PACKAGE_AREAS.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.number} className="bg-[#F7F2E7] border border-[#171411]/15 p-7 sm:p-8 flex flex-col min-h-[330px]">
                <div className="flex items-center justify-between mb-10">
                  <span className="font-mono text-xs tracking-widest text-[#6F6E2E]">{item.number} / SERVICE</span>
                  <Icon className="w-7 h-7 text-[#C44C22]" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-3xl mb-4">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#554D44]">{item.description}</p>
                <div className="mt-auto pt-8">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#6F6E2E] mb-4">{item.detail}</p>
                  <a href={item.href} className="inline-flex items-center gap-2 text-sm font-semibold text-[#C44C22] hover:text-[#A83E19]">
                    Explore service <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 border-t border-[#171411]/20 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <h3 className="font-serif text-2xl">Need help choosing?</h3>
            <p className="text-sm text-[#554D44] mt-2">Tell us what you’re making and we’ll discuss the available options.</p>
          </div>
          <a href="#/contact" className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#171411] text-sm font-semibold hover:bg-[#171411] hover:text-[#F7F2E7] transition-colors">
            Contact the studio <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
