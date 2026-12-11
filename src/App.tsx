import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { DiscCuttingSection } from './components/DiscCuttingSection';
import { VinylManufacturingSection } from './components/VinylManufacturingSection';
import { TransfersSection } from './components/TransfersSection';
import { DigitalStoreSection } from './components/DigitalStoreSection';
import {
  ReggaeCatalogueSection,
  MerchandiseSection,
} from './components/CatalogueAndMerchSection';
import { AboutSection } from './components/AboutSection';
import { ContactQuoteSection } from './components/ContactQuoteSection';
import { PackagesSection } from './components/PackagesSection';
import { Footer } from './components/Footer';

type Page =
  | 'home'
  | 'disc-cutting'
  | 'packages'
  | 'record-store'
  | 'transfers'
  | 'vinyl-manufacturing'
  | 'reggae-catalogue'
  | 'merchandise'
  | 'about'
  | 'contact';

const PAGE_TITLES: Record<Page, string> = {
  home: 'Home',
  'disc-cutting': 'Disc Cutting',
  packages: 'Purchase Packages',
  'record-store': 'Record Store',
  transfers: 'Recording Transfers',
  'vinyl-manufacturing': 'Vinyl Manufacturing',
  'reggae-catalogue': 'Reggae Catalogue',
  merchandise: 'Merchandise',
  about: 'About Music House',
  contact: 'Contact & Quotes',
};

function readPage(): Page {
  const path = window.location.hash.replace(/^#/, '').replace(/^\//, '').split('?')[0];
  const validPages: Page[] = [
    'home',
    'disc-cutting',
    'packages',
    'record-store',
    'transfers',
    'vinyl-manufacturing',
    'reggae-catalogue',
    'merchandise',
    'about',
    'contact',
  ];
  return validPages.includes(path as Page) ? (path as Page) : 'home';
}

export default function App() {
  const [page, setPage] = useState<Page>(readPage);
  const [selectedService, setSelectedService] = useState('Disc Cutting');

  useEffect(() => {
    const syncPage = () => {
      setPage(readPage());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', syncPage);
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/');
    }
    return () => window.removeEventListener('hashchange', syncPage);
  }, []);

  useEffect(() => {
    document.title = `${PAGE_TITLES[page]} | Music House — London`;
  }, [page]);

  const navigate = (nextPage: Page, service?: string) => {
    if (service) setSelectedService(service);
    const nextHash = nextPage === 'home' ? '#/' : `#/${nextPage}`;
    if (window.location.hash === nextHash) {
      setPage(nextPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = nextHash;
    }
  };

  const requestQuote = (service = 'Disc Cutting') => navigate('contact', service);

  return (
    <div className="min-h-screen flex flex-col bg-[#EDE4D2] text-[#171411]">
      <Header onRequestQuote={() => requestQuote()} />

      <main className="flex-1">
        {page === 'home' && (
          <HeroSection
            onRequestQuote={() => requestQuote('Disc Cutting')}
            onDiscussProject={() => requestQuote('General Enquiry')}
          />
        )}
        {page === 'packages' && <PackagesSection />}
        {page === 'disc-cutting' && (
          <DiscCuttingSection onSelectService={(service) => requestQuote(service)} />
        )}
        {page === 'record-store' && <DigitalStoreSection />}
        {page === 'transfers' && (
          <TransfersSection onSelectService={(service) => requestQuote(service)} />
        )}
        {page === 'vinyl-manufacturing' && (
          <VinylManufacturingSection onSelectService={(service) => requestQuote(service)} />
        )}
        {page === 'reggae-catalogue' && (
          <ReggaeCatalogueSection onSelectService={(service) => requestQuote(service)} />
        )}
        {page === 'merchandise' && (
          <MerchandiseSection onSelectService={(service) => requestQuote(service)} />
        )}
        {page === 'about' && <AboutSection />}
        {page === 'contact' && <ContactQuoteSection selectedService={selectedService} />}
      </main>

      <Footer />
    </div>
  );
}
