import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  Rows3,
  Presentation,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BROCHURE_PDF_URL, BROCHURE_DOWNLOAD_FILENAME } from './BrochureSection';

interface BrochurePage {
  number: number;
  src: string;
  label: { es: string; en: string };
}

export const BROCHURE_PAGES: BrochurePage[] = [
  { number: 1, src: '/assets/brochure-pages/page-01.jpg', label: { es: 'Portada 2026', en: '2026 Cover' } },
  { number: 2, src: '/assets/brochure-pages/page-02.jpg', label: { es: '¿Quiénes somos?', en: 'About Us' } },
  { number: 3, src: '/assets/brochure-pages/page-03.jpg', label: { es: 'Nuestros Servicios', en: 'Our Services' } },
  { number: 4, src: '/assets/brochure-pages/page-04.jpg', label: { es: 'Paquetes de Diseño', en: 'Design Packages' } },
  { number: 5, src: '/assets/brochure-pages/page-05.jpg', label: { es: 'Páginas Web y Landing', en: 'Websites & Landing Pages' } },
  { number: 6, src: '/assets/brochure-pages/page-06.jpg', label: { es: 'Producción Audiovisual', en: 'Audiovisual Production' } },
  { number: 7, src: '/assets/brochure-pages/page-07.jpg', label: { es: 'Ilustración Digital', en: 'Digital Illustration' } },
  { number: 8, src: '/assets/brochure-pages/page-08.jpg', label: { es: 'Asesoría Creativa', en: 'Creative Consulting' } },
  { number: 9, src: '/assets/brochure-pages/page-09.jpg', label: { es: 'Portafolio', en: 'Portfolio' } },
  { number: 10, src: '/assets/brochure-pages/page-10.jpg', label: { es: 'Grupo TRG — Branding', en: 'Grupo TRG — Branding' } },
  { number: 11, src: '/assets/brochure-pages/page-11.jpg', label: { es: 'Varadero — Marimondas', en: 'Varadero — Carnival' } },
  { number: 12, src: '/assets/brochure-pages/page-12.jpg', label: { es: 'Nicolle Barón — Marca', en: 'Nicolle Barón — Brand' } },
  { number: 13, src: '/assets/brochure-pages/page-13.jpg', label: { es: 'Entre Barriles', en: 'Entre Barriles' } },
  { number: 14, src: '/assets/brochure-pages/page-14.jpg', label: { es: 'Chocolate Whisky Bar', en: 'Chocolate Whisky Bar' } },
  { number: 15, src: '/assets/brochure-pages/page-15.jpg', label: { es: 'Chonchi Crunchy', en: 'Chonchi Crunchy' } },
  { number: 16, src: '/assets/brochure-pages/page-16.jpg', label: { es: 'Desgranado Buffalo', en: 'Desgranado Buffalo' } },
  { number: 17, src: '/assets/brochure-pages/page-17.jpg', label: { es: 'Buffalo Grill 25 Años', en: 'Buffalo Grill 25 Years' } },
  { number: 18, src: '/assets/brochure-pages/page-18.jpg', label: { es: 'Nuestra Metodología', en: 'Our Methodology' } },
  { number: 19, src: '/assets/brochure-pages/page-19.jpg', label: { es: 'Contacto', en: 'Contact' } },
];

