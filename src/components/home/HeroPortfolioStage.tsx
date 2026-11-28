import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PortfolioItem } from '../../types';
import { getPortfolioImageAlt } from '../../data/portfolioData';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';

interface HeroPortfolioStageProps {
  projects: PortfolioItem[];
  language: 'es' | 'en';
  onOpenProject: (project: PortfolioItem) => void;
  onQuoteSimilar: (project: PortfolioItem) => void;
}

const SLIDE_DURATION_MS = 6000;

export const HeroPortfolioStage: React.FC<HeroPortfolioStageProps> = ({
  projects,
  language,
  onOpenProject,
  onQuoteSimilar,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [cycleKey, setCycleKey] = useState(0);

  const safeProjects = projects.length > 0 ? projects : [];
  const activeProject = safeProjects[activeIndex] ?? safeProjects[0];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const isAutoPlaying = !isHovered && !isUserPaused && !prefersReducedMotion && safeProjects.length > 1;

  const goToIndex = useCallback(
    (nextIdx: number) => {
      if (safeProjects.length === 0) return;
      const wrapped = (nextIdx + safeProjects.length) % safeProjects.length;
      setActiveIndex(wrapped);
      setCycleKey((k) => k + 1);
    },
    [safeProjects.length]
  );

  const handleNext = useCallback(() => {
    goToIndex(activeIndex + 1);
  }, [activeIndex, goToIndex]);

  const handlePrev = useCallback(() => {
    goToIndex(activeIndex - 1);
  }, [activeIndex, goToIndex]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % safeProjects.length);
      setCycleKey((k) => k + 1);
    }, SLIDE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isAutoPlaying, safeProjects.length]);

  const handleImageError = (projectId: string) => {
    setFailedImages((prev) => ({ ...prev, [projectId]: true }));
  };

  if (!activeProject) return null;

  const isImageBroken = Boolean(failedImages[activeProject.id]);

  return (
    <div
      className="flex flex-col h-full gap-3.5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-roledescription="carousel"
      aria-label={language === 'es' ? 'Trabajos destacados del estudio' : 'Featured studio works'}
    >
      {/* Main Interactive Showcase Viewport */}
      <div className="relative flex-1 min-h-[340px] sm:min-h-[400px] lg:min-h-[440px] rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0A0A0F] group">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeProject.id}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            {!isImageBroken ? (
              <button
                type="button"
                onClick={() => onOpenProject(activeProject)}
                className="block w-full h-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#00D2FF]"
                aria-label={
                  language === 'es'
                    ? `Abrir caso completo: ${activeProject.title}`
                    : `Open full case study: ${activeProject.title}`
                }
              >
                <img
                  src={activeProject.image}
                  alt={getPortfolioImageAlt(activeProject, language)}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => handleImageError(activeProject.id)}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </button>
            ) : (
              <div
                onClick={() => onOpenProject(activeProject)}
                className="w-full h-full flex flex-col items-center justify-center p-8 text-center cursor-pointer"
                style={{
                  background:
                    'radial-gradient(circle at 25% 20%, rgba(0,210,255,0.18), transparent 55%), radial-gradient(circle at 80% 75%, rgba(255,61,104,0.16), transparent 55%), #0A0A0F',
                }}
              >
                <Sparkles className="w-7 h-7 text-[#00D2FF] mb-3" />
                <p className="font-display text-xl font-bold text-[#F5F5F3]">
                  {activeProject.client || 'Yavi Media Studio'}
                </p>
                <p className="text-xs text-white/60 mt-1 max-w-xs">{activeProject.title}</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Measured top & bottom contrast scrims for guaranteed WCAG AA legibility */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#050507]/85 via-[#050507]/35 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 sm:h-60 bg-gradient-to-t from-[#050507] via-[#050507]/82 to-transparent"
          aria-hidden="true"
        />

        {/* Top Control Row: Counter + Playback + Prev/Next */}
        <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs font-mono text-white/90 tabular-nums">
            <span className="font-bold text-[#F5F5F3]">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <span className="text-white/35" aria-hidden="true">
              /
            </span>
            <span className="text-white/55">{String(safeProjects.length).padStart(2, '0')}</span>
            <span className="text-white/25 hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="text-white/75 hidden sm:inline truncate max-w-[200px]">
              {language === 'es' ? 'Portafolio real' : 'Real portfolio'}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsUserPaused((p) => !p)}
              aria-label={
                isUserPaused
                  ? language === 'es'
                    ? 'Reanudar presentación'
                    : 'Resume slideshow'
                  : language === 'es'
                  ? 'Pausar presentación'
                  : 'Pause slideshow'
              }
              className="w-9 h-9 rounded-full bg-[#050507]/75 border border-white/15 text-white/80 hover:text-white hover:border-white/35 flex items-center justify-center transition-colors cursor-pointer"
            >
              {isUserPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={language === 'es' ? 'Proyecto anterior' : 'Previous project'}
              className="w-9 h-9 rounded-full bg-[#050507]/75 border border-white/15 text-white/80 hover:text-white hover:border-white/35 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={language === 'es' ? 'Siguiente proyecto' : 'Next project'}
              className="w-9 h-9 rounded-full bg-[#050507]/75 border border-white/15 text-white/80 hover:text-white hover:border-white/35 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Case Caption & Direct Actions */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
          {/* Clean Unboxed Metadata */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-white/75 mb-2">
            <span className="text-[#00D2FF] font-semibold">
              {activeProject.client || 'Yavi Media'}
            </span>
            <span className="text-white/30" aria-hidden="true">
              ·
            </span>
            <span>{activeProject.categoryLabel[language]}</span>
            <span className="text-white/30" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums">{activeProject.year}</span>
            {activeProject.documentPages && activeProject.documentPages.length > 0 && (
              <>
                <span className="text-white/30" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#FFB800] font-semibold tabular-nums">
                  {activeProject.documentPages.length}{' '}
                  {language === 'es' ? 'páginas PDF' : 'PDF pages'}
                </span>
              </>
            )}
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#F5F5F3] tracking-tight leading-snug line-clamp-2">
            {activeProject.title}
          </h2>

          {activeProject.highlightMetric && (
            <p className="text-xs sm:text-[13px] text-white/70 mt-1.5 line-clamp-1">
              {activeProject.highlightMetric[language]}
            </p>
          )}

          {/* Direct Action Pair */}
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenProject(activeProject)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold bg-[#F5F5F3] text-[#050507] hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>
                {activeProject.documentPages && activeProject.documentPages.length > 0
                  ? language === 'es'
                    ? 'Explorar menú PDF'
                    : 'Explore PDF menu'
                  : language === 'es'
                  ? 'Ver caso completo'
                  : 'View full case'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onQuoteSimilar(activeProject)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold bg-[#050507]/80 border border-white/20 text-[#F5F5F3] hover:border-[#00D2FF]/60 hover:text-[#00D2FF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{language === 'es' ? 'Cotizar algo similar' : 'Quote something similar'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Filmstrip Thumbnails */}
      <div
        className="grid grid-cols-5 gap-2 sm:gap-2.5"
        role="tablist"
        aria-label={language === 'es' ? 'Seleccionar proyecto destacado' : 'Select featured project'}
      >
        {safeProjects.map((project, idx) => {
          const isActive = idx === activeIndex;
          const isThumbBroken = Boolean(failedImages[project.id]);
          return (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={project.title}
              onClick={() => goToIndex(idx)}
              className={`group relative rounded-xl overflow-hidden border text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00D2FF] ${
                isActive
                  ? 'border-white/75 ring-1 ring-white/20 opacity-100'
                  : 'border-white/[0.1] opacity-55 hover:opacity-90 hover:border-white/30'
              }`}
            >
              {/* Animated Top Progress Indicator on Active Slide */}
              <div className="h-[2px] w-full bg-white/10 overflow-hidden">
                {isActive && (
                  <motion.div
                    key={`progress-${cycleKey}-${isAutoPlaying ? 'play' : 'pause'}`}
                    className="h-full w-full origin-left yavi-spectrum-line"
                    initial={{ scaleX: isAutoPlaying ? 0 : 1 }}
                    animate={{ scaleX: 1 }}
                    transition={
                      isAutoPlaying
                        ? { duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }
                        : { duration: 0.15 }
                    }
                  />
                )}
              </div>

              <div className="relative aspect-[16/10] bg-[#0B0B10] overflow-hidden">
                {!isThumbBroken ? (
                  <img
                    src={project.image}
                    alt={`${language === 'es' ? 'Vista previa:' : 'Preview:'} ${getPortfolioImageAlt(project, language)}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(project.id)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[10px] font-mono text-white/60 px-1 truncate">
                    {project.client || `0${idx + 1}`}
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/85 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute bottom-1 left-1.5 right-1.5 text-[10px] font-medium text-white/90 truncate">
                  {project.client?.split('·')[0].trim() || project.title}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
