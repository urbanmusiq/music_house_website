import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { MusicHouseDiscIcon } from './VinylMarks';

interface NavLinkItem {
  label: string;
  href: string;
}

const PRIMARY_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#/' },
  { label: 'Disc Cutting', href: '#/disc-cutting' },
  { label: 'Packages', href: '#/packages' },
  { label: 'Record Store', href: '#/record-store' },
  { label: 'Transfers', href: '#/transfers' },
  { label: 'Vinyl Manufacturing', href: '#/vinyl-manufacturing' },
  { label: 'Contact', href: '#/contact' },
];

const MORE_LINKS: NavLinkItem[] = [
  { label: 'Reggae Catalogue', href: '#/reggae-catalogue' },
  { label: 'Merchandise', href: '#/merchandise' },
  { label: 'About Music House', href: '#/about' },
];

const ALL_LINKS = [...PRIMARY_LINKS, ...MORE_LINKS];

interface HeaderProps {
  onRequestQuote: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onRequestQuote }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
    setMoreOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F2E7]/95 backdrop-blur-sm border-b border-[#171411]/15">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 min-h-16 flex items-center justify-between gap-4">
        <a
          href="#/"
          onClick={handleLinkClick}
          className="flex items-center gap-2 shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C44C22]"
        >
          <MusicHouseDiscIcon className="w-8 h-8 shrink-0" />
          <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#171411]">
            Music House
          </span>
        </a>

        <nav aria-label="Primary" className="hidden xl:flex items-center gap-3 text-[11px] font-semibold text-[#3F3932]">
          {PRIMARY_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap py-2 hover:text-[#C44C22] underline-offset-4 hover:underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C44C22]"
            >
              {item.label}
            </a>
          ))}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((open) => !open)}
              aria-expanded={moreOpen}
              className="inline-flex items-center gap-1 whitespace-nowrap py-2 hover:text-[#C44C22] cursor-pointer"
            >
              More <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {moreOpen && (
              <div className="absolute right-0 top-full mt-2 min-w-52 bg-[#F7F2E7] border border-[#171411]/20 shadow-xl py-2">
                {MORE_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleLinkClick}
                    className="block px-4 py-2.5 text-sm hover:text-[#C44C22] hover:bg-[#EDE4D2]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestQuote}
            className="whitespace-nowrap px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold bg-[#C44C22] text-[#F7F2E7] hover:bg-[#A83E19] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171411]"
          >
            Request a quote
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden p-2 text-[#171411] border border-[#171411]/20 hover:border-[#171411]/50 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C44C22]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav aria-label="Mobile Navigation" className="xl:hidden bg-[#F7F2E7] border-t border-[#171411]/15 px-4 sm:px-6 py-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1">
            {ALL_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-3 text-sm font-medium text-[#171411] hover:text-[#C44C22] border-b border-[#171411]/10"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
