import { useState } from 'react';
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
import { Footer } from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('Disc Cutting');

  const scrollToContact = (service?: string) => {
    if (service) {
      setSelectedService(service);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#EDE4D2] text-[#171411]">
      <Header onRequestQuote={() => scrollToContact('Disc Cutting')} />

      <main className="flex-1">
        <HeroSection
          onRequestQuote={() => scrollToContact('Disc Cutting')}
          onDiscussProject={() => scrollToContact('General Enquiry')}
        />
        <DiscCuttingSection onSelectService={(service) => scrollToContact(service)} />
        <DigitalStoreSection />
        <TransfersSection onSelectService={(service) => scrollToContact(service)} />
        <VinylManufacturingSection onSelectService={(service) => scrollToContact(service)} />
        <ReggaeCatalogueSection onSelectService={(service) => scrollToContact(service)} />
        <MerchandiseSection onSelectService={(service) => scrollToContact(service)} />
        <AboutSection />
        <ContactQuoteSection selectedService={selectedService} />
      </main>

      <Footer />
    </div>
  );
}
