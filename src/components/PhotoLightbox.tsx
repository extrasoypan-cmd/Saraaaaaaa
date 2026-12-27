import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { StoryPhoto } from '../config/historiaConfig';
import { getPhotoDisplayDimensions } from '../utils/storyLogic';

interface PhotoLightboxProps {
  photos: StoryPhoto[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (delta: number) => void;
}

export function PhotoLightbox({ photos, activeIndex, onClose, onNavigate }: PhotoLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const photo = photos[activeIndex];

  useEffect(() => {
    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate(1);
      } else if (event.key === 'ArrowLeft') {
        onNavigate(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, onNavigate]);

  if (!photo) {
    return null;
  }

  const { aspectRatio, isQuarterTurn } = getPhotoDisplayDimensions(photo);
  const rotation = photo.rotationDeg ?? 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Fotografía: ${photo.title}`}
      className="fixed inset-0 z-50 flex flex-col bg-[#060405]/95 backdrop-blur-md"
    >
      {/* Barra superior */}
      <div className="safe-top flex items-center justify-between gap-4 px-4 pb-3 sm:px-8">
        <div className="min-w-0">
          <p className="text-xs text-[#C9A46B]">
            {photo.chapter}
            <span className="mx-2 text-[#F6EFEA]/30">·</span>
            <span className="tabular-nums">
              {activeIndex + 1} / {photos.length}
            </span>
          </p>
          <p className="truncate font-display text-xl italic text-[#F6EFEA] sm:text-2xl">{photo.title}</p>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar galería"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F6EFEA]/18 bg-[#120A0E] text-[#F6EFEA] transition-colors hover:border-[#C9A46B]/60 hover:text-[#E6CCA0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CCA0]"
        >
          <X className="h-5 w-5" strokeWidth={1.6} />
        </button>
      </div>

      {/* Área de fotografía */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-2 sm:px-16">
        <button
          type="button"
          onClick={() => onNavigate(-1)}
          aria-label="Fotografía anterior"
          className="hidden h-11 w-11 items-center justify-center rounded-full border border-[#F6EFEA]/15 bg-[#0B0608]/80 text-[#F6EFEA] backdrop-blur-sm transition-colors hover:border-[#C9A46B]/60 hover:text-[#E6CCA0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CCA0] sm:absolute sm:left-5 sm:flex"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
        </button>

        <div
          className="flex max-h-full max-w-full items-center justify-center overflow-hidden rounded-[6px] border border-[#F6EFEA]/12 bg-[#0D070A] shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
          style={{
            aspectRatio: String(aspectRatio),
            height: aspectRatio < 0.72 ? 'min(66dvh, 760px)' : 'auto',
            width: aspectRatio >= 0.72 ? 'min(90vw, 620px)' : 'auto',
            maxHeight: '66dvh',
            maxWidth: '90vw',
          }}
        >
          <img
            src={photo.src}
            alt={photo.alt}
            referrerPolicy="no-referrer"
            style={
              isQuarterTurn
                ? {
                    width: `${(photo.width / photo.height) * 100}%`,
                    height: `${(photo.height / photo.width) * 100}%`,
                    transform: `rotate(${rotation}deg)`,
                  }
                : rotation === 180
                  ? { width: '100%', height: '100%', transform: 'rotate(180deg)' }
                  : { width: '100%', height: '100%' }
            }
            className="max-w-none object-contain"
          />
        </div>

        <button
          type="button"
          onClick={() => onNavigate(1)}
          aria-label="Siguiente fotografía"
          className="hidden h-11 w-11 items-center justify-center rounded-full border border-[#F6EFEA]/15 bg-[#0B0608]/80 text-[#F6EFEA] backdrop-blur-sm transition-colors hover:border-[#C9A46B]/60 hover:text-[#E6CCA0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CCA0] sm:absolute sm:right-5 sm:flex"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
        </button>
      </div>

      {/* Pie romántico + controles táctiles en móvil */}
      <div className="safe-bottom mx-auto w-full max-w-2xl px-6 pt-2 text-center">
        <p className="font-display text-lg italic leading-relaxed text-[#F6EFEA] sm:text-xl">
          «{photo.phrase}»
        </p>
        <p className="mt-1 text-xs text-[#CBBcb4]/80">{photo.footnote}</p>

        <div className="mt-4 flex items-center justify-center gap-6 sm:hidden">
          <button
            type="button"
            onClick={() => onNavigate(-1)}
            aria-label="Fotografía anterior en móvil"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F6EFEA]/18 bg-[#120A0E] text-[#F6EFEA] active:scale-95"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
          </button>
          <span className="text-xs text-[#C9A46B] tabular-nums">
            {activeIndex + 1} / {photos.length}
          </span>
          <button
            type="button"
            onClick={() => onNavigate(1)}
            aria-label="Siguiente fotografía en móvil"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F6EFEA]/18 bg-[#120A0E] text-[#F6EFEA] active:scale-95"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </div>
  );
}
