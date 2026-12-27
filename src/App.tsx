import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { historiaConfig, type StoryPhoto } from './config/historiaConfig';
import { FinaleSection } from './components/FinaleSection';
import { IntroSection } from './components/IntroSection';
import { LetterSection } from './components/LetterSection';
import { PhotoLightbox } from './components/PhotoLightbox';
import { ReasonsSection } from './components/ReasonsSection';
import { SanctuarySection } from './components/SanctuarySection';
import { StorySection } from './components/StorySection';
import {
  getAdjacentPhotoIndex,
  resolveFeaturedPhotos,
  shouldAutostartFromSearch,
  toggleRevealedReason,
} from './utils/storyLogic';

export default function App() {
  const [hasEntered, setHasEntered] = useState<boolean>(() =>
    typeof window !== 'undefined' ? shouldAutostartFromSearch(window.location.search) : false,
  );
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showVeil, setShowVeil] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [revealedReasonIds, setRevealedReasonIds] = useState<string[]>([]);
  const [resetSignal, setResetSignal] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const timerRefs = useRef<number[]>([]);

  const featuredPhotos = useMemo(() => resolveFeaturedPhotos(historiaConfig), []);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    return () => {
      timerRefs.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const clearTransitionTimers = useCallback(() => {
    timerRefs.current.forEach((id) => window.clearTimeout(id));
    timerRefs.current = [];
  }, []);

  const handleEnterStory = useCallback(() => {
    if (isTransitioning) {
      return;
    }
    clearTransitionTimers();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setHasEntered(true);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    setIsTransitioning(true);
    setShowVeil(true);

    const swapTimer = window.setTimeout(() => {
      setHasEntered(true);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 460);

    const endTimer = window.setTimeout(() => {
      setIsTransitioning(false);
      setShowVeil(false);
      timerRefs.current = [];
    }, 1150);

    timerRefs.current.push(swapTimer, endTimer);
  }, [isTransitioning, clearTransitionTimers]);

  const handleReplayStory = useCallback(() => {
    if (isTransitioning) {
      return;
    }
    clearTransitionTimers();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const resetState = () => {
      setActivePhotoIndex(null);
      setRevealedReasonIds([]);
      setResetSignal((n) => n + 1);
      setHasEntered(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    if (reduced) {
      resetState();
      return;
    }

    setIsTransitioning(true);
    setShowVeil(true);
    const swapTimer = window.setTimeout(resetState, 430);
    const endTimer = window.setTimeout(() => {
      setIsTransitioning(false);
      setShowVeil(false);
      timerRefs.current = [];
    }, 1100);
    timerRefs.current.push(swapTimer, endTimer);
  }, [isTransitioning, clearTransitionTimers]);

  const handleOpenPhoto = useCallback((photo: StoryPhoto) => {
    const idx = historiaConfig.storySection.photos.findIndex((item) => item.id === photo.id);
    setActivePhotoIndex(idx >= 0 ? idx : 0);
  }, []);

  const handleNavigateLightbox = useCallback((delta: number) => {
    setActivePhotoIndex((current) => {
      if (current === null) {
        return null;
      }
      return getAdjacentPhotoIndex(current, delta, historiaConfig.storySection.photos.length);
    });
  }, []);

  const handleToggleReason = useCallback((id: string) => {
    setRevealedReasonIds((prev) => toggleRevealedReason(prev, id));
  }, []);

  const handleJumpTo = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div
      className="relative min-h-[100dvh] bg-[#080507] text-[#F6EFEA]"
      data-experience-state={hasEntered ? 'story' : 'intro'}
    >
      {/* Velo cinematográfico para transiciones suaves */}
      {showVeil && (
        <div
          aria-hidden="true"
          className="animate-veil-sweep pointer-events-none fixed inset-0 z-50 bg-[radial-gradient(circle_at_center,rgba(140,29,53,0.48),#080507_72%)]"
        />
      )}

      {!hasEntered ? (
        <IntroSection
          projectTitle={historiaConfig.identity.projectTitle}
          subtitle={historiaConfig.identity.subtitle}
          leadText={historiaConfig.intro.leadText}
          ctaLabel={historiaConfig.intro.ctaLabel}
          hintLabel={historiaConfig.intro.hintLabel}
          isExiting={isTransitioning}
          onEnter={handleEnterStory}
        />
      ) : (
        <>
          {/* Barra superior discreta y de 3 zonas */}
          <header
            className={`safe-top fixed top-0 right-0 left-0 z-30 transition-all duration-300 ${
              isScrolled
                ? 'border-b border-[#C9A46B]/14 bg-[#080507]/82 backdrop-blur-md'
                : 'border-b border-transparent bg-transparent'
            }`}
          >
            <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:gap-8 sm:px-8">
              <a
                href="#historia"
                onClick={(e) => {
                  e.preventDefault();
                  handleJumpTo('historia');
                }}
                className="font-display inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center whitespace-nowrap text-xl tracking-[0.18em] text-[#F6EFEA] transition-colors hover:text-[#E6CCA0]"
              >
                {historiaConfig.identity.projectTitle}
              </a>

              <nav
                aria-label="Secciones de nuestra historia"
                className="hidden items-center gap-7 text-xs tracking-[0.1em] text-[#CBBcb4] md:flex"
              >
                <a
                  href="#historia"
                  onClick={(e) => {
                    e.preventDefault();
                    handleJumpTo('historia');
                  }}
                  className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap transition-colors hover:text-[#F6EFEA]"
                >
                  {historiaConfig.navigation.story}
                </a>
                <a
                  href="#nosotros"
                  onClick={(e) => {
                    e.preventDefault();
                    handleJumpTo('nosotros');
                  }}
                  className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap transition-colors hover:text-[#F6EFEA]"
                >
                  {historiaConfig.navigation.sanctuary}
                </a>
                <a
                  href="#razones"
                  onClick={(e) => {
                    e.preventDefault();
                    handleJumpTo('razones');
                  }}
                  className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap transition-colors hover:text-[#F6EFEA]"
                >
                  {historiaConfig.navigation.reasons}
                </a>
                <a
                  href="#final"
                  onClick={(e) => {
                    e.preventDefault();
                    handleJumpTo('final');
                  }}
                  className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap transition-colors hover:text-[#F6EFEA]"
                >
                  {historiaConfig.navigation.finale}
                </a>
              </nav>

              <button
                type="button"
                onClick={() => handleJumpTo('carta')}
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-[#C9A46B]/40 bg-[#6B1426]/30 px-4 py-2 text-xs text-[#F6EFEA] transition-colors hover:border-[#E6CCA0] hover:bg-[#8C1D35]/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6CCA0]"
              >
                {historiaConfig.navigation.letter}
              </button>
            </div>
          </header>

          <main className="w-full">
            <StorySection
              eyebrow={historiaConfig.storySection.eyebrow}
              title={historiaConfig.storySection.title}
              description={historiaConfig.storySection.description}
              photos={historiaConfig.storySection.photos}
              onSelectPhoto={handleOpenPhoto}
            />

            <SanctuarySection
              eyebrow={historiaConfig.sanctuarySection.eyebrow}
              centralQuote={historiaConfig.sanctuarySection.centralQuote}
              secondaryLine={historiaConfig.sanctuarySection.secondaryLine}
              interactionHint={historiaConfig.sanctuarySection.interactionHint}
            />

            <LetterSection
              eyebrow={historiaConfig.letterSection.eyebrow}
              title={historiaConfig.letterSection.title}
              envelopeLabel={historiaConfig.letterSection.envelopeLabel}
              envelopeHint={historiaConfig.letterSection.envelopeHint}
              sealInitials={historiaConfig.letterSection.sealInitials}
              greeting={historiaConfig.letterSection.greeting}
              paragraphs={historiaConfig.letterSection.paragraphs}
              closing={historiaConfig.letterSection.closing}
              signature={historiaConfig.letterSection.signature}
              showAllLabel={historiaConfig.letterSection.showAllLabel}
              replayLabel={historiaConfig.letterSection.replayLabel}
              closeEnvelopeLabel={historiaConfig.letterSection.closeEnvelopeLabel}
              resetSignal={resetSignal}
            />

            <ReasonsSection
              eyebrow={historiaConfig.reasonsSection.eyebrow}
              title={historiaConfig.reasonsSection.title}
              description={historiaConfig.reasonsSection.description}
              hintUnopened={historiaConfig.reasonsSection.hintUnopened}
              hintOpened={historiaConfig.reasonsSection.hintOpened}
              completedMessage={historiaConfig.reasonsSection.completedMessage}
              reasons={historiaConfig.reasonsSection.reasons}
              revealedIds={revealedReasonIds}
              onToggleReason={handleToggleReason}
            />

            <FinaleSection
              eyebrow={historiaConfig.finaleSection.eyebrow}
              mainQuote={historiaConfig.finaleSection.mainQuote}
              signature={historiaConfig.finaleSection.signature}
              replayButtonLabel={historiaConfig.finaleSection.replayButtonLabel}
              featuredPhotos={featuredPhotos}
              onSelectPhoto={handleOpenPhoto}
              onReplay={handleReplayStory}
            />
          </main>

          {/* Pie de página discreto */}
          <footer className="safe-bottom border-t border-[#F6EFEA]/8 bg-[#070305] px-6 py-8 text-center">
            <p className="font-display text-base italic text-[#CBBcb4]/85">
              {historiaConfig.identity.projectTitle} · {historiaConfig.identity.subtitle}
            </p>
            <p className="mt-1 text-xs text-[#CBBcb4]/60">
              {historiaConfig.identity.signatureLine}
            </p>
          </footer>
        </>
      )}

      {activePhotoIndex !== null && (
        <PhotoLightbox
          photos={historiaConfig.storySection.photos}
          activeIndex={activePhotoIndex}
          onClose={() => setActivePhotoIndex(null)}
          onNavigate={handleNavigateLightbox}
        />
      )}
    </div>
  );
}
