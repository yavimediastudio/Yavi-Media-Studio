import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Download, Eye, FileText, Check } from 'lucide-react';
import { BrochureViewerModal } from './BrochureViewerModal';
import { SpotlightCard } from './SpotlightCard';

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
        <SpotlightCard className="mb-14 rounded-2xl yavi-spectrum-border p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Preview cover */}
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => setViewerOpen(true)}
                className="group block w-full text-left relative aspect-video rounded-xl overflow-hidden border border-white/12 bg-[#050507] cursor-pointer"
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
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-[#0C0C11] text-center">
                    <FileText className="w-9 h-9 text-[#00D2FF] mb-2" />
                    <span className="text-sm font-semibold text-white">Portafolio de Servicios 2026</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#050507]/90 border border-white/15 text-[11px] font-semibold text-white">
                  <Eye className="w-3.5 h-3.5 text-[#00D2FF]" />
                  <span>{language === 'es' ? 'Ver 19 páginas' : 'View 19 pages'}</span>
                </div>
              </button>
            </div>

            {/* Copy + Actions */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2 text-xs text-white/50 font-mono mb-3">
                <span className="text-[#00D2FF] font-semibold uppercase tracking-wider">
                  {language === 'es' ? 'Brochure oficial' : 'Official Brochure'}
                </span>
                <span aria-hidden="true">·</span>
                <span>PDF</span>
                <span aria-hidden="true">·</span>
                <span>{language === 'es' ? '19 páginas' : '19 pages'}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">2026</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F5F5F3]">
                {language === 'es'
                  ? 'Descargar Brochure de servicios'
                  : 'Download Services Brochure'}
              </h2>

              <p className="mt-3 text-sm text-white/65 leading-relaxed max-w-2xl">
                {language === 'es'
                  ? 'Llévate nuestra presentación completa en PDF con todos los servicios, paquetes de redes sociales, diseño web, audiovisual, ilustración, portafolio destacado y metodología de trabajo.'
                  : 'Take our complete PDF presentation featuring all services, social media packages, web design, audiovisual production, illustration, selected portfolio, and studio workflow.'}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={BROCHURE_PDF_URL}
                  download={BROCHURE_DOWNLOAD_FILENAME}
                  className="btn-primary text-xs py-3 px-5"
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
                  className="btn-ghost text-xs py-3 px-5"
                >
                  <Eye className="w-3.5 h-3.5 shrink-0" />
                  <span>{language === 'es' ? 'Ver PDF en línea' : 'View PDF Online'}</span>
                </button>
              </div>
            </div>
          </div>
        </SpotlightCard>

        <BrochureViewerModal isOpen={viewerOpen} onClose={() => setViewerOpen(false)} />
      </>
    );
  }

  return (
    <>
      <section
        id="brochure-servicios"
        className="py-20 lg:py-28 border-b border-white/[0.08] bg-[#050507] relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SpotlightCard className="rounded-3xl yavi-spectrum-border p-7 sm:p-11 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
              {/* Left column: Copy, highlights & download buttons */}
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-white/50 font-mono mb-4">
                  <span className="text-[#FFB800] font-semibold uppercase tracking-wider">
                    {language === 'es' ? 'Portafolio de Servicios' : 'Services Portfolio'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>PDF</span>
                  <span aria-hidden="true">·</span>
                  <span>{language === 'es' ? '19 páginas' : '19 pages'}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">8.1 MB</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#F5F5F3] leading-[1.06]">
                  {language === 'es'
                    ? 'Descargar Brochure de servicios'
                    : 'Download Services Brochure'}
                </h2>

                <p className="mt-5 text-sm sm:text-base text-white/65 leading-relaxed">
                  {language === 'es'
                    ? 'Descarga nuestro brochure oficial 2026 en PDF para revisar en detalle nuestros paquetes, tarifas de referencia, casos reales de portafolio y metodología creativa, o míralo directamente en línea.'
                    : 'Download our official 2026 PDF brochure to review our packages, reference rates, real portfolio case studies, and creative workflow in detail, or browse it directly online.'}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-white/80">
                  {highlights.map((item, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#00D2FF] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                  <a
                    href={BROCHURE_PDF_URL}
                    download={BROCHURE_DOWNLOAD_FILENAME}
                    className="btn-primary text-xs py-3.5 px-6"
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
                    className="btn-ghost text-xs py-3.5 px-6"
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
                  className="group block w-full text-left rounded-2xl overflow-hidden border border-white/14 bg-[#050507] transition-transform duration-500 ease-out hover:-translate-y-1 cursor-pointer"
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
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-[#0C0C11] text-center">
                        <FileText className="w-12 h-12 text-[#00D2FF] mb-3" />
                        <p className="font-bold text-white text-base">Yavi Media Studio</p>
                        <p className="text-xs text-white/60 mt-1">
                          {language === 'es'
                            ? 'Portafolio de Servicios 2026 (PDF)'
                            : 'Services Portfolio 2026 (PDF)'}
                        </p>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                  </div>

                  <div className="px-5 py-4 bg-[#09090D] border-t border-white/10 flex items-center justify-between gap-4 text-xs">
                    <span className="truncate font-semibold text-white/85 tracking-wide">
                      BROCHURE YAVI MEDIA STUDIO 2026
                    </span>
                    <span className="font-mono text-[#00D2FF] whitespace-nowrap shrink-0 group-hover:underline">
                      {language === 'es' ? 'Ver PDF en línea →' : 'View PDF online →'}
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>

      <BrochureViewerModal isOpen={viewerOpen} onClose={() => setViewerOpen(false)} />
    </>
  );
};
