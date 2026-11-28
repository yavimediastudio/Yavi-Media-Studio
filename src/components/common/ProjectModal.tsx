import React, { useState, useEffect, useRef } from 'react';
import { PortfolioItem } from '../../types';
import { getPortfolioImageAlt } from '../../data/portfolioData';
import { useLanguage } from '../../context/LanguageContext';
import {
  X,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  ZoomIn,
  ZoomOut,
  LayoutGrid,
  BookOpen,
  FileText,
} from 'lucide-react';

interface ProjectModalProps {
  project: PortfolioItem | null;
  onClose: () => void;
  onQuoteSimilar: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onQuoteSimilar,
}) => {
  const { language, t } = useLanguage();
  const [activePageIndex, setActivePageIndex] = useState(0);
  const [pageViewMode, setPageViewMode] = useState<'single' | 'grid'>('single');
  const [isZoomed, setIsZoomed] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const activeThumbRef = useRef<HTMLButtonElement | null>(null);

  const documentPages = project?.documentPages ?? [];
  const hasDocumentViewer = documentPages.length > 0;
  const totalPages = documentPages.length;
  const currentPage = hasDocumentViewer ? documentPages[activePageIndex] ?? documentPages[0] : null;

  useEffect(() => {
    setActivePageIndex(0);
    setPageViewMode('single');
    setIsZoomed(false);
    setFailedImages({});
  }, [project?.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (hasDocumentViewer && pageViewMode === 'single' && e.key === 'ArrowRight') {
        setActivePageIndex((prev) => Math.min(prev + 1, totalPages - 1));
        setIsZoomed(false);
      } else if (hasDocumentViewer && pageViewMode === 'single' && e.key === 'ArrowLeft') {
        setActivePageIndex((prev) => Math.max(prev - 1, 0));
        setIsZoomed(false);
      }
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, hasDocumentViewer, pageViewMode, totalPages]);

  useEffect(() => {
    if (project && hasDocumentViewer && pageViewMode === 'single' && activeThumbRef.current) {
      activeThumbRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [activePageIndex, project, hasDocumentViewer, pageViewMode]);

  if (!project) return null;

  const markImageFailed = (src: string) => {
    setFailedImages((prev) => ({ ...prev, [src]: true }));
  };

  const pdfButtonLabel = project.pdfLabel
    ? project.pdfLabel[language]
    : language === 'es'
    ? 'Descargar Manual en PDF'
    : 'Download Brand Manual PDF';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#0F0F0F] border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl text-[#F5F5F3]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 z-10 p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/15 transition-colors text-white/80 hover:text-white cursor-pointer"
          aria-label={t('portfolio.modal.close')}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="pr-12">
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/60 mb-2">
            <span className="font-semibold text-[#7F77DD]">{project.categoryLabel[language]}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
            {project.client && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-white font-medium">
                  {language === 'es' ? 'Cliente:' : 'Client:'} {project.client}
                </span>
              </>
            )}
            {project.highlightMetric && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#F5F5F3]">{project.highlightMetric[language]}</span>
              </>
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F5F5F3] text-balance">
            {project.title}
          </h2>
        </div>

        {/* Interactive Multi-Page Document Viewer OR Standard Project Image */}
        {hasDocumentViewer && currentPage ? (
          <div className="mt-6 rounded-xl border border-white/10 bg-[#0A0A0C] overflow-hidden">
            {/* Viewer Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-white/10 bg-[#131316]">
              <div className="flex items-center gap-2 text-xs font-mono min-w-0">
                <span className="tabular-nums font-semibold text-[#7F77DD] whitespace-nowrap shrink-0">
                  {pageViewMode === 'single'
                    ? `${activePageIndex + 1} / ${totalPages}`
                    : `${totalPages} ${language === 'es' ? 'páginas' : 'pages'}`}
                </span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span className="text-white/85 truncate">
                  {pageViewMode === 'single'
                    ? currentPage.label[language]
                    : language === 'es'
                    ? 'Vista completa del documento'
                    : 'Full document overview'}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {/* Mode switcher */}
                <div className="flex items-center p-0.5 rounded-lg bg-white/[0.05] border border-white/10">
                  <button
                    type="button"
                    onClick={() => setPageViewMode('single')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      pageViewMode === 'single'
                        ? 'bg-[#7F77DD] text-white'
                        : 'text-white/65 hover:text-white'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{language === 'es' ? 'Página' : 'Page'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPageViewMode('grid');
                      setIsZoomed(false);
                    }}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      pageViewMode === 'grid'
                        ? 'bg-[#7F77DD] text-white'
                        : 'text-white/65 hover:text-white'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>{language === 'es' ? 'Todas' : 'All'}</span>
                  </button>
                </div>

                {/* Zoom toggle (single mode) */}
                {pageViewMode === 'single' && (
                  <button
                    type="button"
                    onClick={() => setIsZoomed((z) => !z)}
                    className="p-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
                    aria-label={
                      isZoomed
                        ? language === 'es'
                          ? 'Ajustar vista'
                          : 'Fit view'
                        : language === 'es'
                        ? 'Ampliar página'
                        : 'Zoom page'
                    }
                    title={
                      isZoomed
                        ? language === 'es'
                          ? 'Ajustar a la ventana'
                          : 'Fit to window'
                        : language === 'es'
                        ? 'Ampliar para leer detalles'
                        : 'Zoom in for details'
                    }
                  >
                    {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                  </button>
                )}

                {/* Quick Download PDF */}
                {project.pdfUrl && (
                  <a
                    href={project.pdfUrl}
                    download={project.pdfFilename}
                    target={project.pdfFilename ? undefined : '_blank'}
                    rel={project.pdfFilename ? undefined : 'noopener noreferrer'}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#7F77DD] hover:bg-[#6e65cc] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">
                      {language === 'es' ? 'Descargar PDF' : 'Download PDF'}
                    </span>
                  </a>
                )}
              </div>
            </div>

            {pageViewMode === 'single' ? (
              <>
                {/* Main Page Stage */}
                <div className="relative flex items-center justify-center p-4 sm:p-6 bg-[#070709] min-h-[420px] overflow-auto">
                  <button
                    type="button"
                    onClick={() => {
                      setActivePageIndex((prev) => Math.max(prev - 1, 0));
                      setIsZoomed(false);
                    }}
                    disabled={activePageIndex === 0}
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-black/80 hover:bg-[#7F77DD] disabled:opacity-25 disabled:hover:bg-black/80 border border-white/15 text-white transition-colors cursor-pointer disabled:cursor-not-allowed shadow-lg"
                    aria-label={language === 'es' ? 'Página anterior' : 'Previous page'}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <div
                    className={`flex items-center justify-center transition-all duration-200 ${
                      isZoomed
                        ? 'w-full max-w-3xl cursor-zoom-out'
                        : 'max-w-full cursor-zoom-in'
                    }`}
                    onClick={() => setIsZoomed((z) => !z)}
                  >
                    {!failedImages[currentPage.src] ? (
                      <img
                        key={currentPage.src}
                        src={currentPage.src}
                        alt={
                          currentPage.alt?.[language] ??
                          `${project.title} — ${language === 'es' ? 'Página' : 'Page'} ${currentPage.number}: ${currentPage.label[language]}`
                        }
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(currentPage.src)}
                        className={`rounded-lg border border-white/10 shadow-2xl bg-[#111114] ${
                          isZoomed
                            ? 'w-full h-auto'
                            : 'max-h-[64vh] w-auto object-contain'
                        }`}
                      />
                    ) : (
                      <div className="w-72 h-96 rounded-lg border border-white/10 bg-[#141418] flex flex-col items-center justify-center p-6 text-center">
                        <FileText className="w-8 h-8 text-[#7F77DD] mb-2" />
                        <p className="text-xs text-white/70">{currentPage.label[language]}</p>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setActivePageIndex((prev) => Math.min(prev + 1, totalPages - 1));
                      setIsZoomed(false);
                    }}
                    disabled={activePageIndex === totalPages - 1}
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-black/80 hover:bg-[#7F77DD] disabled:opacity-25 disabled:hover:bg-black/80 border border-white/15 text-white transition-colors cursor-pointer disabled:cursor-not-allowed shadow-lg"
                    aria-label={language === 'es' ? 'Página siguiente' : 'Next page'}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Page Thumbnail Strip */}
                <div className="px-4 py-3 border-t border-white/10 bg-[#111114]">
                  <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                    {documentPages.map((page, idx) => {
                      const isActive = idx === activePageIndex;
                      return (
                        <button
                          key={page.number}
                          ref={isActive ? activeThumbRef : null}
                          type="button"
                          onClick={() => {
                            setActivePageIndex(idx);
                            setIsZoomed(false);
                          }}
                          className={`group relative shrink-0 w-16 sm:w-20 rounded-md overflow-hidden border transition-all cursor-pointer ${
                            isActive
                              ? 'border-[#7F77DD] ring-2 ring-[#7F77DD]/40 opacity-100'
                              : 'border-white/10 opacity-55 hover:opacity-95 hover:border-white/30'
                          }`}
                          title={`${page.number}. ${page.label[language]}`}
                        >
                          <div className="aspect-[3/4] bg-[#0A0A0C]">
                            <img
                              src={page.src}
                              alt={
                                page.alt?.[language] ??
                                `${project.title} — ${language === 'es' ? 'Miniatura página' : 'Thumbnail page'} ${page.number}: ${page.label[language]}`
                              }
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/85 text-[10px] font-mono tabular-nums text-white">
                            {page.number}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              /* Full Grid Overview of All Pages */
              <div className="p-4 sm:p-6 bg-[#070709] grid grid-cols-1 sm:grid-cols-2 gap-5">
                {documentPages.map((page, idx) => (
                  <button
                    key={page.number}
                    type="button"
                    onClick={() => {
                      setActivePageIndex(idx);
                      setPageViewMode('single');
                      setIsZoomed(false);
                    }}
                    className="group text-left rounded-xl overflow-hidden border border-white/10 hover:border-[#7F77DD]/70 bg-[#111114] transition-colors cursor-pointer"
                  >
                    <div className="px-3.5 py-2 border-b border-white/10 flex items-center justify-between text-xs font-mono text-white/65">
                      <span className="truncate">{page.label[language]}</span>
                      <span className="tabular-nums text-[#7F77DD] shrink-0 ml-2">
                        {page.number} / {totalPages}
                      </span>
                    </div>
                    <div className="bg-black overflow-hidden">
                      <img
                        src={page.src}
                        alt={
                          page.alt?.[language] ??
                          `${project.title} — ${language === 'es' ? 'Página' : 'Page'} ${page.number}: ${page.label[language]}`
                        }
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.01]"
                      />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            {/* Standard Project Image */}
            <div className="mt-6 rounded-xl overflow-hidden border border-white/10 bg-black aspect-[16/10] sm:aspect-[16/9] relative">
              <img
                src={project.image}
                alt={getPortfolioImageAlt(project, language)}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Gallery if present */}
            {project.gallery && project.gallery.length > 0 && (
              <div className="mt-6 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#7F77DD]">
                  {language === 'es' ? 'Vistas y aplicaciones adicionales' : 'Additional views & mockups'}
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  {project.gallery.map((g, idx) => (
                    <div key={idx} className="rounded-xl overflow-hidden border border-white/10 bg-black">
                      <img
                        src={g.src}
                        alt={
                          language === 'es'
                            ? g.alt_es || getPortfolioImageAlt(project, 'es')
                            : g.alt_en || getPortfolioImageAlt(project, 'en')
                        }
                        className="w-full h-auto object-cover"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Description & Details */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#7F77DD] mb-2">
                {language === 'es' ? 'Descripción del proyecto' : 'Project Overview'}
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                {project.description[language]}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#7F77DD] mb-2">
                {t('portfolio.modal.role')}
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                {project.studioRole[language]}
              </p>
            </div>

            {project.tools && project.tools.length > 0 && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#7F77DD] mb-2">
                  {language === 'es' ? 'Herramientas y tecnologías' : 'Tools & technologies'}
                </h3>
                <p className="text-xs text-white/70 font-mono">
                  {project.tools.join(' · ')}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-6 bg-white/[0.03] p-5 rounded-xl border border-white/10">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/90 mb-3">
                {t('portfolio.modal.services')}
              </h3>
              <ul className="space-y-2 text-xs text-white/70">
                {project.servicesDone[language].map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#7F77DD] shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.deliverables && (
              <div className="pt-3 border-t border-white/10">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/90 mb-2">
                  {t('portfolio.modal.deliverables')}
                </h3>
                <ul className="space-y-1.5 text-xs text-white/65">
                  {project.deliverables[language].map((d, idx) => (
                    <li key={idx} className="leading-relaxed">
                      · {d}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.pdfUrl && (
              <div className="pt-3 border-t border-white/10">
                <a
                  href={project.pdfUrl}
                  download={project.pdfFilename}
                  target={project.pdfFilename ? undefined : '_blank'}
                  rel={project.pdfFilename ? undefined : 'noopener noreferrer'}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border border-white/20 bg-white/5 text-white text-xs font-medium hover:bg-white/10 hover:border-[#7F77DD]/60 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>{pdfButtonLabel}</span>
                </a>
              </div>
            )}

            {project.externalUrl && (
              <div className="pt-3 border-t border-white/10">
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-white/20 bg-white/5 text-white text-xs font-medium hover:bg-white/10 hover:border-primary/50 transition-colors whitespace-nowrap"
                >
                  <span>
                    {project.externalUrl.includes('behance.net')
                      ? language === 'es'
                        ? 'Ver proyecto en Behance'
                        : 'View on Behance'
                      : language === 'es'
                      ? 'Ver proyecto completo'
                      : 'View full project'}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                onQuoteSimilar(project.title);
                onClose();
              }}
              className="w-full mt-4 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#7F77DD] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#6f66cb] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t('portfolio.modal.cta')}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
