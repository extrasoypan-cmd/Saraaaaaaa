import { useEffect, useRef } from 'react';
import type { StoryPhoto } from '../config/historiaConfig';
import { PhotoFrame } from './PhotoFrame';

interface StorySectionProps {
  eyebrow: string;
  title: string;
  description: string;
  photos: StoryPhoto[];
  onSelectPhoto: (photo: StoryPhoto) => void;
}

function StoryChapterItem({
  photo,
  index,
  onSelectPhoto,
}: {
  photo: StoryPhoto;
  index: number;
  onSelectPhoto: (photo: StoryPhoto) => void;
}) {
  const itemRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = itemRef.current;
    if (!el) {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -6% 0px',
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isCollage = photo.frame === 'collage';
  const isReversed = index % 2 === 1;

  if (isCollage) {
    return (
      <article
        ref={itemRef}
        data-anim={photo.animation}
        className="story-reveal mx-auto flex max-w-4xl flex-col items-center gap-10 pt-4 text-center md:grid md:grid-cols-12 md:items-center md:gap-12 md:text-left"
      >
        <div className="w-full max-w-[340px] md:col-span-6 md:max-w-[380px] md:justify-self-center">
          <PhotoFrame photo={photo} onOpen={onSelectPhoto} />
        </div>

        <div className="max-w-md md:col-span-6">
          <p className="text-xs tracking-[0.22em] text-[#C9A46B]">{photo.chapter}</p>
          <h3 className="text-balance font-display mt-3 text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-normal text-[#F6EFEA]">
            {photo.title}
          </h3>
          <div
            aria-hidden="true"
            className="mx-auto my-6 h-px w-12 bg-[#C9A46B]/50 md:mx-0"
          />
          <p className="font-display text-[clamp(1.25rem,2.4vw,1.65rem)] italic leading-[1.55] text-[#F6EFEA]/90">
            «{photo.phrase}»
          </p>
          <p className="mt-5 text-sm leading-relaxed text-[#CBBcb4]">{photo.footnote}</p>
        </div>
      </article>
    );
  }

  return (
    <article
      ref={itemRef}
      data-anim={photo.animation}
      className="story-reveal grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12 lg:gap-16"
    >
      <div
        className={`mx-auto w-full max-w-[400px] sm:max-w-[430px] md:col-span-6 md:max-w-none ${
          isReversed ? 'md:order-2 md:pl-4' : 'md:order-1 md:pr-4'
        }`}
      >
        <PhotoFrame photo={photo} onOpen={onSelectPhoto} priority={index === 0} />
      </div>

      <div
        className={`mx-auto max-w-md text-center md:col-span-6 md:mx-0 md:text-left ${
          isReversed ? 'md:order-1 md:justify-self-end md:pr-4' : 'md:order-2 md:pl-4'
        }`}
      >
        <p className="text-xs tracking-[0.22em] text-[#C9A46B]">{photo.chapter}</p>
        <h3 className="text-balance font-display mt-3 text-[clamp(2rem,3.8vw,2.9rem)] leading-[1.1] font-normal text-[#F6EFEA]">
          {photo.title}
        </h3>
        <div
          aria-hidden="true"
          className="mx-auto my-6 h-px w-12 bg-[#C9A46B]/50 md:mx-0"
        />
        <p className="font-display text-[clamp(1.25rem,2.3vw,1.62rem)] italic leading-[1.55] text-[#F6EFEA]/90">
          «{photo.phrase}»
        </p>
        <p className="mt-5 text-sm leading-relaxed text-[#CBBcb4]">{photo.footnote}</p>
      </div>
    </article>
  );
}

export function StorySection({ eyebrow, title, description, photos, onSelectPhoto }: StorySectionProps) {
  return (
    <section
      id="historia"
      aria-labelledby="story-heading"
      className="relative scroll-mt-14 overflow-hidden bg-[#080507] px-5 py-24 sm:px-8 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[36rem] bg-[radial-gradient(ellipse_60%_65%_at_50%_20%,rgba(107,20,38,0.22),transparent_72%)]"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Encabezado editorial */}
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-xs tracking-[0.26em] text-[#C9A46B]">{eyebrow}</p>
          <h2
            id="story-heading"
            className="text-balance font-display mt-3 text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.04] font-normal text-[#F6EFEA]"
          >
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[0.98rem] leading-relaxed text-[#CBBcb4]">
            {description}
          </p>
        </header>

        {/* Capítulos fotográficos */}
        <div className="mt-20 space-y-24 sm:mt-24 sm:space-y-32 lg:space-y-36">
          {photos.map((photo, index) => (
            <StoryChapterItem
              key={photo.id}
              photo={photo}
              index={index}
              onSelectPhoto={onSelectPhoto}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
