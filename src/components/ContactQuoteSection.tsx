import React, { useEffect, useState } from 'react';
import { CheckCircle2, Info, MapPin, Phone, Clock } from 'lucide-react';

interface ContactQuoteSectionProps {
  selectedService: string;
}

const SERVICE_OPTIONS = [
  'Disc Cutting',
  'Vinyl Manufacturing',
  'Recording Transfers',
  'Reggae Catalogue Enquiry',
  'Record Store Enquiry',
  'Merchandise',
  'General Enquiry',
];

interface FormValues {
  name: string;
  email: string;
  artistLabel: string;
  serviceRequired: string;
  quantity: string;
  desiredDeadline: string;
  projectDetails: string;
}

export const ContactQuoteSection: React.FC<ContactQuoteSectionProps> = ({
  selectedService,
}) => {
  const [form, setForm] = useState<FormValues>({
    name: '',
    email: '',
    artistLabel: '',
    serviceRequired: selectedService || 'Disc Cutting',
    quantity: '',
    desiredDeadline: '',
    projectDetails: '',
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedPreview, setSubmittedPreview] = useState<FormValues | null>(null);

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, serviceRequired: selectedService }));
    }
  }, [selectedService]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setErrorMsg('Please enter your name before previewing the quote sheet.');
      return;
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!form.projectDetails.trim()) {
      setErrorMsg('Please include brief details about your project.');
      return;
    }

    setErrorMsg(null);
    setSubmittedPreview({ ...form });
  };

  const handleReset = () => {
    setSubmittedPreview(null);
    setErrorMsg(null);
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-[#F7F2E7] border-b border-[#171411]/15"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C44C22]">
              08 · Contact &amp; Quotes
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#171411] tracking-tight">
              Every project is different — request a quote.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#3F3932] leading-relaxed">
              Reach Music House Studio directly by telephone during studio hours or review the
              project quote form layout below.
            </p>
          </div>
        </div>

        <div className="double-rule mb-12" aria-hidden="true" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Studio Details Plate (Strictly Verified Details Only) */}
          <aside className="lg:col-span-5 bg-[#151310] text-[#F7F2E7] p-7 sm:p-9 border border-[#2C2620] shadow-[0_20px_44px_-16px_rgba(21,19,16,0.42)] space-y-8">
            <div className="border-b border-[#F7F2E7]/15 pb-5">
              <p className="font-mono text-xs uppercase tracking-widest text-[#B8913A]">
                Studio Address &amp; Telephone
              </p>
              <h3 className="font-serif text-2xl font-bold text-[#F7F2E7] mt-2">
                Music House Studio
              </h3>
            </div>

            <dl className="space-y-6 text-sm sm:text-base">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#B8913A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#EDE4D2]/60">
                    Address
                  </dt>
                  <dd className="mt-1 text-[#F7F2E7] leading-relaxed">
                    Millmead Business Centre
                    <br />
                    Mill Mead Rd
                    <br />
                    London N17 9QU
                    <br />
                    Tottenham Hale
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-[#F7F2E7]/12">
                <Phone className="w-5 h-5 text-[#B8913A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#EDE4D2]/60">
                    Telephone
                  </dt>
                  <dd className="mt-1">
                    <a
                      href="tel:+442088082571"
                      className="font-mono text-lg font-medium text-[#F7F2E7] hover:text-[#B8913A] underline underline-offset-4 transition-colors tabular-nums"
                    >
                      +44 20 8808 2571
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-[#F7F2E7]/12">
                <Clock className="w-5 h-5 text-[#B8913A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#EDE4D2]/60">
                    Opening Hours
                  </dt>
                  <dd className="mt-1 text-[#F7F2E7] tabular-nums">
                    Monday–Friday, 10 AM–6 PM
                  </dd>
                </div>
              </div>
            </dl>
          </aside>

          {/* Right Project Quote Form */}
          <div className="lg:col-span-7 bg-[#EDE4D2] border border-[#171411]/20 p-6 sm:p-9 shadow-[0_12px_30px_-14px_rgba(23,20,17,0.22)]">
            {/* Mandatory Visual Concept Notice */}
            <div
              role="note"
              className="mb-7 border border-[#171411]/25 bg-[#F7F2E7] p-4 flex items-start gap-3"
            >
              <Info className="w-5 h-5 text-[#C44C22] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs sm:text-sm text-[#171411] leading-relaxed">
                <strong>Visual Concept Notice:</strong> This quote enquiry form is a visual
                concept only and is not connected to a live backend yet. To speak with the studio
                about a booking or quote, please telephone{' '}
                <a
                  href="tel:+442088082571"
                  className="font-mono font-medium underline underline-offset-2 text-[#C44C22]"
                >
                  +44 20 8808 2571
                </a>{' '}
                (Monday–Friday, 10 AM–6 PM).
              </p>
            </div>

            {submittedPreview ? (
              <div className="space-y-6 py-4">
                <div className="flex items-start gap-3 border-b border-[#171411]/15 pb-5">
                  <CheckCircle2
                    className="w-6 h-6 text-[#6F6E2E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#171411]">
                      Quote Sheet Preview Prepared
                    </h3>
                    <p className="text-sm text-[#3F3932] mt-1">
                      Because this form is a visual concept not connected to a live backend, no
                      message has been transmitted. Your enquiry summary is shown below for
                      reference when calling{' '}
                      <span className="font-mono tabular-nums font-medium">+44 20 8808 2571</span>.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-[#EDE4D2] border border-[#171411]/15 p-5">
                  <div>
                    <dt className="font-mono text-xs uppercase text-[#554D44]">Name</dt>
                    <dd className="font-medium text-[#171411] mt-0.5">{submittedPreview.name}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase text-[#554D44]">Email</dt>
                    <dd className="font-medium text-[#171411] mt-0.5">{submittedPreview.email}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase text-[#554D44]">Artist / Label</dt>
                    <dd className="font-medium text-[#171411] mt-0.5">
                      {submittedPreview.artistLabel || '—'}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase text-[#554D44]">
                      Service Required
                    </dt>
                    <dd className="font-medium text-[#171411] mt-0.5">
                      {submittedPreview.serviceRequired}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase text-[#554D44]">Quantity</dt>
                    <dd className="font-medium text-[#171411] mt-0.5">
                      {submittedPreview.quantity || '—'}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase text-[#554D44]">
                      Desired Deadline
                    </dt>
                    <dd className="font-medium text-[#171411] mt-0.5">
                      {submittedPreview.desiredDeadline || '—'}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="font-mono text-xs uppercase text-[#554D44]">Project Details</dt>
                    <dd className="text-[#171411] mt-1 whitespace-pre-wrap">
                      {submittedPreview.projectDetails}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 bg-[#171411] text-[#F7F2E7] text-xs font-semibold hover:bg-[#C44C22] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Edit enquiry details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {errorMsg && (
                  <div
                    role="alert"
                    className="border border-[#C44C22] bg-[#C44C22]/10 px-4 py-3 text-sm text-[#8B2B0B] font-medium"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block font-mono text-xs uppercase tracking-wider text-[#171411] mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      id="quote-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 bg-[#EDE4D2]/55 border border-[#171411]/25 text-sm text-[#171411] placeholder:text-[#554D44]/70 focus:outline-none focus:border-[#C44C22] focus:bg-[#F7F2E7] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block font-mono text-xs uppercase tracking-wider text-[#171411] mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="quote-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 bg-[#EDE4D2]/55 border border-[#171411]/25 text-sm text-[#171411] placeholder:text-[#554D44]/70 focus:outline-none focus:border-[#C44C22] focus:bg-[#F7F2E7] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-artist"
                      className="block font-mono text-xs uppercase tracking-wider text-[#171411] mb-1.5"
                    >
                      Artist / Label
                    </label>
                    <input
                      id="quote-artist"
                      name="artistLabel"
                      type="text"
                      value={form.artistLabel}
                      onChange={handleChange}
                      placeholder="Sound system, artist, or label"
                      className="w-full px-3.5 py-2.5 bg-[#EDE4D2]/55 border border-[#171411]/25 text-sm text-[#171411] placeholder:text-[#554D44]/70 focus:outline-none focus:border-[#C44C22] focus:bg-[#F7F2E7] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-service"
                      className="block font-mono text-xs uppercase tracking-wider text-[#171411] mb-1.5"
                    >
                      Service Required
                    </label>
                    <select
                      id="quote-service"
                      name="serviceRequired"
                      value={form.serviceRequired}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 bg-[#EDE4D2]/55 border border-[#171411]/25 text-sm text-[#171411] focus:outline-none focus:border-[#C44C22] focus:bg-[#F7F2E7] transition-colors"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-quantity"
                      className="block font-mono text-xs uppercase tracking-wider text-[#171411] mb-1.5"
                    >
                      Quantity
                    </label>
                    <input
                      id="quote-quantity"
                      name="quantity"
                      type="text"
                      value={form.quantity}
                      onChange={handleChange}
                      placeholder="Project quantity"
                      className="w-full px-3.5 py-2.5 bg-[#EDE4D2]/55 border border-[#171411]/25 text-sm text-[#171411] placeholder:text-[#554D44]/70 focus:outline-none focus:border-[#C44C22] focus:bg-[#F7F2E7] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-deadline"
                      className="block font-mono text-xs uppercase tracking-wider text-[#171411] mb-1.5"
                    >
                      Desired Deadline
                    </label>
                    <input
                      id="quote-deadline"
                      name="desiredDeadline"
                      type="text"
                      value={form.desiredDeadline}
                      onChange={handleChange}
                      placeholder="Target date or timeframe"
                      className="w-full px-3.5 py-2.5 bg-[#EDE4D2]/55 border border-[#171411]/25 text-sm text-[#171411] placeholder:text-[#554D44]/70 focus:outline-none focus:border-[#C44C22] focus:bg-[#F7F2E7] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-details"
                    className="block font-mono text-xs uppercase tracking-wider text-[#171411] mb-1.5"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="quote-details"
                    name="projectDetails"
                    rows={4}
                    required
                    value={form.projectDetails}
                    onChange={handleChange}
                    placeholder="Outline your disc cutting, manufacturing, transfer, catalogue, or merchandise enquiry..."
                    className="w-full px-3.5 py-2.5 bg-[#EDE4D2]/55 border border-[#171411]/25 text-sm text-[#171411] placeholder:text-[#554D44]/70 focus:outline-none focus:border-[#C44C22] focus:bg-[#F7F2E7] transition-colors resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#C44C22] text-[#F7F2E7] text-sm font-semibold hover:bg-[#A83E19] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171411]"
                  >
                    Preview quote request
                  </button>
                  <span className="font-mono text-[11px] text-[#554D44]">
                    Concept preview only · Not connected to a live backend
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
