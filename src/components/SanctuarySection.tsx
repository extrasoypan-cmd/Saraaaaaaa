import type { CSSProperties } from 'react';
import { StarfieldCanvas } from './StarfieldCanvas';

interface SanctuarySectionProps {
  eyebrow: string;
  centralQuote: string;
  secondaryLine: string;
  interactionHint: string;
}

const FLOATING_HEARTS = [
  { left: '12%', bottom: '18%', size: 11, delay: '0s', duration: '9.5s', driftX: '14px' },
  { left: '24%', bottom: '10%', size: 9, delay: '2.1s', duration: '11s', driftX: '-12px' },
  { left: '38%', bottom: '22%', size: 10, delay: '4.4s', duration: '10.2s', driftX: '16px' },
  { left: '66%', bottom: '14%', size: 12, delay: '1.2s', duration: '9.8s', driftX: '-16px' },
  { left: '79%', bottom: '24%', size: 9, delay: '3.6s', duration: '12s', driftX: '10px' },
  { left: '88%', bottom: '12%', size: 11, delay: '5.5s', duration: '10.6s', driftX: '-14px' },
];

export function SanctuarySection({
  eyebrow,
  centralQuote,
  secondaryLine,
  interactionHint,
}: SanctuarySectionProps) {
  return (
    <section
      id="nosotros"
      aria-labelledby="sanctuary-heading"
      className="relative flex min-h-[78dvh] scroll-mt-14 items-center justify-center overflow-hidden border-y border-[#C9A46B]/14 bg-[#070408] px-6 py-28 sm:min-h-[84dvh] sm:py-36"
    >
      {/* Cielo nocturno interactivo */}
      <div className="absolute inset-0">
        <StarfieldCanvas density="rich" tint="sanctuary" interactive />
      </div>

      {/* Luces ambientales muy sutiles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_28%_38%,rgba(140,29,53,0.18),transparent_48%),radial-gradient(circle_at_72%_68%,rgba(201,164,107,0.11),transparent_46%)]"
      />

      {/* Pequeños corazones flotantes y delicados */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {FLOATING_HEARTS.map((heart, idx) => (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            className="animate-heart-drift absolute text-[#E8B8C0]/45"
            style={
              {
                left: heart.left,
                bottom: heart.bottom,
                width: `${heart.size}px`,
                height: `${heart.size}px`,
                animationDelay: heart.delay,
                '--drift-duration': heart.duration,
                '--drift-x': heart.driftX,
              } as CSSProperties
            }
          >
            <path d="M12 20.4s-7.4-4.5-7.4-9.8A4.2 4.2 0 0 1 12 7.8a4.2 4.2 0 0 1 7.4 2.8c0 5.3-7.4 9.8-7.4 9.8Z" />
          </svg>
        ))}
      </div>

      {/* Texto central */}
      <div className="pointer-events-none relative z-10 mx-auto max-w-3xl text-center">
        <p className="text-xs tracking-[0.26em] text-[#C9A46B]">{eyebrow}</p>

        <h2
          id="sanctuary-heading"
          className="text-balance font-display mt-8 text-[clamp(2.15rem,5.4vw,4rem)] leading-[1.22] font-normal italic text-[#F6EFEA] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]"
        >
          «{centralQuote}»
        </h2>

        <div
          aria-hidden="true"
          className="mx-auto my-8 h-px w-20 bg-gradient-to-r from-transparent via-[#C9A46B]/65 to-transparent"
        />

        <p className="mx-auto max-w-xl text-[0.98rem] leading-relaxed text-[#E8D8D0]/85">
          {secondaryLine}
        </p>

        <p className="mt-12 text-xs tracking-[0.18em] text-[#C9A46B]/80">
          {interactionHint}
        </p>
      </div>
    </section>
  );
}
