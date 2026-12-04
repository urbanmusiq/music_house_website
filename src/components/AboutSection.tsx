import React from 'react';
import { MuseumPhotoFrame } from './MuseumPhotoFrame';
import { EdenGroveLabel } from './VinylMarks';

const CONFIRMED_TIMELINE = [
  {
    period: 'Late 1970s / early 1980s',
    location: 'Tottenham',
    description:
      'Chris Hanson starts Music House in a little room in his own home in Tottenham.',
  },
  {
    period: '1985',
    location: 'Seven Sisters Road, Finsbury Park',
    description: 'Wayne Marshall joins Chris Hanson at Seven Sisters Road, Finsbury Park.',
  },
  {
    period: 'Around 1990',
    location: 'Eden Grove, off Holloway Road',
    description: 'The studio moves to Eden Grove, off Holloway Road.',
  },
  {
    period: 'Later years',
    location: 'London',
    description: 'Music House continues as a London disc-cutting studio.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-[#EDE4D2] paper-grain border-b border-[#171411]/15"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C44C22]">
              07 · About Music House
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#171411] tracking-tight">
              From a Room in Tottenham to a London Institution
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#3F3932] leading-relaxed">
              Rooted in reggae, roots, dub, and London&apos;s sound-system culture, Music House has
              remained dedicated to the craft of disc cutting across every chapter of its history.
            </p>
          </div>
        </div>

        <div className="double-rule mb-12" aria-hidden="true" />

        {/* Archival Photos + Confirmed Chronology */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Chris Hanson at Unit 64 Entrance */}
          <div className="lg:col-span-5 space-y-6">
            <MuseumPhotoFrame
              src="/assets/aistudio/chris_hanson1-1024x1024_5a3578eb.jpg"
              alt="Chris Hanson standing at the Unit 64 studio entrance"
              caption="Chris Hanson at the Unit 64 entrance"
              plateNumber="Plate 04"
              aspectClass="aspect-square"
            />

            <div className="bg-[#F7F2E7] border border-[#171411]/20 p-6 space-y-2.5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#554D44]">
                First-Look Studio Concept
              </p>
              <p className="text-sm text-[#2F2A24] leading-relaxed">
                This timeline serves as the confirmed factual starting point, kept open to further
                stories, historical detail, and photographs from Chris Hanson.
              </p>
            </div>
          </div>

          {/* Right Column: Confirmed Studio Timeline */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-[#F7F2E7] border border-[#171411]/20 p-6 sm:p-8">
              <div className="flex items-baseline justify-between border-b border-[#171411]/15 pb-3 mb-6">
                <h3 className="font-serif text-2xl font-bold text-[#171411]">
                  Confirmed Studio History
                </h3>
                <span className="font-mono text-xs uppercase tracking-wider text-[#554D44]">
                  Key Figures: Chris Hanson &amp; Wayne Marshall
                </span>
              </div>

              <ol className="divide-y divide-[#171411]/12">
                {CONFIRMED_TIMELINE.map((entry, idx) => (
                  <li
                    key={entry.period}
                    className="py-5 first:pt-1 last:pb-1 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6"
                  >
                    <div className="sm:col-span-5">
                      <p className="font-mono text-xs uppercase tracking-wider text-[#C44C22] tabular-nums">
                        {String(idx + 1).padStart(2, '0')} · {entry.location}
                      </p>
                      <p className="font-serif text-lg font-bold text-[#171411] mt-1">
                        {entry.period}
                      </p>
                    </div>
                    <div className="sm:col-span-7 flex items-center">
                      <p className="text-sm sm:text-base text-[#2F2A24] leading-relaxed">
                        {entry.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Finsbury Park Disc Cut & Black & White Eden Grove Label */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <MuseumPhotoFrame
                src="/assets/aistudio/Music_House_Label_alt_2_7d82df98.webp"
                alt="Music House 284a Seven Sisters Road, Finsbury Park, London N4 disc cut"
                caption="Seven Sisters Road, Finsbury Park disc cut"
                plateNumber="Plate 05"
                aspectClass="aspect-[4/3]"
              />
              <EdenGroveLabel />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