interface BrochureViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrochureViewerModal: React.FC<BrochureViewerModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'slides' | 'scroll'>('slides');
  const [isZoomed, setIsZoomed] = useState(false);
  const activeThumbRef = useRef<HTMLButtonElement | null>(null);

  const totalPages = BROCHURE_PAGES.length;
  const currentPage = BROCHURE_PAGES[currentIndex];

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (viewMode === 'slides' && e.key === 'ArrowRight') {
        setCurrentIndex((prev) => Math.min(prev + 1, totalPages - 1));
        setIsZoomed(false);
      } else if (viewMode === 'slides' && e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => Math.max(prev - 1, 0));
        setIsZoomed(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, viewMode, totalPages]);

  useEffect(() => {
    if (isOpen && viewMode === 'slides' && activeThumbRef.current) {
      activeThumbRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [currentIndex, isOpen, viewMode]);

  if (!isOpen) return null;

  const goPrev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
    setIsZoomed(false);
  };

  const goNext = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, totalPages - 1));
    setIsZoomed(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#08080A]/95 backdrop-blur-md text-[#F5F5F3]"
      role="dialog"
      aria-modal="true"
      aria-label={
        language === 'es'
          ? 'Visor en línea del Brochure de servicios Yavi Media Studio 2026'
          : 'Yavi Media Studio 2026 Services Brochure Online Viewer'
      }
      onClick={onClose}
    >
      {/* Top Toolbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#0F0F12] shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title & page metadata */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-white truncate">
              {language === 'es' ? 'Brochure de Servicios 2026' : '2026 Services Brochure'}
            </h3>
            <p className="text-xs text-white/55 font-mono truncate">
              {viewMode === 'slides' ? (
                <>
                  <span className="tabular-nums text-[#7F77DD] font-semibold">
                    {currentIndex + 1} / {totalPages}
                  </span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{currentPage.label[language]}</span>
                </>
              ) : (
                <>
                  <span className="tabular-nums text-[#7F77DD] font-semibold">{totalPages}</span>
                  <span className="ml-1">{language === 'es' ? 'páginas · Vista continua' : 'pages · Continuous view'}</span>
                </>
              )}
            </p>
          </div>
        </div>

        {/* Mode toggle, Zoom, Download, Close */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Slides / Scroll segmented control */}
          <div className="flex items-center p-0.5 rounded-lg bg-white/[0.06] border border-white/10">
            <button
              type="button"
              onClick={() => setViewMode('slides')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'slides'
                  ? 'bg-[#7F77DD] text-white'
                  : 'text-white/65 hover:text-white'
              }`}
              title={language === 'es' ? 'Vista por diapositivas' : 'Slide view'}
            >
              <Presentation className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{language === 'es' ? 'Páginas' : 'Slides'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode('scroll');
                setIsZoomed(false);
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'scroll'
                  ? 'bg-[#7F77DD] text-white'
                  : 'text-white/65 hover:text-white'
              }`}
              title={language === 'es' ? 'Vista continua tipo documento' : 'Continuous scroll view'}
            >
              <Rows3 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{language === 'es' ? 'Continuo' : 'Scroll'}</span>
            </button>
          </div>

          {/* Zoom toggle (slides mode only) */}
          {viewMode === 'slides' && (
            <button
              type="button"
              onClick={() => setIsZoomed((z) => !z)}
              className="p-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
              aria-label={isZoomed ? (language === 'es' ? 'Alejar' : 'Zoom out') : (language === 'es' ? 'Acercar' : 'Zoom in')}
              title={isZoomed ? (language === 'es' ? 'Ajustar a pantalla' : 'Fit to screen') : (language === 'es' ? 'Ampliar página' : 'Zoom in')}
            >
              {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
            </button>
          )}

          {/* Download PDF */}
          <a
            href={BROCHURE_PDF_URL}
            download={BROCHURE_DOWNLOAD_FILENAME}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#7F77DD] hover:bg-[#6e65cc] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{language === 'es' ? 'Descargar PDF' : 'Download PDF'}</span>
          </a>

          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.16] border border-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
            aria-label={language === 'es' ? 'Cerrar visor' : 'Close viewer'}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      {viewMode === 'slides' ? (
        <>
          <div
            className="relative flex-1 min-h-0 flex items-center justify-center p-3 sm:p-6 overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Arrow */}
            <button
              type="button"
              onClick={goPrev}
              disabled={currentIndex === 0}
              className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-black/75 hover:bg-[#7F77DD] disabled:opacity-25 disabled:hover:bg-black/75 border border-white/15 text-white transition-colors cursor-pointer disabled:cursor-not-allowed shadow-xl"
              aria-label={language === 'es' ? 'Página anterior' : 'Previous page'}
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Active Slide Image */}
            <div
              className={`relative transition-all duration-200 flex items-center justify-center ${
                isZoomed ? 'w-[140vw] sm:w-[115vw] max-w-none cursor-zoom-out' : 'max-w-5xl w-full cursor-zoom-in'
              }`}
              onClick={() => setIsZoomed((z) => !z)}
            >
              <img
                key={currentPage.src}
                src={currentPage.src}
                alt={`${language === 'es' ? 'Página' : 'Page'} ${currentPage.number} — ${currentPage.label[language]}`}
                referrerPolicy="no-referrer"
                className={`w-full h-auto rounded-lg border border-white/15 shadow-2xl bg-[#0F0F12] ${
                  isZoomed ? '' : 'max-h-[70vh] object-contain'
                }`}
              />
            </div>

            {/* Right Arrow */}
            <button
              type="button"
              onClick={goNext}
              disabled={currentIndex === totalPages - 1}
              className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-black/75 hover:bg-[#7F77DD] disabled:opacity-25 disabled:hover:bg-black/75 border border-white/15 text-white transition-colors cursor-pointer disabled:cursor-not-allowed shadow-xl"
              aria-label={language === 'es' ? 'Página siguiente' : 'Next page'}
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Bottom Thumbnail Strip */}
          <div
            className="border-t border-white/10 bg-[#0F0F12] px-4 py-3 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-7xl mx-auto flex items-center gap-2.5 overflow-x-auto pb-1">
              {BROCHURE_PAGES.map((page, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={page.number}
                    ref={isActive ? activeThumbRef : null}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setIsZoomed(false);
                    }}
                    className={`group relative shrink-0 w-24 sm:w-28 rounded-md overflow-hidden border transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#7F77DD] ring-2 ring-[#7F77DD]/40 opacity-100'
                        : 'border-white/10 opacity-55 hover:opacity-90 hover:border-white/30'
                    }`}
                    title={`${page.number}. ${page.label[language]}`}
                  >
                    <div className="aspect-video bg-[#0A0A0A]">
                      <img
                        src={page.src}
                        alt={page.label[language]}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono tabular-nums text-white">
                      {page.number}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      ) : (
        /* Continuous Vertical Scroll Mode (Full PDF reading experience) */
        <div
          className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-8 py-6 sm:py-8"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="max-w-5xl mx-auto space-y-6">
            {BROCHURE_PAGES.map((page) => (
              <div
                key={page.number}
                className="rounded-xl overflow-hidden border border-white/10 bg-[#0F0F12] shadow-xl"
              >
                <div className="px-4 py-2 border-b border-white/10 flex items-center justify-between text-xs text-white/55 font-mono">
                  <span>{page.label[language]}</span>
                  <span className="tabular-nums">
                    {page.number} / {totalPages}
                  </span>
                </div>
                <img
                  src={page.src}
                  alt={`${language === 'es' ? 'Página' : 'Page'} ${page.number} — ${page.label[language]}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
