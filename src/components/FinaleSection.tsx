import { RotateCcw } from 'lucide-react';
import type { StoryPhoto } from '../config/historiaConfig';
import { PhotoFrame } from './PhotoFrame';
import { StarfieldCanvas } from './StarfieldCanvas';

interface FinaleSectionProps {
  eyebrow: string;
  mainQuote: string;
  signature: string;
  replayButtonLabel: string;
  featuredPhotos: StoryPhoto[];
  onSelectPhoto: (photo: StoryPhoto) => void;
  onReplay: () => void;
}

export function FinaleSection({
  eyebrow,
  mainQuote,
  signature,
  replayButtonLabel,
  featuredPhotos,
  onSelectPhoto,
  onReplay,
}: FinaleSectionProps) {
  return (
    <section
      id="final"
      aria-labelledby="finale-heading"
      className="relative flex min-h-[100dvh] scroll-mt-14 flex-col items-center justify-center overflow-hidden border-t border-[#C9A46B]/14 bg-[#070305] px-5 py-24 text-center sm:px-8 sm:py-32"
    >
      {/* Fondo cinematográfico con estrellas e iluminación roja tenue */}
      <div className="pointer-events-none absolute inset-0">
        <StarfieldCanvas density="rich" tint="wine" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_56%_at_50%_52%,rgba(140,29,53,0.28),transparent_72%)]"
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
        <p className="text-xs tracking-[0.26em] text-[#C9A46B]">{eyebrow}</p>

        {/* Trío de fotografías reales de ambos */}
        <div className="mt-10 grid w-full max-w-[780px] grid-cols-3 items-center gap-3 sm:mt-12 sm:gap-5">
          {featuredPhotos.slice(0, 3).map((photo, index) => {
            const offsetClass =
              index === 0
                ? 'translate-y-3 -rotate-[4deg] sm:translate-y-4 sm:-rotate-[5deg]'
                : index === 1
                  ? 'z-10 -translate-y-2 scale-[1.06] sm:scale-[1.08]'
                  : 'translate-y-3 rotate-[4deg] sm:translate-y-4 sm:rotate-[5deg]';

            return (
              <div key={photo.id} className={`transition-transform duration-500 hover:z-20 hover:rotate-0 hover:scale-[1.04] ${offsetClass}`}>
                <PhotoFrame photo={{ ...photo, frame: 'velvet' }} onOpen={onSelectPhoto} compact />
              </div>
            );
          })}
        </div>

        {/* Frase final */}
        <h2
          id="finale-heading"
          className="text-balance font-display mt-14 max-w-2xl text-[clamp(2rem,5vw,3.5rem)] leading-[1.25] font-normal italic text-[#F6EFEA] drop-shadow-[0_6px_28px_rgba(0,0,0,0.75)] sm:mt-16"
        >
          «{mainQuote}»
        </h2>

        <div
          aria-hidden="true"
          className="my-8 h-px w-16 bg-gradient-to-r from-transparent via-[#C9A46B]/70 to-transparent"
        />

        <p className="font-display text-2xl italic tracking-[0.04em] text-[#E8B8C0] sm:text-3xl">
          {signature}
        </p>

        <button
          type="button"
          onClick={onReplay}
          className="group mt-12 inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full border border-[#C9A46B]/55 bg-[#6B1426]/40 px-8 py-3.5 text-sm font-medium tracking-[0.05em] text-[#F6EFEA] backdrop-blur-sm transition-all duration-300 hover:border-[#E6CCA0] hover:bg-[#8C1D35]/65 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CCA0] focus-visible:ring-offset-4 focus-visible:ring-offset-[#070305] active:scale-[0.98] whitespace-nowrap"
        >
          <RotateCcw
            className="h-4 w-4 text-[#E6CCA0] transition-transform duration-500 group-hover:-rotate-180"
            strokeWidth={1.6}
          />
          <span>{replayButtonLabel}</span>
        </button>
      </div>
    </section>
  );
}
