import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Info,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';

interface CatalogueAndMerchSectionProps {
  onSelectService: (service: string) => void;
}

const HatSpecimenIllustration: React.FC = () => (
  <svg
    viewBox="0 0 220 150"
    className="w-full h-36"
    fill="none"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M52 92 C52 54, 78 36, 110 36 C142 36, 168 54, 168 92"
      stroke="#171411"
      strokeWidth="2"
      fill="#EDE4D2"
    />
    <path d="M110 36 V92" stroke="#171411" strokeWidth="1" strokeDasharray="3 3" />
    <path
      d="M46 92 C78 88, 146 88, 186 100 C192 102, 190 110, 178 111 C146 106, 84 106, 46 102 Z"
      fill="#171411"
    />
    <circle cx="110" cy="34" r="3" fill="#171411" />
    {/* Mini Orange Label Crest */}
    <circle cx="110" cy="66" r="11" fill="#C44C22" stroke="#171411" strokeWidth="1.2" />
    <circle cx="110" cy="66" r="2.2" fill="#F7F2E7" />
  </svg>
);

const MugSpecimenIllustration: React.FC = () => (
  <svg
    viewBox="0 0 220 150"
    className="w-full h-36"
    fill="none"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="68"
      y="38"
      width="74"
      height="82"
      rx="4"
      fill="#F7F2E7"
      stroke="#171411"
      strokeWidth="2"
    />
    <path
      d="M142 52 H155 C166 52, 172 60, 172 72 C172 84, 166 94, 155 94 H142"
      stroke="#171411"
      strokeWidth="2"
      fill="none"
    />
    <ellipse cx="105" cy="38" rx="37" ry="6" fill="#EDE4D2" stroke="#171411" strokeWidth="1.5" />
    {/* Music House Disc Print on Mug */}
    <circle cx="105" cy="79" r="19" fill="#171411" />
    <circle cx="105" cy="79" r="8.5" fill="#C44C22" />
    <circle cx="105" cy="79" r="2" fill="#F7F2E7" />
  </svg>
);

const ShirtSpecimenIllustration: React.FC = () => (
  <svg
    viewBox="0 0 220 150"
    className="w-full h-36"
    fill="none"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M78 30 L52 46 L36 68 L54 80 L68 66 V122 H152 V66 L166 80 L184 68 L168 46 L142 30 C134 38, 122 42, 110 42 C98 42, 86 38, 78 30 Z"
      fill="#EDE4D2"
      stroke="#171411"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M84 32 C94 42, 126 42, 136 32"
      stroke="#171411"
      strokeWidth="1.2"
      fill="none"
    />
    {/* Music House Emblem Print */}
    <circle cx="110" cy="76" r="17" fill="#171411" />
    <circle cx="110" cy="76" r="7.5" fill="#C44C22" />
    <circle cx="110" cy="76" r="1.8" fill="#F7F2E7" />
  </svg>
);

const KeyringSpecimenIllustration: React.FC = () => (
  <svg
    viewBox="0 0 220 150"
    className="w-full h-36"
    fill="none"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="144" cy="48" r="22" stroke="#B8913A" strokeWidth="4" />
    <path d="M126 62 L112 76" stroke="#B8913A" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="90" cy="96" r="32" fill="#171411" />
    <circle cx="90" cy="96" r="25" stroke="#2D2720" strokeWidth="0.9" />
    <circle cx="90" cy="96" r="14" fill="#C44C22" />
    <circle cx="90" cy="96" r="3" fill="#F7F2E7" />
  </svg>
);

interface MerchProduct {
  id: string;
  title: string;
  plate: string;
  priceGbp: number;
  summary: string;
  optionLabel: string;
  options: string[];
  imageSrc: string;
  imageAlt: string;
  illustration: React.ReactNode;
}

const MERCH_ITEMS: MerchProduct[] = [
  {
    id: 'hats',
    title: 'Hats',
    plate: 'Item 01',
    priceGbp: 22.0,
    summary: 'Branded Music House studio headwear with Orange Label crest.',
    optionLabel: 'Fit / Finish',
    options: ['One Size · Black', 'One Size · Ecru'],
    imageSrc: '/src/assets/images/merch_hat_music_house_1796389682631.jpg',
    imageAlt: 'Washed charcoal-black cotton cap embroidered with the Orange Music House label emblem',
    illustration: <HatSpecimenIllustration />,
  },
  {
    id: 'mugs',
    title: 'Mugs',
    plate: 'Item 02',
    priceGbp: 14.0,
    summary: 'Branded Music House ceramic studio mug with classic emblem.',
    optionLabel: 'Edition',
    options: ['11oz · Ivory', '11oz · Lacquer'],
    imageSrc: '/src/assets/images/merch_mug_music_house_1796389683163.jpg',
    imageAlt: 'Matte warm-ivory stoneware mug printed with the black ink Music House illustration',
    illustration: <MugSpecimenIllustration />,
  },
  {
    id: 't-shirts',
    title: 'T-shirts',
    plate: 'Item 03',
    priceGbp: 28.0,
    summary: 'White heavyweight studio T-shirt printed with the black-and-white Music House logo.',
    optionLabel: 'Size',
    options: ['S', 'M', 'L', 'XL'],
    imageSrc: '/src/assets/images/merch_tshirt_bw_logo_1796389898976.jpg',
    imageAlt:
      'Crisp white cotton T-shirt printed on the chest with the black-and-white Music House Eden Grove logo',
    illustration: <ShirtSpecimenIllustration />,
  },
  {
    id: 'keyrings',
    title: 'Keyrings',
    plate: 'Item 04',
    priceGbp: 9.0,
    summary: 'Brushed metal bottle-opener keyring engraved with the Music House logo.',
    optionLabel: 'Finish',
    options: ['Brushed Steel · Engraved', 'Polished Chrome · Engraved'],
    imageSrc: '/src/assets/images/merch_bottle_opener_keyring_1796390318870.jpg',
    imageAlt:
      'Brushed silver metal bottle-opener keyring engraved with the Music House logo',
    illustration: <KeyringSpecimenIllustration />,
  },
];

