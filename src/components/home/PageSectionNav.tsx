import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export interface PageSectionAnchor {
  id: string;
  label: { es: string; en: string };
}

export const HOME_SECTION_ANCHORS: PageSectionAnchor[] = [
  { id: 'inicio', label: { es: 'Inicio', en: 'Top' } },
  { id: 'clientes', label: { es: 'Clientes', en: 'Clients' } },
  { id: 'estadisticas', label: { es: 'Estadísticas', en: 'Stats' } },
  { id: 'portafolio', label: { es: 'Portafolio', en: 'Portfolio' } },
  { id: 'estudio', label: { es: 'Estudio', en: 'Studio' } },
  { id: 'servicios', label: { es: 'Servicios', en: 'Services' } },
  { id: 'brochure', label: { es: 'Brochure', en: 'Brochure' } },
  { id: 'proceso', label: { es: 'Proceso', en: 'Process' } },
  { id: 'insights', label: { es: 'Blog', en: 'Blog' } },
  { id: 'contacto', label: { es: 'Contacto', en: 'Contact' } },
];

interface PageSectionNavProps {
  language: 'es' | 'en';
}

export const PageSectionNav: React.FC<PageSectionNavProps> = ({ language }) => {
  const [activeSectionId, setActiveSectionId] = useState<string>('inicio');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const elements = HOME_SECTION_ANCHORS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let bestId = '';
        let bestRatio = 0;
        for (const anchor of HOME_SECTION_ANCHORS) {
          const ratio = visibleRatios.get(anchor.id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = anchor.id;
          }
        }

        if (bestId) {
          setActiveSectionId(bestId);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setActiveSectionId(id);
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <nav
      aria-label={
        language === 'es'
          ? 'Menú de navegación de secciones de la página'
          : 'On-page section navigation'
      }
      className="lg:sticky lg:top-[81px] z-30 w-full bg-[#07070B]/95 backdrop-blur-md border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <span className="hidden xl:inline-flex items-center gap-2 text-[11px] font-mono text-white/40 whitespace-nowrap shrink-0">
            <span className="w-4 h-[2px] yavi-spectrum-line" aria-hidden="true" />
            <span>{language === 'es' ? 'En esta página' : 'On this page'}</span>
          </span>

          <div className="flex items-center gap-5 sm:gap-6 overflow-x-auto no-scrollbar py-1 min-w-0">
            {HOME_SECTION_ANCHORS.map((section) => {
              const isActive = activeSectionId === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => scrollToSection(section.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D2FF] ${
                    isActive
                      ? 'text-[#F5F5F3] font-semibold'
                      : 'text-white/50 hover:text-white/90'
                  }`}
                >
                  {section.label[language]}
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-[2px] yavi-spectrum-line rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('inicio')}
          aria-label={language === 'es' ? 'Volver al inicio de la página' : 'Back to top'}
          className={`hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono text-white/55 hover:text-[#00D2FF] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
            showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 pointer-events-none translate-y-1'
          }`}
        >
          <span>{language === 'es' ? 'Subir' : 'Top'}</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </nav>
  );
};
