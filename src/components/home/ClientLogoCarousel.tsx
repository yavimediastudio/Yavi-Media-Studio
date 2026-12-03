import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { PortfolioItem } from '../../types';

interface ClientBrandEntry {
  id: string;
  name: string;
  subtitle: { es: string; en: string };
  projectId: string;
  accentColor: string;
  logoImage?: string;
  logoInvertToWhite?: boolean;
  logoHeightClass?: string;
  logoAlt?: { es: string; en: string };
  renderMark?: () => React.ReactNode;
}

const CLIENT_BRANDS: ClientBrandEntry[] = [
  {
    id: 'buffalo-grill',
    name: 'BUFFALO GRILL',
    subtitle: { es: 'Gastronomía · 25 Años', en: 'Hospitality · 25 Years' },
    projectId: 'buffalo-grill-menu-digital-2025',
    accentColor: '#FF4D2E',
    logoImage: '/assets/aistudio/logos_buffalo_colores_mary_Mesa_de_trabajo_1_79a3cd05.png',
    logoHeightClass: 'h-12 sm:h-[56px] max-w-[185px]',
    logoAlt: {
      es: 'Logotipo oficial de Buffalo Grill en versión blanca — Cliente de Yavi Media Studio',
      en: 'Official Buffalo Grill white logo — Yavi Media Studio client',
    },
  },
  {
    id: 'infinitek-paris',
    name: 'INFINITEK PARIS',
    subtitle: { es: 'Cosmética · Paris', en: 'Paris Cosmetics' },
    projectId: 'infinitek-paris-madres',
    accentColor: '#E6C57B',
    logoImage: '/assets/aistudio/image_9e24759e.png',
    logoInvertToWhite: true,
    logoHeightClass: 'h-8 sm:h-9 max-w-[165px]',
    logoAlt: {
      es: 'Logotipo oficial de Infinitek Paris en versión blanca — Cliente de Yavi Media Studio',
      en: 'Official Infinitek Paris white logo — Yavi Media Studio client',
    },
  },
  {
    id: 'chocolate-whisky-bar',
    name: 'CHOCOLATE WHISKY BAR',
    subtitle: { es: '1920 Whisky Bar', en: '1920 Whisky Bar' },
    projectId: 'chocolate-whisky-bar-fachada',
    accentColor: '#D99B4E',
    logoImage: '/assets/aistudio/Logos_Chocolate-04_3dbf39df.png',
    logoHeightClass: 'h-[82px] sm:h-[94px] max-w-[220px]',
    logoAlt: {
      es: 'Logotipo oficial de Chocolate Whisky Bar en versión blanca — Cliente de Yavi Media Studio',
      en: 'Official Chocolate Whisky Bar white logo — Yavi Media Studio client',
    },
  },
  {
    id: 'varadero',
    name: 'VARADERO',
    subtitle: { es: 'Desde 1999 · Ron & Lounge', en: 'Since 1999 · Rum & Lounge' },
    projectId: 'varadero-cata-ron',
    accentColor: '#F59E0B',
    logoImage: '/assets/aistudio/logo_varadero__blanco_1f1c2370.png',
    logoHeightClass: 'h-10 sm:h-11 max-w-[160px]',
    logoAlt: {
      es: 'Logotipo oficial de Varadero Desde 1999 en versión blanca — Cliente de Yavi Media Studio',
      en: 'Official Varadero Since 1999 white logo — Yavi Media Studio client',
    },
  },
  {
    id: 'grupo-trg',
    name: 'GRUPO TRG',
    subtitle: { es: 'Identidad Corporativa', en: 'Corporate Group' },
    projectId: 'grupo-trg-identidad',
    accentColor: '#00D2FF',
    logoImage: '/assets/aistudio/Logo_y_lettering_TRG-06_a9fa9d75.png',
    logoHeightClass: 'h-8 sm:h-9 max-w-[185px]',
    logoAlt: {
      es: 'Logotipo oficial de Grupo TRG en versión blanca — Cliente de Yavi Media Studio',
      en: 'Official Grupo TRG white logo — Yavi Media Studio client',
    },
  },
];