interface MerchBagEntry {
  product: MerchProduct;
  variant: string;
  quantity: number;
}

export const ReggaeCatalogueSection: React.FC<CatalogueAndMerchSectionProps> = ({
  onSelectService,
}) => {
  return (
    <section
      id="reggae-catalogue"
      className="py-16 sm:py-24 bg-[#F7F2E7] border-b border-[#171411]/15"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#6F6E2E]">
              04 · Reggae Catalogue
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
              Separate from studio cutting and branded merchandise, Music House handles the
              independent distribution of historical Jamaican reggae catalogues.
            </p>
            <p className="text-sm sm:text-base text-[#3F3932] leading-relaxed">
              Enquiries regarding catalogue distribution are handled directly by the studio.
            </p>

            <div className="pt-2 border-t border-[#171411]/15 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-xs text-[#554D44]">
                Direct studio distribution enquiries
              </span>
              <button
                type="button"
                onClick={() => onSelectService('Reggae Catalogue Enquiry')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#6F6E2E] text-[#F7F2E7] text-xs font-semibold tracking-wide hover:bg-[#5B5A24] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171411]"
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
};

export const MerchandiseSection: React.FC<CatalogueAndMerchSectionProps> = ({
  onSelectService,
}) => {
  const products = [
    {
      title: 'Music House Cap',
      description: 'Music House branded headwear.',
      image: '/assets/aistudio/merch_music_house_cap.jpg',
      alt: 'Black cap with the Music House logo',
      note: 'Product concept',
    },
    {
      title: 'Music House Mug',
      description: 'Music House branded mug.',
      image: '/assets/aistudio/merch_music_house_mug.jpg',
      alt: 'Dark travel mug with the Music House logo',
      note: 'Product concept',
    },
    {
      title: 'Music House Keyring',
      description: 'Metal bottle-opener keyring with the Music House logo.',
      image: '/assets/aistudio/merch_music_house_keyring.png',
      alt: 'Silver bottle-opener keyring with centred Music House logo',
      note: 'Product concept',
    },
    {
      title: 'Music House T-shirt',
      description: 'Music House branded T-shirts.',
      image: '/src/assets/images/merch_tshirt_bw_logo_1796389898976.jpg',
      alt: 'Music House T-shirt concept',
      note: 'Product concept',
    },
  ];

  return (
    <section
      id="merchandise"
      className="py-16 sm:py-24 bg-[#F7F2E7] border-b border-[#171411]/15"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C44C22]">
              06 · Music House Merchandise
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#171411] tracking-tight">
              Branded goods, rooted in music culture.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#3F3932] leading-relaxed lg:text-right">
              The Music House merchandise range includes hats, mugs and T-shirts, with a keyring
              concept shown here too. This shop is for merchandise only — not record sales.
            </p>
          </div>
        </div>

        <div className="double-rule mb-8" aria-hidden="true" />

        <div
          role="note"
          className="mb-8 border border-[#171411]/25 bg-[#EDE4D2] p-4 sm:p-5 flex items-start gap-3.5"
        >
          <Info className="w-5 h-5 text-[#C44C22] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-[#171411] leading-relaxed">
            <strong>Merchandise concept:</strong> These are visual mock-ups, not a live shop.
            Prices, stock, sizes, ordering and payment have not been set up.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <article
              key={product.title}
              className="bg-[#EDE4D2] border border-[#171411]/20 p-4 sm:p-5 flex flex-col"
            >
              <div className="flex items-baseline justify-between border-b border-[#171411]/12 pb-3 mb-4">
                <span className="font-mono text-[11px] text-[#554D44] uppercase tabular-nums">
                  Item {String(index + 1).padStart(2, '0')}
                </span>
                <span className="font-mono text-[10px] text-[#6F6E2E] uppercase tracking-wider">
                  {product.note}
                </span>
              </div>
              <div className="bg-[#F7F2E7] border border-[#171411]/15 aspect-[4/3] p-3 mb-4 flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.alt}
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#171411]">{product.title}</h3>
              <p className="text-sm text-[#3F3932] leading-relaxed mt-2">{product.description}</p>
              <button
                type="button"
                onClick={() => onSelectService('Merchandise Enquiry')}
                className="mt-5 inline-flex items-center justify-between gap-3 px-4 py-2.5 bg-[#171411] text-[#F7F2E7] text-xs font-semibold hover:bg-[#C44C22] transition-colors cursor-pointer"
              >
                <span>Enquire about merchandise</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
