import React from 'react';
import { MusicHouseDiscIcon } from './VinylMarks';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Disc Cutting', href: '#disc-cutting' },
  { label: 'Transfers', href: '#transfers' },
  { label: 'Vinyl Manufacturing', href: '#vinyl-manufacturing' },
  { label: 'Reggae Catalogue', href: '#reggae-catalogue' },
  { label: 'Digital Store', href: '#digital-store' },
  { label: 'Merchandise', href: '#merchandise' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#151310] text-[#EDE4D2] py-14">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#F7F2E7]/12">
          {/* Brand Lockup with Orange Music House Disc */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <MusicHouseDiscIcon className="w-10 h-10 shrink-0" />
              <span className="font-serif text-xl font-bold text-[#F7F2E7] tracking-tight">
                Music House
              </span>
            </a>
            <p className="text-sm text-[#EDE4D2]/75 max-w-sm leading-relaxed">
              Independent London dubplate and disc cutting, rooted in sound-system culture.
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#B8913A] mb-4">
              Sections
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#EDE4D2]/80 hover:text-[#F7F2E7] hover:underline underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Address & Hours */}
          <div className="md:col-span-3 space-y-2 text-sm">
            <p className="font-mono text-xs uppercase tracking-widest text-[#B8913A] mb-4">
              Music House Studio
            </p>
            <p className="text-[#EDE4D2]/85 leading-relaxed">
              Millmead Business Centre, Mill Mead Rd
              <br />
              London N17 9QU · Tottenham Hale
            </p>
            <p className="pt-1">
              <a
                href="tel:+442088082571"
                className="font-mono text-[#F7F2E7] hover:text-[#B8913A] underline underline-offset-4 tabular-nums"
              >
                +44 20 8808 2571
              </a>
            </p>
            <p className="text-xs text-[#EDE4D2]/65 tabular-nums">Monday–Friday, 10 AM–6 PM</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EDE4D2]/60">
          <p>© {new Date().getFullYear()} Music House, London.</p>
          <p className="font-mono">Tottenham Hale · London N17 9QU</p>
        </div>
      </div>
    </footer>
  );
};