const CAROUSEL_HALF = [...CLIENT_BRANDS, ...CLIENT_BRANDS];
const CAROUSEL_ITEMS = [...CAROUSEL_HALF, ...CAROUSEL_HALF];

interface ClientLogoCarouselProps {
  language: 'es' | 'en';
  onOpenProject: (project: PortfolioItem) => void;
}

export const ClientLogoCarousel: React.FC<ClientLogoCarouselProps> = ({
  language,
  onOpenProject,
}) => {
  const handleSelectBrand = (projectId: string) => {
    const project = PORTFOLIO_DATA.find((p) => p.id === projectId);
    if (project) {
      onOpenProject(project);
    }
  };

  return (
    <section
      aria-label={
        language === 'es'
          ? 'Carrusel de clientes y marcas colaboradoras'
          : 'Past clients and partners logo carousel'
      }
      className="border-b border-white/[0.08] bg-[#050507] py-10 sm:py-12 overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-3 text-xs font-mono text-white/55">
          <span className="inline-block w-6 h-[2px] yavi-spectrum-line" aria-hidden="true" />
          <span className="text-white/85 font-semibold">
            {language === 'es'
              ? 'Clientes y marcas que han confiado en el estudio'
              : 'Clients & brands who trusted our studio'}
          </span>
        </div>

        <span className="text-[11px] font-mono text-white/40">
          {language === 'es'
            ? 'Pasa el cursor para resaltar · Clic para ver el caso'
            : 'Hover to highlight · Click to inspect case'}
        </span>
      </div>

      {/* Carousel Viewport with Soft Edge Fades */}
      <div className="relative w-full overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-28 z-10 bg-gradient-to-r from-[#050507] via-[#050507]/80 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-28 z-10 bg-gradient-to-l from-[#050507] via-[#050507]/80 to-transparent"
          aria-hidden="true"
        />

        <div className="animate-logo-carousel flex items-center gap-4 px-4">
          {CAROUSEL_ITEMS.map((brand, index) => (
            <button
              key={`${brand.id}-${index}`}
              type="button"
              onClick={() => handleSelectBrand(brand.projectId)}
              aria-label={
                language === 'es'
                  ? `Ver caso de ${brand.name}`
                  : `View ${brand.name} case study`
              }
              className="group relative h-[84px] overflow-hidden flex items-center gap-3.5 px-6 rounded-2xl bg-[#0B0B10]/85 border border-white/[0.08] hover:border-white/25 hover:bg-[#111119] transition-all duration-300 ease-out hover:-translate-y-0.5 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D2FF]"
            >
              {/* Monochrome-to-Vivid / Muted-to-Pure-White Brand Lockup */}
              <div
                className={`flex items-center gap-3.5 transition-all duration-300 ease-out ${
                  brand.logoImage
                    ? 'opacity-55 group-hover:opacity-100 group-focus-visible:opacity-100'
                    : 'grayscale opacity-55 group-hover:grayscale-0 group-hover:opacity-100 group-focus-visible:grayscale-0 group-focus-visible:opacity-100'
                }`}
              >
                {brand.logoImage ? (
                  <div className="h-full flex items-center justify-center px-1">
                    <img
                      src={brand.logoImage}
                      alt={brand.logoAlt?.[language] ?? brand.name}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`w-auto object-contain select-none ${
                        brand.logoHeightClass ?? 'h-9 max-w-[160px]'
                      } ${brand.logoInvertToWhite ? 'brightness-0 invert' : ''}`}
                    />
                  </div>
                ) : (
                  <>
                    {brand.renderMark?.()}
                    <div className="text-left">
                      <span className="block font-display text-sm sm:text-[15px] font-extrabold tracking-[0.04em] text-[#F5F5F3] leading-tight whitespace-nowrap">
                        {brand.name}
                      </span>
                      <span
                        className="block text-[11px] font-mono leading-tight mt-0.5 whitespace-nowrap"
                        style={{ color: brand.accentColor }}
                      >
                        {brand.subtitle[language]}
                      </span>
                    </div>
                  </>
                )}
              </div>

              <ArrowUpRight className="w-3.5 h-3.5 text-white/25 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-white/80 shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
