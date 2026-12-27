import { Heart } from 'lucide-react';
import type { LoveReason } from '../config/historiaConfig';
import { getReasonsProgress } from '../utils/storyLogic';

interface ReasonsSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  hintUnopened: string;
  hintOpened: string;
  completedMessage: string;
  reasons: LoveReason[];
  revealedIds: string[];
  onToggleReason: (id: string) => void;
}

export function ReasonsSection({
  eyebrow,
  title,
  description,
  hintUnopened,
  hintOpened,
  completedMessage,
  reasons,
  revealedIds,
  onToggleReason,
}: ReasonsSectionProps) {
  const progress = getReasonsProgress(revealedIds, reasons.length);

  return (
    <section
      id="razones"
      aria-labelledby="reasons-heading"
      className="relative scroll-mt-14 overflow-hidden border-t border-[#C9A46B]/12 bg-[#0B0609] px-5 py-24 sm:px-8 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_82%,rgba(140,29,53,0.18),transparent_48%)]"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.26em] text-[#C9A46B]">{eyebrow}</p>
          <h2
            id="reasons-heading"
            className="text-balance font-display mt-3 text-[clamp(2.4rem,6vw,4rem)] leading-[1.06] font-normal text-[#F6EFEA]"
          >
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[0.98rem] leading-relaxed text-[#CBBcb4]">
            {description}
          </p>

          {/* Contador limpio sin cápsula */}
          <p
            aria-live="polite"
            className="mt-6 text-xs tracking-[0.16em] text-[#E6CCA0] tabular-nums"
          >
            {progress.count} de {progress.total} descubiertas
          </p>
        </header>

        {/* Tarjetas interactivas con corazones */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {reasons.map((reason, index) => {
            const isOpen = revealedIds.includes(reason.id);
            const displayIndex = String(index + 1).padStart(2, '0');

            return (
              <button
                key={reason.id}
                type="button"
                aria-expanded={isOpen}
                onClick={() => onToggleReason(reason.id)}
                className={`group relative flex min-h-[205px] flex-col items-center justify-center rounded-[12px] border p-6 text-center transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CCA0] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0B0609] active:scale-[0.98] ${
                  isOpen
                    ? 'border-[#C9A46B]/50 bg-gradient-to-b from-[#231018] to-[#13090E] shadow-[0_18px_45px_-20px_rgba(140,29,53,0.55)]'
                    : 'border-[#F6EFEA]/10 bg-[#120A0E]/90 hover:-translate-y-1 hover:border-[#C9A46B]/38 hover:bg-[#1A0D13]'
                }`}
              >
                <span className="absolute top-4 left-4 text-[11px] text-[#C9A46B]/70 tabular-nums">
                  {displayIndex}
                </span>

                {!isOpen ? (
                  <div className="flex flex-col items-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A46B]/25 bg-[#6B1426]/30 text-[#E8B8C0] transition-transform duration-300 group-hover:scale-110 group-hover:border-[#E6CCA0]/60 group-hover:text-[#F6EFEA]">
                      <Heart className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <span className="font-display mt-5 text-[1.45rem] italic text-[#F6EFEA]">
                      {reason.title}
                    </span>
                    <span className="mt-2 text-xs tracking-[0.12em] text-[#CBBcb4]/75">
                      {hintUnopened}
                    </span>
                  </div>
                ) : (
                  <div className="animate-heart-bloom flex flex-col items-center">
                    <Heart
                      className="h-4 w-4 fill-[#8C1D35] text-[#E8B8C0]"
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                    <span className="font-display mt-3 text-xl italic text-[#E8B8C0]">
                      {reason.title}
                    </span>
                    <p className="mt-3 text-sm leading-relaxed text-[#F6EFEA]/92">
                      {reason.message}
                    </p>
                    <span className="mt-4 text-[11px] tracking-[0.14em] text-[#C9A46B]/75">
                      {hintOpened}
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Mensaje especial cuando descubre todas las razones */}
        {progress.allRevealed && (
          <div className="animate-soft-appear mx-auto mt-12 max-w-xl border-t border-[#C9A46B]/25 pt-8 text-center">
            <p className="font-display text-2xl italic leading-relaxed text-[#E8B8C0]">
              «{completedMessage}»
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
