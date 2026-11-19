import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Download, Eye, FileText, Check } from 'lucide-react';
import { BrochureViewerModal } from './BrochureViewerModal';

export const BROCHURE_PDF_URL = '/assets/aistudio/BROCHURE_YAVI_MEDIA_STUDIO_WEB_2c5a6d82.pdf';
export const BROCHURE_DOWNLOAD_FILENAME = 'Brochure_Servicios_Yavi_Media_Studio_2026.pdf';
const BROCHURE_COVER_URL = '/assets/brochure-cover-2026.jpg';

interface BrochureSectionProps {
  variant?: 'section' | 'compact';
}

export const BrochureSection: React.FC<BrochureSectionProps> = ({ variant = 'section' }) => {
  const { language } = useLanguage();
  const [coverError, setCoverError] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);

  const highlights =
    language === 'es'
      ? [
          'Paquetes de diseño gráfico, redes sociales y branding',
          'Páginas web, landing pages y producción audiovisual',
          'Ilustración digital, asesoría creativa y casos reales',
          'Metodología de trabajo y tarifas oficiales 2026 en COP',
        ]
      : [
          'Graphic design, social media, and branding packages',
          'Websites, landing pages, and audiovisual production',
          'Digital illustration, creative direction, and real case studies',
          'Workflow methodology and official 2026 rates in COP',
        ];

  if (variant === 'compact') {
    return (
      <>
        <div className="mb-12 rounded-2xl border border-white/10 bg-[#141414] p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Preview cover */}
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => setViewerOpen(true)}
                className="group block w-full text-left relative aspect-video rounded-xl overflow-hidden border border-white/10 bg-[#0A0A0A] cursor-pointer"
                aria-label={
                  language === 'es'
                    ? 'Ver Brochure de servicios de Yavi Media Studio en línea'
                    : 'View Yavi Media Studio Services Brochure online'
                }
              >
                {!coverError ? (
                  <img
                    src={BROCHURE_COVER_URL}
                    alt={
                      language === 'es'
                        ? 'Portada del Brochure de servicios Yavi Media Studio 2026'
                        : 'Yavi Media Studio 2026 Services Brochure cover'
                    }
                    referrerPolicy="no-referrer"
                    onError={() => setCoverError(true)}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#18181B] to-[#09090B] text-center">
                    <FileText className="w-9 h-9 text-[#7F77DD] mb-2" />
                    <span className="text-sm font-semibold text-white">Portafolio de Servicios 2026</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-80 group-hover:opacity-65 transition-opacity" />
                <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/75 border border-white/15 text-[11px] font-medium text-white backdrop-blur-sm">
                  <Eye className="w-3.5 h-3.5 text-[#7F77DD]" />
                  <span>{language === 'es' ? 'Ver 19 páginas' : 'View 19 pages'}</span>
                </div>
              </button>
            </div>

            {/* Copy + Actions */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 text-xs text-white/50 font-mono mb-3">
                <span className="text-[#7F77DD] font-semibold">
                  {language === 'es' ? 'Brochure oficial' : 'Official Brochure'}
                </span>
                <span aria-hidden="true">·</span>
                <span>PDF</span>
                <span aria-hidden="true">·</span>
                <span>{language === 'es' ? '19 páginas' : '19 pages'}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">2026</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F3] text-balance">
                {language === 'es'
                  ? 'Descargar Brochure de servicios'
                  : 'Download Services Brochure'}
              </h2>

              <p className="mt-3 text-sm text-white/70 leading-relaxed max-w-2xl">
                {language === 'es'
                  ? 'Llévate nuestra presentación completa en PDF con todos los servicios, paquetes de redes sociales, diseño web, audiovisual, ilustración, portafolio destacado y metodología de trabajo.'
                  : 'Take our complete PDF presentation featuring all services, social media packages, web design, audiovisual production, illustration, selected portfolio, and studio workflow.'}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={BROCHURE_PDF_URL}
                  download={BROCHURE_DOWNLOAD_FILENAME}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#7F77DD] hover:bg-[#6e65cc] text-white text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>
                    {language === 'es'
                      ? 'Descargar Brochure de servicios'
                      : 'Download Services Brochure'}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => setViewerOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-[#F5F5F3] text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 shrink-0" />
                  <span>{language === 'es' ? 'Ver PDF en línea' : 'View PDF Online'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <BrochureViewerModal isOpen={viewerOpen} onClose={() => setViewerOpen(false)} />
      </>
    );
  }

  return (
    <>
      <section
        id="brochure-servicios"
        className="py-20 lg:py-24 border-b border-white/[0.08] bg-[#0B0B0C] relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/10 bg-[#131316] p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left column: Copy, highlights & download buttons */}
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-white/50 font-mono mb-4">
                  <span className="text-[#7F77DD] font-semibold">
                    {language === 'es' ? 'Portafolio de Servicios' : 'Services Portfolio'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>PDF</span>
                  <span aria-hidden="true">·</span>
                  <span>{language === 'es' ? '19 páginas' : '19 pages'}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">8.1 MB</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F3] leading-tight text-balance">
                  {language === 'es'
                    ? 'Descargar Brochure de servicios'
                    : 'Download Services Brochure'}
                </h2>

                <p className="mt-4 text-sm sm:text-base text-white/70 leading-relaxed">
                  {language === 'es'
                    ? 'Descarga nuestro brochure oficial 2026 en PDF para revisar en detalle nuestros paquetes, tarifas de referencia, casos reales de portafolio y metodología creativa, o míralo directamente en línea.'
                    : 'Download our official 2026 PDF brochure to review our packages, reference rates, real portfolio case studies, and creative workflow in detail, or browse it directly online.'}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-white/80">
                  {highlights.map((item, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#7F77DD] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={BROCHURE_PDF_URL}
                    download={BROCHURE_DOWNLOAD_FILENAME}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#7F77DD] hover:bg-[#6e65cc] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-lg shadow-[#7F77DD]/15"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>
                      {language === 'es'
                        ? 'Descargar Brochure de servicios'
                        : 'Download Services Brochure'}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setViewerOpen(true)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-[#F5F5F3] text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Eye className="w-4 h-4 shrink-0" />
                    <span>{language === 'es' ? 'Ver PDF en línea' : 'View PDF Online'}</span>
                  </button>
                </div>
              </div>

              {/* Right column: Authentic Brochure Cover Preview */}
              <div className="lg:col-span-6">
                <button
                  type="button"
                  onClick={() => setViewerOpen(true)}
                  className="group block w-full text-left rounded-xl overflow-hidden border border-white/15 bg-[#09090B] shadow-2xl cursor-pointer"
                  aria-label={
                    language === 'es'
                      ? 'Abrir visor en línea del Brochure de servicios Yavi Media Studio 2026'
                      : 'Open online viewer for Yavi Media Studio 2026 Services Brochure'
                  }
                >
                  <div className="relative aspect-video overflow-hidden">
                    {!coverError ? (
                      <img
                        src={BROCHURE_COVER_URL}
                        alt={
                          language === 'es'
                            ? 'Portada del Brochure de servicios Yavi Media Studio 2026'
                            : 'Yavi Media Studio 2026 Services Brochure cover'
                        }
                        referrerPolicy="no-referrer"
                        onError={() => setCoverError(true)}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#18181B] to-[#09090B] text-center">
                        <FileText className="w-12 h-12 text-[#7F77DD] mb-3" />
                        <p className="font-bold text-white text-base">Yavi Media Studio</p>
                        <p className="text-xs text-white/60 mt-1">
                          {language === 'es' ? 'Portafolio de Servicios 2026 (PDF)' : 'Services Portfolio 2026 (PDF)'}
                        </p>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  </div>

                  <div className="px-5 py-3.5 bg-[#0F0F12] border-t border-white/10 flex items-center justify-between gap-4 text-xs text-white/60">
                    <span className="truncate font-medium text-white/85">
                      BROCHURE YAVI MEDIA STUDIO 2026
                    </span>
                    <span className="font-mono text-[#7F77DD] whitespace-nowrap shrink-0 group-hover:underline">
                      {language === 'es' ? 'Ver PDF en línea →' : 'View PDF online →'}
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BrochureViewerModal isOpen={viewerOpen} onClose={() => setViewerOpen(false)} />
    </>
  );
};
