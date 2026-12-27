import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { clampLetterParagraphCount } from '../utils/storyLogic';

interface LetterSectionProps {
  eyebrow: string;
  title: string;
  envelopeLabel: string;
  envelopeHint: string;
  sealInitials: string;
  greeting: string;
  paragraphs: string[];
  closing: string;
  signature: string;
  showAllLabel: string;
  replayLabel: string;
  closeEnvelopeLabel: string;
  resetSignal: number;
}

type EnvelopePhase = 'sealed' | 'opening' | 'opened';

export function LetterSection({
  eyebrow,
  title,
  envelopeLabel,
  envelopeHint,
  sealInitials,
  greeting,
  paragraphs,
  closing,
  signature,
  showAllLabel,
  replayLabel,
  closeEnvelopeLabel,
  resetSignal,
}: LetterSectionProps) {
  const [phase, setPhase] = useState<EnvelopePhase>('sealed');
  const [visibleParagraphs, setVisibleParagraphs] = useState(0);
  const [revealRun, setRevealRun] = useState(0);

  const openingTimersRef = useRef<number[]>([]);
  const revealTimersRef = useRef<number[]>([]);

  const clearOpeningTimers = useCallback(() => {
    openingTimersRef.current.forEach((id) => window.clearTimeout(id));
    openingTimersRef.current = [];
  }, []);

  const clearRevealTimers = useCallback(() => {
    revealTimersRef.current.forEach((id) => window.clearTimeout(id));
    revealTimersRef.current = [];
  }, []);

  // Limpiar cualquier temporizador pendiente al desmontar el componente
  useEffect(() => {
    return () => {
      clearOpeningTimers();
      clearRevealTimers();
    };
  }, [clearOpeningTimers, clearRevealTimers]);

  // Reiniciar al volver a vivir la historia
  useEffect(() => {
    clearOpeningTimers();
    clearRevealTimers();
    setPhase('sealed');
    setVisibleParagraphs(0);
  }, [resetSignal, clearOpeningTimers, clearRevealTimers]);

  // Revelado progresivo de cada párrafo una vez que la carta ya está abierta
  useEffect(() => {
    if (phase !== 'opened') {
      return;
    }

    clearRevealTimers();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisibleParagraphs(paragraphs.length);
      return;
    }

    const baseDelay = 380;
    const stepDelay = 950;

    paragraphs.forEach((_, idx) => {
      const timer = window.setTimeout(() => {
        setVisibleParagraphs((prev) => clampLetterParagraphCount(Math.max(prev, idx + 1), paragraphs.length));
      }, baseDelay + idx * stepDelay);
      revealTimersRef.current.push(timer);
    });

    return () => {
      clearRevealTimers();
    };
  }, [phase, revealRun, paragraphs, clearRevealTimers]);

  const isFullyRevealed = visibleParagraphs >= paragraphs.length;
  const isFlapOpen = phase === 'opening' || phase === 'opened';

  const handleOpenEnvelope = () => {
    if (phase !== 'sealed') {
      return;
    }

    clearOpeningTimers();
    clearRevealTimers();
    setVisibleParagraphs(0);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPhase('opened');
      setRevealRun((n) => n + 1);
      return;
    }

    // Secuencia: rompe el sello, gira la solapa 3D (.envelope-flap.is-open) y revela la hoja
    setPhase('opening');
    const openTimer = window.setTimeout(() => {
      setPhase('opened');
      setRevealRun((n) => n + 1);
    }, 900);
    openingTimersRef.current.push(openTimer);
  };

  const handleShowAll = () => {
    clearRevealTimers();
    setVisibleParagraphs(paragraphs.length);
  };

  const handleReplayLetter = () => {
    clearRevealTimers();
    setVisibleParagraphs(0);
    setRevealRun((n) => n + 1);
  };

  const handleCloseEnvelope = () => {
    clearOpeningTimers();
    clearRevealTimers();
    setPhase('sealed');
    setVisibleParagraphs(0);
  };

  return (
    <section
      id="carta"
      aria-labelledby="letter-heading"
      className="relative scroll-mt-14 overflow-hidden bg-[#080507] px-5 py-24 sm:px-8 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_52%,rgba(107,20,38,0.22),transparent_72%)]"
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <header className="text-center">
          <p className="text-xs tracking-[0.26em] text-[#C9A46B]">{eyebrow}</p>
          <h2
            id="letter-heading"
            className="text-balance font-display mt-3 text-[clamp(2.4rem,6vw,4rem)] leading-[1.06] font-normal text-[#F6EFEA]"
          >
            {title}
          </h2>
        </header>

        <div className="envelope-perspective mt-14 flex flex-col items-center">
          {phase !== 'opened' ? (
            /* Sobre cerrado con animación 3D de apertura de solapa */
            <button
              type="button"
              onClick={handleOpenEnvelope}
              disabled={phase === 'opening'}
              aria-label="Abrir el sobre y leer la carta"
              data-testid="envelope-button"
              data-envelope-phase={phase}
              className="group relative flex min-h-[250px] w-full max-w-[460px] flex-col items-center justify-center overflow-visible rounded-[10px] border border-[#C9A46B]/30 bg-gradient-to-b from-[#231018] via-[#1B0C12] to-[#13080D] p-8 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.92)] transition-transform duration-500 ease-out hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CCA0] focus-visible:ring-offset-4 focus-visible:ring-offset-[#080507] disabled:cursor-default disabled:hover:translate-y-0 sm:aspect-[16/10] sm:p-10"
            >
              {/* Interior oscuro del sobre visible al abrir la solapa */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[1px] rounded-[9px] bg-gradient-to-b from-[#0E0609] via-[#1B0C12] to-[#13080D]"
              />

              {/* Hoja marfil que asoma hacia arriba durante la apertura */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute right-[7%] bottom-3 left-[7%] h-[78%] rounded-[6px] border border-[#C9A46B]/40 paper-texture shadow-[0_-8px_24px_rgba(0,0,0,0.35)] transition-all duration-700 ease-out ${
                  phase === 'opening' ? '-translate-y-12 opacity-100' : 'translate-y-2 opacity-0'
                }`}
              >
                <div className="px-6 pt-5 text-left">
                  <span className="font-display text-lg italic text-[#5B1324]/80">{greeting}</span>
                </div>
              </div>

              {/* Pliegues frontales del sobre */}
              <svg
                viewBox="0 0 460 280"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 h-full w-full rounded-[10px]"
              >
                <path
                  d="M0 0 L230 152 L0 280 Z"
                  fill="rgba(26, 11, 17, 0.94)"
                  stroke="rgba(201, 164, 107, 0.22)"
                  strokeWidth="1"
                />
                <path
                  d="M460 0 L230 152 L460 280 Z"
                  fill="rgba(24, 10, 16, 0.94)"
                  stroke="rgba(201, 164, 107, 0.22)"
                  strokeWidth="1"
                />
                <path
                  d="M0 280 L230 144 L460 280 Z"
                  fill="rgba(20, 9, 14, 0.98)"
                  stroke="rgba(201, 164, 107, 0.26)"
                  strokeWidth="1"
                />
              </svg>

              {/* Solapa superior 3D con clases .envelope-flap / .is-open */}
              <div
                aria-hidden="true"
                className={`envelope-flap pointer-events-none absolute top-0 right-0 left-0 h-[56%] w-full ${
                  isFlapOpen ? 'is-open z-0' : 'z-20'
                }`}
              >
                <svg
                  viewBox="0 0 460 155"
                  preserveAspectRatio="none"
                  className="h-full w-full overflow-visible drop-shadow-[0_10px_14px_rgba(0,0,0,0.45)]"
                >
                  <path
                    d="M0 0 L230 146 L460 0 Z"
                    fill="#2B121C"
                    stroke="rgba(201, 164, 107, 0.4)"
                    strokeWidth="1.2"
                  />
                </svg>
              </div>

              {/* Sello de lacre vino y oro */}
              <div
                className={`relative z-30 mt-6 flex h-[76px] w-[76px] items-center justify-center rounded-full border border-[#E6CCA0]/55 bg-gradient-to-br from-[#9D203A] via-[#6B1426] to-[#430B17] shadow-[0_12px_28px_rgba(0,0,0,0.65),inset_0_2px_6px_rgba(255,215,220,0.18)] transition-all duration-500 ${
                  phase === 'opening' ? 'scale-90 opacity-0' : 'group-hover:scale-105'
                }`}
              >
                <span className="font-display text-lg tracking-[0.06em] text-[#F4E3C3]">
                  {sealInitials}
                </span>
              </div>

              <div
                className={`relative z-30 mt-6 text-center transition-opacity duration-300 ${
                  phase === 'opening' ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <p className="font-display text-2xl italic text-[#F6EFEA]">{envelopeLabel}</p>
                <p className="mt-2 text-xs tracking-[0.16em] text-[#C9A46B] transition-colors group-hover:text-[#E6CCA0]">
                  {envelopeHint}
                </p>
              </div>
            </button>
          ) : (
            /* Carta abierta en papel marfil con revelado progresivo */
            <div className="animate-heart-bloom w-full max-w-[640px]">
              {/* Cabecera del sobre abierto */}
              <div className="mx-auto mb-0 flex h-10 w-[92%] items-center justify-between rounded-t-[8px] border border-b-0 border-[#C9A46B]/30 bg-gradient-to-b from-[#2A121C] to-[#1A0B11] px-5">
                <span className="font-display text-sm italic text-[#E8B8C0]">{envelopeLabel}</span>
                <span className="text-[11px] tracking-[0.2em] text-[#C9A46B]">{sealInitials}</span>
              </div>

              {/* Hoja de papel marfil */}
              <article
                data-testid="letter-sheet"
                className="paper-texture relative rounded-[8px] border border-[#C9A46B]/45 px-6 py-10 text-[#28161C] shadow-[0_32px_85px_-22px_rgba(0,0,0,0.9)] sm:px-12 sm:py-14"
              >
                <p className="font-display text-3xl italic text-[#5B1324] sm:text-[2.15rem]">
                  {greeting}
                </p>

                <div className="mt-7 space-y-5 font-display text-[1.22rem] leading-[1.7] text-[#2F1B22] sm:text-[1.35rem]">
                  {paragraphs.map((paragraph, index) => {
                    const isShown = index < visibleParagraphs;
                    if (!isShown) {
                      return null;
                    }
                    return (
                      <p key={index} className="animate-letter-line">
                        {paragraph}
                      </p>
                    );
                  })}
                </div>

                {isFullyRevealed && (
                  <div className="animate-letter-line mt-10 border-t border-[#8C1D35]/18 pt-7 text-right">
                    <p className="font-display text-xl italic text-[#6B3E48]">{closing}</p>
                    <p className="font-display mt-1 text-3xl italic text-[#5B1324] sm:text-4xl">
                      {signature}
                    </p>
                  </div>
                )}
              </article>

              {/* Controles reales de lectura */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs">
                {!isFullyRevealed ? (
                  <button
                    type="button"
                    onClick={handleShowAll}
                    className="min-h-[44px] rounded-full border border-[#C9A46B]/40 bg-[#140A0E] px-5 py-2.5 text-[#E6CCA0] transition-colors hover:border-[#E6CCA0] hover:bg-[#1E0F15] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CCA0]"
                  >
                    {showAllLabel}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleReplayLetter}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C9A46B]/35 bg-[#140A0E] px-5 py-2.5 text-[#E6CCA0] transition-colors hover:border-[#E6CCA0] hover:bg-[#1E0F15] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CCA0]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>{replayLabel}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCloseEnvelope}
                  className="min-h-[44px] px-4 py-2 text-[#CBBcb4] underline-offset-4 transition-colors hover:text-[#F6EFEA] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CCA0]"
                >
                  {closeEnvelopeLabel}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
