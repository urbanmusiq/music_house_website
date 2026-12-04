import React from 'react';
import { ArrowRight, Info } from 'lucide-react';

interface CatalogueAndMerchSectionProps {
  onSelectService: (service: string) => void;
}

export const ReggaeCatalogueSection: React.FC<CatalogueAndMerchSectionProps> = ({
  onSelectService,
}) => (
  <section
    id="reggae-catalogue"
    className="py-16 sm:py-24 bg-[#F7F2E7] border-b border-[#171411]/15"
  >
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-[#6F6E2E]">
            05 · Reggae Catalogue
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#171411] tracking-tight">
            Historical Jamaican Reggae Catalogues
          </h2>
          <div className="double-rule w-20" aria-hidden="true" />
        </div>
        <div className="lg:col-span-7 bg-[#EDE4D2] border border-[#171411]/20 p-7 sm:p-10 space-y-5">
          <p className="font-mono text-xs uppercase tracking-wider text-[#554D44]">
            Independent Distribution
          </p>
          <p className="text-base sm:text-lg text-[#171411] leading-relaxed">
            Music House independently distributes historical Jamaican reggae catalogues.
          </p>
          <p className="text-sm sm:text-base text-[#3F3932] leading-relaxed">
            This service is separate from the Music House merchandise range.
          </p>
          <div className="pt-2 border-t border-[#171411]/15">
            <button
              type="button"
              onClick={() => onSelectService('Reggae Catalogue Enquiry')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#6F6E2E] text-[#F7F2E7] text-xs font-semibold tracking-wide hover:bg-[#5B5A24] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Enquire about catalogue distribution</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const MerchandiseSection: React.FC<CatalogueAndMerchSectionProps> = ({
  onSelectService,
}) => {
  const products = [
    { title: 'Music House T-shirt', description: 'Music House branded T-shirts.', image: '/src/assets/images/merch_tshirt_bw_logo_1796389898976.jpg', alt: 'Music House T-shirt concept' },
    { title: 'Music House Cap', description: 'Music House branded headwear.', image: '/src/assets/images/merch_hat_music_house_1796389682631.jpg', alt: 'Black cap with the Music House logo' },
    { title: 'Music House Mug', description: 'Music House branded mug.', image: '/src/assets/images/merch_mug_music_house_1796389683163.jpg', alt: 'Dark travel mug with the Music House logo' },
    { title: 'Music House Keyring', description: 'Metal bottle-opener keyring with the Music House logo.', image: '/src/assets/images/merch_bottle_opener_keyring_music_house.jpg', alt: 'Silver bottle-opener keyring with centred Music House logo' },
  ];

  return (
    <section id="merchandise" className="py-16 sm:py-24 bg-[#F7F2E7] border-b border-[#171411]/15">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C44C22]">06 · Music House Merchandise</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#171411] tracking-tight">Branded goods, rooted in music culture.</h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#3F3932] leading-relaxed lg:text-right">
              Music House caps, travel mugs and bottle-opener keyrings, alongside branded T-shirts. This is a merchandise shop — not a record shop.
            </p>
          </div>
        </div>
        <div className="double-rule mb-8" aria-hidden="true" />
        <div role="note" className="mb-8 border border-[#171411]/25 bg-[#EDE4D2] p-4 sm:p-5 flex items-start gap-3.5">
          <Info className="w-5 h-5 text-[#C44C22] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-[#171411] leading-relaxed">
            <strong>Merchandise concept:</strong> These are visual mock-ups, not a live shop. Prices, stock, sizes, ordering and payment have not been set up.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <article key={product.title} className="bg-[#EDE4D2] border border-[#171411]/20 p-4 sm:p-5 flex flex-col">
              <div className="flex items-baseline justify-between border-b border-[#171411]/12 pb-3 mb-4">
                <span className="font-mono text-[11px] text-[#554D44] uppercase tabular-nums">Item {String(index + 1).padStart(2, '0')}</span>
                <span className="font-mono text-[10px] text-[#6F6E2E] uppercase tracking-wider">Mock-up</span>
              </div>
              <div className="bg-[#F7F2E7] border border-[#171411]/15 aspect-[4/3] p-3 mb-4 flex items-center justify-center">
                <img
                  src={`${import.meta.env.BASE_URL}${product.image.startsWith("/") ? product.image.slice(1) : product.image}`}
                  alt={product.alt}
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#171411]">{product.title}</h3>
              <p className="text-sm text-[#3F3932] leading-relaxed mt-2">{product.description}</p>
              <button type="button" onClick={() => onSelectService('Merchandise Enquiry')} className="mt-5 inline-flex items-center justify-between gap-3 px-4 py-2.5 bg-[#171411] text-[#F7F2E7] text-xs font-semibold hover:bg-[#C44C22] transition-colors cursor-pointer">
                <span>Enquire about merchandise</span><ArrowRight className="w-4 h-4" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
