import { useState } from 'react';
import { Expand } from 'lucide-react';
import type { StoryPhoto } from '../config/historiaConfig';
import { getPhotoDisplayDimensions } from '../utils/storyLogic';

interface PhotoFrameProps {
  photo: StoryPhoto;
  onOpen: (photo: StoryPhoto) => void;
  /** Permite mostrar versión compacta (ej. escena final) sin texto debajo */
  compact?: boolean;
  priority?: boolean;
}

export function PhotoFrame({ photo, onOpen, compact = false, priority = false }: PhotoFrameProps) {
  const [hasError, setHasError] = useState(false);
  const { aspectRatio, isQuarterTurn } = getPhotoDisplayDimensions(photo);
  const rotation = photo.rotationDeg ?? 0;

  const isPolaroid = photo.frame === 'polaroid-left' || photo.frame === 'polaroid-right';
  const isVelvet = photo.frame === 'velvet';
  const isCollage = photo.frame === 'collage';

  const frameWrapperClass = isPolaroid
    ? `bg-[#F4ECE4] text-[#24161B] p-3 sm:p-3.5 ${compact ? 'pb-4' : 'pb-11 sm:pb-12'} rounded-[4px] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] ${
        photo.frame === 'polaroid-left' ? 'sm:-rotate-[1.6deg]' : 'sm:rotate-[1.8deg]'
      }`
    : isVelvet
      ? 'bg-[#140A0F] p-2.5 sm:p-3 border border-[#C9A46B]/30 rounded-[8px] shadow-[0_26px_65px_-22px_rgba(140,29,53,0.45)]'
      : isCollage
        ? 'bg-[#12090E] p-2 border border-[#E8B8C0]/20 rounded-[10px] shadow-[0_28px_70px_-24px_rgba(0,0,0,0.92)]'
        : 'bg-[#120A0E] p-2 sm:p-2.5 border border-[#F6EFEA]/12 rounded-[6px] shadow-[0_28px_70px_-22px_rgba(0,0,0,0.9)]';

  // Cuando la imagen se gira ±90°, ajustamos sus dimensiones relativas al contenedor invertido
  // para que jamás se recorte ni se deforme ningún rostro.
  const innerImageStyle = isQuarterTurn
    ? {
        width: `${(photo.width / photo.height) * 100}%`,
        height: `${(photo.height / photo.width) * 100}%`,
        transform: `rotate(${rotation}deg)`,
      }
    : rotation === 180
      ? {
          width: '100%',
          height: '100%',
          transform: 'rotate(180deg)',
        }
      : {
          width: '100%',
          height: '100%',
        };

  return (
    <button
      type="button"
      onClick={() => onOpen(photo)}
      aria-label={`Ampliar fotografía: ${photo.title}`}
      className={`group relative block w-full text-left transition-transform duration-500 ease-out hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CCA0] focus-visible:ring-offset-4 focus-visible:ring-offset-[#080507] ${frameWrapperClass}`}
    >
      <div
        className={`relative w-full overflow-hidden rounded-[2px] ${
          isPolaroid ? 'bg-[#1C1216]' : 'bg-[#0C0709]'
        }`}
        style={{ aspectRatio: String(aspectRatio) }}
      >
        {hasError ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1C0C13] via-[#10070B] to-[#080507] p-6 text-center">
            <span className="font-display text-2xl italic text-[#E8B8C0]">{photo.title}</span>
            <span className="mt-2 text-xs text-[#CBBcb4]/80">{photo.chapter}</span>
          </div>
        ) : (
          <div className="flex h-full w-full items-center justify-center overflow-hidden">
            <img
              src={photo.src}
              alt={photo.alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              style={innerImageStyle}
              className="max-w-none object-contain transition-transform duration-700 ease-out group-hover:scale-[1.015]"
            />
          </div>
        )}

        {/* Discreto icono de ampliación en la esquina (oculto en miniaturas del final para no tapar rostros) */}
        {!compact && (
          <span
            aria-hidden="true"
            className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#080507]/55 text-[#F6EFEA] opacity-65 backdrop-blur-sm transition-opacity duration-300 sm:h-9 sm:w-9 sm:opacity-0 sm:group-hover:opacity-100"
          >
            <Expand className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.6} />
          </span>
        )}
      </div>

      {!compact && isPolaroid && (
        <div className="pointer-events-none absolute right-4 bottom-3 left-4 flex items-baseline justify-between gap-3">
          <span className="truncate font-display text-[1.1rem] italic text-[#311A22]">{photo.title}</span>
          <span className="shrink-0 text-[11px] tracking-wide text-[#6B4A53]">{photo.chapter}</span>
        </div>
      )}
    </button>
  );
}
