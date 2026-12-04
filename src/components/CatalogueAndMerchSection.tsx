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
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() =>
    Object.fromEntries(MERCH_ITEMS.map((item) => [item.id, item.options[0]]))
  );
  const [merchBag, setMerchBag] = useState<MerchBagEntry[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [demoOrderConfirmed, setDemoOrderConfirmed] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const totalCount = useMemo(
    () => merchBag.reduce((sum, entry) => sum + entry.quantity, 0),
    [merchBag]
  );

  const subtotalGbp = useMemo(
    () => merchBag.reduce((sum, entry) => sum + entry.product.priceGbp * entry.quantity, 0),
    [merchBag]
  );

  const handleSelectVariant = (productId: string, variant: string) => {
    setSelectedVariants((prev) => ({ ...prev, [productId]: variant }));
  };

  const handleAddToBag = (product: MerchProduct) => {
    const variant = selectedVariants[product.id] ?? product.options[0];
    setDemoOrderConfirmed(false);
    setMerchBag((prev) => {
      const idx = prev.findIndex(
        (entry) => entry.product.id === product.id && entry.variant === variant
      );
      if (idx !== -1) {
        return prev.map((entry, i) =>
          i === idx ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { product, variant, quantity: 1 }];
    });
  };

  const handleAdjustQty = (productId: string, variant: string, delta: number) => {
    setMerchBag((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId && entry.variant === variant
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveEntry = (productId: string, variant: string) => {
    setMerchBag((prev) =>
      prev.filter((entry) => !(entry.product.id === productId && entry.variant === variant))
    );
  };

  const handleResetDemoBag = () => {
    setMerchBag([]);
    setDemoOrderConfirmed(false);
    setBagOpen(false);
  };

  return (
    <section
      id="merchandise"
      className="py-16 sm:py-24 bg-[#F7F2E7] border-b border-[#171411]/15"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C44C22]">
              06 · Merchandise (Mockup)
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#171411] tracking-tight">
              Studio Branded Merchandise Shop
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4">
            <p className="text-base text-[#3F3932] leading-relaxed lg:text-right">
              Music House branded merchandise only — kept distinct from our reggae catalogue
              distribution and digital record store.
            </p>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#171411] text-[#F7F2E7] text-xs font-semibold hover:bg-[#C44C22] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="tabular-nums">
                Merch Bag ({totalCount})
                {totalCount > 0 ? ` · £${subtotalGbp.toFixed(2)}` : ''}
              </span>
            </button>
          </div>
        </div>

        <div className="double-rule mb-8" aria-hidden="true" />

        {/* Clear Merch Shop Mockup Notice */}
        <div
          role="note"
          className="mb-10 border border-[#171411]/25 bg-[#EDE4D2] p-4 sm:p-5 flex items-start gap-3.5"
        >
          <Info className="w-5 h-5 text-[#C44C22] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-[#171411] leading-relaxed">
            <strong>Merch Shop Mockup Notice:</strong> The prices, size/edition selectors, and
            merchandise bag below are a visual storefront prototype only—no live stock or payment
            processing is connected yet.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {MERCH_ITEMS.map((item) => {
            const activeVariant = selectedVariants[item.id] ?? item.options[0];
            const inBagEntry = merchBag.find(
              (entry) => entry.product.id === item.id && entry.variant === activeVariant
            );

            return (
              <article
                key={item.id}
                className="bg-[#EDE4D2] border border-[#171411]/20 p-6 flex flex-col justify-between shadow-[0_10px_26px_-14px_rgba(23,20,17,0.28)]"
              >
                <div>
                  <div className="flex items-baseline justify-between border-b border-[#171411]/12 pb-3 mb-5">
                    <div>
                      <span className="font-mono text-[11px] text-[#554D44] uppercase tabular-nums block">
                        {item.plate}
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-[#171411]">{item.title}</h3>
                    </div>
                    <span className="font-mono text-xl font-bold text-[#171411] tabular-nums">
                      £{item.priceGbp.toFixed(2)}
                    </span>
                  </div>

                  <div className="bg-[#151310] p-2 border border-[#2C2620] mb-5">
                    <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#F7F2E7]">
                      {!failedImages[item.id] ? (
                        <img
                          src={item.imageSrc}
                          alt={item.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-3">
                          {item.illustration}
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-[#3F3932] leading-relaxed mb-5">{item.summary}</p>

                  {/* Variant / Size Selector */}
                  <div className="space-y-2 mb-6">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#554D44]">
                      {item.optionLabel}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.options.map((option) => {
                        const selected = activeVariant === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => handleSelectVariant(item.id, option)}
                            className={`px-3 py-1.5 font-mono text-xs border transition-colors cursor-pointer whitespace-nowrap ${
                              selected
                                ? 'bg-[#171411] text-[#F7F2E7] border-[#171411]'
                                : 'bg-[#F7F2E7] text-[#3F3932] border-[#171411]/25 hover:border-[#171411]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#171411]/12 space-y-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleAddToBag(item)}
                      className="flex-1 py-2.5 px-4 bg-[#C44C22] text-[#F7F2E7] text-xs font-semibold hover:bg-[#A83E19] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {inBagEntry
                        ? `Add another (${inBagEntry.quantity} in bag)`
                        : `Add to bag · £${item.priceGbp.toFixed(2)}`}
                    </button>

                    {inBagEntry && (
                      <button
                        type="button"
                        onClick={() => setBagOpen(true)}
                        className="py-2.5 px-3 bg-[#171411] text-[#F7F2E7] text-xs font-semibold hover:bg-[#3F3932] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        View bag
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService('Merchandise')}
                    className="text-xs font-medium text-[#554D44] hover:text-[#171411] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Custom or bulk studio merch enquiry
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Slide-Over Merch Bag Mockup Drawer */}
      {bagOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-label="Merchandise Bag Mockup"
        >
          <div className="w-full max-w-md bg-[#F7F2E7] text-[#171411] h-full flex flex-col border-l border-[#171411]/20 shadow-2xl">
            <div className="px-6 py-5 border-b border-[#171411]/15 flex items-center justify-between bg-[#EDE4D2]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#C44C22]">
                  Mockup Storefront
                </p>
                <h3 className="font-serif text-xl font-bold text-[#171411]">
                  Studio Merchandise Bag
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                aria-label="Close merchandise bag"
                className="p-2 border border-[#171411]/20 text-[#171411] hover:border-[#171411] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {demoOrderConfirmed ? (
                <div className="border border-[#6F6E2E]/40 bg-[#EDE4D2] p-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#6F6E2E] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-serif text-lg font-bold text-[#171411]">
                        Mockup Merch Order #MH-MERCH-01
                      </h4>
                      <p className="text-xs text-[#3F3932] mt-1 leading-relaxed">
                        This is a storefront mockup only—no payment has been taken and no physical
                        stock is reserved.
                      </p>
                    </div>
                  </div>

                  <ul className="divide-y divide-[#171411]/12 border-t border-[#171411]/12 text-xs">
                    {merchBag.map((entry) => (
                      <li
                        key={`${entry.product.id}-${entry.variant}`}
                        className="py-2.5 flex items-center justify-between gap-2"
                      >
                        <span className="font-medium text-[#171411]">
                          {entry.quantity} × {entry.product.title} ({entry.variant})
                        </span>
                        <span className="font-mono tabular-nums">
                          £{(entry.product.priceGbp * entry.quantity).toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={handleResetDemoBag}
                    className="w-full py-2.5 bg-[#171411] text-[#F7F2E7] text-xs font-semibold hover:bg-[#C44C22] transition-colors cursor-pointer"
                  >
                    Reset merch bag
                  </button>
                </div>
              ) : merchBag.length === 0 ? (
                <div className="py-12 text-center space-y-3 border border-dashed border-[#171411]/20 p-6">
                  <ShoppingBag className="w-8 h-8 text-[#554D44] mx-auto" aria-hidden="true" />
                  <p className="font-serif text-lg text-[#171411]">Your merch bag is empty</p>
                  <p className="text-xs text-[#554D44] leading-relaxed">
                    Select a Hat, Mug, T-shirt, or Keyring option and click &ldquo;Add to
                    bag&rdquo; to preview the studio merchandise checkout flow.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#171411]/12">
                  {merchBag.map((entry) => (
                    <li
                      key={`${entry.product.id}-${entry.variant}`}
                      className="py-4 flex items-start justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <div>
                          <p className="font-serif text-base font-bold text-[#171411]">
                            {entry.product.title}
                          </p>
                          <p className="font-mono text-xs text-[#554D44] mt-0.5">
                            {entry.variant} · £{entry.product.priceGbp.toFixed(2)} each
                          </p>
                        </div>

                        <div className="inline-flex items-center border border-[#171411]/25 bg-[#EDE4D2]">
                          <button
                            type="button"
                            onClick={() => handleAdjustQty(entry.product.id, entry.variant, -1)}
                            aria-label={`Decrease ${entry.product.title} quantity`}
                            className="p-1.5 text-[#171411] hover:bg-[#171411] hover:text-[#F7F2E7] transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 font-mono text-xs font-semibold tabular-nums">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleAdjustQty(entry.product.id, entry.variant, 1)}
                            aria-label={`Increase ${entry.product.title} quantity`}
                            className="p-1.5 text-[#171411] hover:bg-[#171411] hover:text-[#F7F2E7] transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-mono text-sm font-medium text-[#171411] tabular-nums">
                          £{(entry.product.priceGbp * entry.quantity).toFixed(2)}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveEntry(entry.product.id, entry.variant)}
                          aria-label={`Remove ${entry.product.title} from bag`}
                          className="p-1.5 text-[#554D44] hover:text-[#C44C22] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {merchBag.length > 0 && !demoOrderConfirmed && (
              <div className="p-6 border-t border-[#171411]/15 bg-[#EDE4D2] space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#554D44]">
                    Demo Subtotal ({totalCount} {totalCount === 1 ? 'item' : 'items'})
                  </span>
                  <span className="font-mono text-xl font-bold text-[#171411] tabular-nums">
                    £{subtotalGbp.toFixed(2)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setDemoOrderConfirmed(true)}
                  className="w-full py-3 bg-[#C44C22] text-[#F7F2E7] text-sm font-semibold hover:bg-[#A83E19] transition-colors cursor-pointer"
                >
                  Preview demo order
                </button>
                <p className="font-mono text-[11px] text-[#554D44] text-center">
                  Visual mockup only · No live payment processed
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
