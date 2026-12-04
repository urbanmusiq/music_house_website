import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MusicHouseDiscIcon } from './VinylMarks';

interface NavLinkItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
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

interface HeaderProps {
  onRequestQuote: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onRequestQuote }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F2E7]/95 backdrop-blur-sm border-b border-[#171411]/15">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark + Orange Music House Label Mark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C44C22]"
        >
          <MusicHouseDiscIcon className="w-8 h-8 shrink-0" />
          <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#171411]">
            Music House
          </span>
        </a>

        {/* Zone 2: Single-line Editorial Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden xl:flex items-center gap-4 text-[13px] font-medium text-[#3F3932]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#C44C22] underline-offset-4 hover:underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C44C22]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestQuote}
            className="whitespace-nowrap shrink-0 px-4 py-2 text-xs sm:text-sm font-semibold bg-[#C44C22] text-[#F7F2E7] hover:bg-[#A83E19] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171411]"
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

      {/* Responsive Drawer for Tablet & Mobile */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="xl:hidden bg-[#F7F2E7] border-t border-[#171411]/15 px-4 sm:px-6 py-4"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-2.5 px-2 text-sm font-medium text-[#171411] hover:text-[#C44C22] border-b border-[#171411]/10 whitespace-nowrap"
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
