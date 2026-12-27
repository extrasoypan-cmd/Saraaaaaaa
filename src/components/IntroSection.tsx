import { ArrowRight } from 'lucide-react';
import { StarfieldCanvas } from './StarfieldCanvas';

interface IntroSectionProps {
  projectTitle: string;
  subtitle: string;
  leadText: string;
  ctaLabel: string;
  hintLabel: string;
  isExiting: boolean;
  onEnter: () => void;
}

export function IntroSection({
  projectTitle,
  subtitle,
  leadText,
  ctaLabel,
  hintLabel,
  isExiting,
  onEnter,
}: IntroSectionProps) {
  return (
    <section
      aria-label="Introducción"
      className={`relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#080507] px-6 py-16 text-center transition-opacity duration-700 ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Fondo estrellado y luz vino tenue */}
      <div className="pointer-events-none absolute inset-0">
        <StarfieldCanvas density="rich" tint="wine" />
      </div>
      <div className="pointer-events-none absolute inset-0 film-grain opacity-60" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_48%_at_50%_50%,rgba(140,29,53,0.22),transparent_72%)]"
      />

      {/* Contenido central */}
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
        <p className="animate-soft-appear text-xs tracking-[0.26em] text-[#C9A46B]">
          {hintLabel}
        </p>

        <h1 className="animate-soft-appear font-display mt-5 text-[clamp(3.25rem,11vw,6.75rem)] leading-[0.95] font-normal tracking-[0.14em] text-[#F6EFEA] [animation-delay:120ms]">
          {projectTitle}
        </h1>

        <p className="animate-soft-appear font-display mt-3 text-xl italic text-[#E8B8C0] sm:text-2xl [animation-delay:220ms]">
          {subtitle}
        </p>

        <div
          aria-hidden="true"
          className="animate-soft-appear my-8 h-px w-16 bg-gradient-to-r from-transparent via-[#C9A46B]/70 to-transparent [animation-delay:320ms]"
        />

        <p className="animate-soft-appear text-balance font-display max-w-xl text-[clamp(1.35rem,3.6vw,2rem)] leading-[1.45] font-normal italic text-[#F6EFEA]/92 [animation-delay:420ms]">
          «{leadText}»
        </p>

        <button
          type="button"
          onClick={onEnter}
          className="animate-soft-appear group mt-11 inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full border border-[#C9A46B]/55 bg-[#6B1426]/40 px-8 py-3.5 text-sm font-medium tracking-[0.06em] text-[#F6EFEA] backdrop-blur-sm transition-all duration-300 hover:border-[#E6CCA0] hover:bg-[#8C1D35]/65 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CCA0] focus-visible:ring-offset-4 focus-visible:ring-offset-[#080507] active:scale-[0.98] whitespace-nowrap [animation-delay:560ms]"
        >
          <span>{ctaLabel}</span>
          <ArrowRight
            className="h-4 w-4 text-[#E6CCA0] transition-transform duration-300 group-hover:translate-x-1"
            strokeWidth={1.6}
          />
        </button>
      </div>

      {/* Línea vertical sutil en el borde inferior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-7 left-1/2 h-10 w-px -translate-x-1/2 bg-gradient-to-b from-[#C9A46B]/50 to-transparent"
      />
    </section>
  );
}
