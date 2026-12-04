import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Info,
  Pause,
  Play,
  ShoppingBag,
  SkipBack,
  SkipForward,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import { DEMO_TRACKS, DemoTrack } from '../data/demoTracks';
import { AuditionAudioEngine } from '../utils/auditionAudio';
import { MusicHouseDiscIcon } from './VinylMarks';

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

export const DigitalStoreSection: React.FC = () => {
  const engineRef = useRef<AuditionAudioEngine | null>(null);

  const [currentTrackId, setCurrentTrackId] = useState<string>(DEMO_TRACKS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressSec, setProgressSec] = useState(0);
  const [volume, setVolume] = useState(0.72);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Shopping bag state
  const [bag, setBag] = useState<DemoTrack[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [demoOrderConfirmed, setDemoOrderConfirmed] = useState(false);

  const categories = useMemo(() => ['All', ...Array.from(new Set(DEMO_TRACKS.map((track) => track.category)))], []);
  const visibleTracks = useMemo(
    () => selectedCategory === 'All' ? DEMO_TRACKS : DEMO_TRACKS.filter((track) => track.category === selectedCategory),
    [selectedCategory]
  );

  const currentTrack = useMemo(
    () => DEMO_TRACKS.find((t) => t.id === currentTrackId) ?? DEMO_TRACKS[0],
    [currentTrackId]
  );

  useEffect(() => {
    const engine = new AuditionAudioEngine();
    engine.setCallbacks(
      (sec) => setProgressSec(sec),
      () => {
        setIsPlaying(false);
        setProgressSec(0);
      }
    );
    engineRef.current = engine;

    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  const handlePlayToggle = (track: DemoTrack) => {
    const engine = engineRef.current;
    if (!engine) return;

    if (currentTrackId === track.id) {
      if (isPlaying) {
        const pausedAt = engine.pause();
        setProgressSec(pausedAt);
        setIsPlaying(false);
      } else {
        engine.play(track, progressSec);
        setIsPlaying(true);
      }
    } else {
      setCurrentTrackId(track.id);
      setProgressSec(0);
      engine.play(track, 0);
      setIsPlaying(true);
    }
  };

  const handleStepTrack = (direction: -1 | 1) => {
    const idx = DEMO_TRACKS.findIndex((t) => t.id === currentTrackId);
    const nextIdx = (idx + direction + DEMO_TRACKS.length) % DEMO_TRACKS.length;
    const nextTrack = DEMO_TRACKS[nextIdx];
    setCurrentTrackId(nextTrack.id);
    setProgressSec(0);
    if (isPlaying && engineRef.current) {
      engineRef.current.play(nextTrack, 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setProgressSec(val);
    if (isPlaying && engineRef.current) {
      engineRef.current.play(currentTrack, val);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setVolume(val);
    engineRef.current?.setVolume(val);
  };

  const toggleBagItem = (track: DemoTrack) => {
    setDemoOrderConfirmed(false);
    setBag((prev) => {
      const exists = prev.some((item) => item.id === track.id);
      if (exists) {
        return prev.filter((item) => item.id !== track.id);
      }
      return [...prev, track];
    });
  };

  const removeBagItem = (trackId: string) => {
    setBag((prev) => prev.filter((item) => item.id !== trackId));
  };

  const handleDemoCheckout = () => {
    if (bag.length === 0) return;
    setDemoOrderConfirmed(true);
  };

  const handleResetDemoBag = () => {
    setBag([]);
    setDemoOrderConfirmed(false);
    setBagOpen(false);
  };

  return (
    <section
      id="digital-store"
      className="py-16 sm:py-24 bg-[#EDE4D2] paper-grain border-b border-[#171411]/15"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C44C22]">
              02 · Digital Record Store (Mockup)
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#171411] tracking-tight">
              Audition &amp; Digital Record Store
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#3F3932] leading-relaxed">
              30-second song auditions, category browsing and a purchase-bag concept.
            </p>
          </div>
        </div>

        <div className="double-rule mb-8" aria-hidden="true" />

        {/* Clear Demonstration Mockup Notice */}
        <div
          role="note"
          className="mb-8 border border-[#171411]/25 bg-[#F7F2E7] p-4 sm:p-5 flex items-start gap-3.5"
        >
          <Info className="w-5 h-5 text-[#C44C22] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-[#171411] leading-relaxed">
            <strong>Demonstration Mockup Only:</strong> The 10 tracks, synthesized dub audition
            previews, and bag below are a visual and interactive demonstration only—no live
            catalogue releases, real audio masters, or payment processing are connected yet.
          </p>
        </div>

        {/* Dark Lacquer Audition Deck */}
        <div
          className="bg-[#151310] text-[#F7F2E7] border border-[#2C2620] p-5 sm:p-7 mb-8 shadow-[0_22px_48px_-16px_rgba(21,19,16,0.48)]"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 65% 80% at 15% 50%, rgba(196, 76, 34, 0.14), transparent 65%)',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Active Track Info & Disc */}
            <div className="lg:col-span-5 flex items-center gap-4">
              <div className={isPlaying ? 'vinyl-spin-slow' : 'vinyl-spin-slow vinyl-spin-paused'}>
                <MusicHouseDiscIcon className="w-14 h-14 sm:w-16 sm:h-16" />
              </div>

              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#B8913A]">
                  Audition Deck · Track {currentTrack.number}
                </p>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#F7F2E7] truncate mt-0.5">
                  {currentTrack.title}
                </h3>
                <p className="font-mono text-xs text-[#EDE4D2]/75 mt-1 tabular-nums">
                  {currentTrack.style} · {currentTrack.bpm} BPM · 0:30 Preview
                </p>
              </div>
            </div>

            {/* Transport & Scrub Timeline */}
            <div className="lg:col-span-5 space-y-2.5">
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <button
                  type="button"
                  onClick={() => handleStepTrack(-1)}
                  aria-label="Previous demonstration track"
                  className="p-2 border border-[#F7F2E7]/20 text-[#F7F2E7] hover:border-[#B8913A] hover:text-[#B8913A] transition-colors cursor-pointer"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handlePlayToggle(currentTrack)}
                  aria-label={isPlaying ? 'Pause track audition' : 'Play track audition'}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C44C22] text-[#F7F2E7] text-xs font-semibold tracking-wide hover:bg-[#D6582B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4" />
                      <span>Pause Audition</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      <span>Play Audition</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleStepTrack(1)}
                  aria-label="Next demonstration track"
                  className="p-2 border border-[#F7F2E7]/20 text-[#F7F2E7] hover:border-[#B8913A] hover:text-[#B8913A] transition-colors cursor-pointer"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#EDE4D2]/80 tabular-nums w-9">
                  {formatTime(progressSec)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={currentTrack.durationSec}
                  step={0.25}
                  value={progressSec}
                  onChange={handleSeek}
                  aria-label="Audition playback position"
                  className="w-full accent-[#C44C22] cursor-pointer h-1.5 bg-[#2D2720]"
                />
                <span className="font-mono text-xs text-[#EDE4D2]/65 tabular-nums w-9 text-right">
                  {formatTime(currentTrack.durationSec)}
                </span>
              </div>
            </div>

            {/* Volume Control */}
            <div className="lg:col-span-2 flex items-center gap-2.5 lg:justify-end">
              <Volume2 className="w-4 h-4 text-[#B8913A] shrink-0" aria-hidden="true" />
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={volume}
                onChange={handleVolumeChange}
                aria-label="Audition volume"
                className="w-28 accent-[#B8913A] cursor-pointer h-1.5 bg-[#2D2720]"
              />
            </div>
          </div>
        </div>

        {/* Category browsing */}
        <div className="mb-6">
          <p className="font-mono text-xs uppercase tracking-wider text-[#554D44] mb-3">Browse record categories</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter record categories">
            {categories.map((category) => (
              <button key={category} type="button" onClick={() => setSelectedCategory(category)} aria-pressed={selectedCategory === category}
                className={`px-4 py-2 text-xs font-semibold border transition-colors ${selectedCategory === category ? 'bg-[#171411] text-[#F7F2E7] border-[#171411]' : 'bg-[#F7F2E7] text-[#171411] border-[#171411]/25 hover:border-[#C44C22]'}`}>
                {category === 'All' ? 'All records' : category}
              </button>
            ))}
          </div>
        </div>

        {/* Storefront Bag Bar */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <p className="font-mono text-xs uppercase tracking-wider text-[#554D44]">
            {visibleTracks.length} Demonstration Tracks · Audition &amp; Purchase
          </p>

          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#171411] text-[#F7F2E7] text-xs font-semibold hover:bg-[#C44C22] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="tabular-nums">Bag ({bag.length})</span>
          </button>
        </div>

        {/* 10-Track Audition & Bag Ledger */}
        <div className="bg-[#F7F2E7] border border-[#171411]/20 divide-y divide-[#171411]/12">
          {/* Table Header (Desktop) */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 bg-[#E7DEC9] font-mono text-[11px] uppercase tracking-wider text-[#554D44]">
            <div className="col-span-2">Audition</div>
            <div className="col-span-7">Track</div>
            <div className="col-span-3 text-right">Add to bag</div>
          </div>

          {visibleTracks.map((track) => {
            const isCurrent = currentTrackId === track.id;
            const isTrackPlaying = isCurrent && isPlaying;
            const inBag = bag.some((item) => item.id === track.id);

            return (
              <div
                key={track.id}
                className={`px-4 sm:px-5 py-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center transition-colors ${
                  isCurrent ? 'bg-[#F7F2E7]' : 'hover:bg-[#F7F2E7]/65'
                }`}
              >
                {/* Audition Button */}
                <div className="md:col-span-2 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handlePlayToggle(track)}
                    aria-label={
                      isTrackPlaying ? `Pause ${track.title}` : `Audition ${track.title}`
                    }
                    className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isTrackPlaying
                        ? 'bg-[#C44C22] border-[#C44C22] text-[#F7F2E7]'
                        : 'bg-[#171411] border-[#171411] text-[#F7F2E7] hover:bg-[#C44C22] hover:border-[#C44C22]'
                    }`}
                  >
                    {isTrackPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        <span>Audition</span>
                      </>
                    )}
                  </button>
                  <span className="md:hidden font-mono text-xs text-[#C44C22] tabular-nums">
                    {track.number}
                  </span>
                </div>

                {/* Individual 7-inch label artwork — illustrative until real catalogue art is supplied */}
                <div className="md:col-span-7 min-w-0 flex items-center gap-4">
                  <div
                    className="relative w-[76px] h-[76px] sm:w-[88px] sm:h-[88px] rounded-full shrink-0 bg-[#100F0D] border border-[#383028] shadow-[0_5px_12px_rgba(0,0,0,0.22)] flex items-center justify-center"
                    aria-label={`Illustrative 7-inch record label for ${track.title}`}
                    role="img"
                  >
                    <div className="absolute inset-[8%] rounded-full border border-[#4A4339]" />
                    <div className="absolute inset-[15%] rounded-full border border-[#29241E]" />
                    <div className={`relative w-[62%] h-[62%] rounded-full flex flex-col items-center justify-center text-center px-1 overflow-hidden border border-black/25 ${track.category === 'Roots & One Drop' ? 'bg-[#E7C94B] text-[#352A12]' : track.category === 'Steppers & Dub' ? 'bg-[#D6D0B8] text-[#3D3329]' : 'bg-[#C95A72] text-[#321B25]'}`}>
                      <span className="font-mono text-[6px] sm:text-[7px] uppercase tracking-tight leading-none">Music House</span>
                      <span className="font-serif text-[7px] sm:text-[9px] font-bold leading-[1.05] mt-1 line-clamp-2">{track.title.replace(' (Demo Cut)', '')}</span>
                      <span className="font-mono text-[6px] leading-none mt-1">{track.number} · DEMO</span>
                    </div>
                    <span className="absolute w-[9%] h-[9%] rounded-full bg-[#F7F2E7] border border-[#171411]" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2.5">
                      <span className="hidden md:inline font-mono text-xs text-[#C44C22] tabular-nums shrink-0">
                        {track.number}
                      </span>
                      <h4 className="font-serif text-base sm:text-lg font-bold text-[#171411] truncate">
                        {track.title}
                      </h4>
                    </div>
                    <p className="font-mono text-xs text-[#554D44] mt-1 tabular-nums">
                      {track.style} · {track.bpm} BPM · 0:30 Preview
                    </p>
                  </div>
                </div>

                {/* Add to Bag Button */}
                <div className="md:col-span-3 flex md:justify-end">
                  <button
                    type="button"
                    onClick={() => toggleBagItem(track)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      inBag
                        ? 'bg-[#6F6E2E] text-[#F7F2E7] border-[#6F6E2E] hover:bg-[#5B5A24]'
                        : 'bg-[#F7F2E7] text-[#171411] border-[#171411]/30 hover:bg-[#C44C22] hover:text-[#F7F2E7] hover:border-[#C44C22]'
                    }`}
                  >
                    {inBag ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>In bag</span>
                      </>
                    ) : (
                      <span>Purchase</span>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

        {/* Editable delivery information */}
        <div className="mt-8 border border-[#171411]/20 bg-[#F7F2E7] p-5 sm:p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-[#C44C22] mb-2">
            Record Store · Delivery Information
          </p>
          <h3 className="font-serif text-xl font-bold text-[#171411] mb-3">
            Delivery &amp; Collection
          </h3>
          <p className="text-sm text-[#3F3932] leading-relaxed mb-4">
            Delivery arrangements for record orders will be confirmed before checkout. The details below
            can be updated as Music House's delivery arrangements are finalised.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#554D44] mb-1">Delivery area</p>
              <p className="text-[#171411]">To be confirmed</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#554D44] mb-1">Delivery costs</p>
              <p className="text-[#171411]">To be confirmed</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#554D44] mb-1">Dispatch time</p>
              <p className="text-[#171411]">To be confirmed</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#554D44] mb-1">Studio collection</p>
              <p className="text-[#171411]">Please enquire</p>
            </div>
          </div>
        </div>
      {/* Slide-Over Record Bag Drawer */}
      {bagOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-label="Record Bag Mockup"
        >
          <div className="w-full max-w-md bg-[#F7F2E7] text-[#171411] h-full flex flex-col border-l border-[#171411]/20 shadow-2xl">
            <div className="px-6 py-5 border-b border-[#171411]/15 flex items-center justify-between bg-[#EDE4D2]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#C44C22]">
                  Mockup Storefront
                </p>
                <h3 className="font-serif text-xl font-bold text-[#171411]">Record Bag</h3>
              </div>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                aria-label="Close record bag"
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
                        Mockup Order Preview #MH-DEMO-01
                      </h4>
                      <p className="text-xs text-[#3F3932] mt-1 leading-relaxed">
                        This is a storefront demonstration only—no payment has been processed and
                        no items were ordered.
                      </p>
                    </div>
                  </div>

                  <ul className="divide-y divide-[#171411]/12 border-t border-[#171411]/12 text-xs">
                    {bag.map((track) => (
                      <li
                        key={track.id}
                        className="py-2.5 flex items-center justify-between gap-2"
                      >
                        <span className="font-medium text-[#171411]">
                          {track.number} · {track.title}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={handleResetDemoBag}
                    className="w-full py-2.5 bg-[#171411] text-[#F7F2E7] text-xs font-semibold hover:bg-[#C44C22] transition-colors cursor-pointer"
                  >
                    Reset demo bag
                  </button>
                </div>
              ) : bag.length === 0 ? (
                <div className="py-12 text-center space-y-3 border border-dashed border-[#171411]/20 p-6">
                  <ShoppingBag className="w-8 h-8 text-[#554D44] mx-auto" aria-hidden="true" />
                  <p className="font-serif text-lg text-[#171411]">Your demo bag is empty</p>
                  <p className="text-xs text-[#554D44] leading-relaxed">
                    Audition any of the 10 demonstration tracks and select &ldquo;Add to
                    bag&rdquo; to preview the bag workflow.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#171411]/12">
                  {bag.map((track) => (
                    <li key={track.id} className="py-4 flex items-start justify-between gap-4">
                      <div>
                        <p className="font-serif text-base font-bold text-[#171411]">
                          {track.title}
                        </p>
                        <p className="font-mono text-xs text-[#554D44] mt-1 tabular-nums">
                          {track.style} · {track.bpm} BPM
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeBagItem(track.id)}
                        aria-label={`Remove ${track.title} from bag`}
                        className="p-1.5 text-[#554D44] hover:text-[#C44C22] cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {bag.length > 0 && !demoOrderConfirmed && (
              <div className="p-6 border-t border-[#171411]/15 bg-[#EDE4D2] space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#554D44]">
                    Selected Tracks
                  </span>
                  <span className="font-mono text-lg font-bold text-[#171411] tabular-nums">
                    {bag.length} {bag.length === 1 ? 'track' : 'tracks'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleDemoCheckout}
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

