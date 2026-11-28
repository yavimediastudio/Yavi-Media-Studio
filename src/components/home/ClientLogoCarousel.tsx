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
  logoAlt?: { es: string; en: string };
  renderMark?: (uid: string) => React.ReactNode;
}

const CLIENT_BRANDS: ClientBrandEntry[] = [
  {
    id: 'buffalo-grill',
    name: 'BUFFALO GRILL',
    subtitle: { es: 'Gastronomía · 25 Años', en: 'Hospitality · 25 Years' },
    projectId: 'buffalo-grill-menu-digital-2025',
    accentColor: '#FF4D2E',
    renderMark: (uid) => (
      <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="36" height="36" rx="10" fill="#2A120E" stroke="#FF4D2E" strokeWidth="1.5" />
        <path
          d="M10 15c2.2 2.6 5.2 3.8 10 3.8s7.8-1.2 10-3.8c-.4 5.1-3.3 8.2-6.7 9.4l-3.3 6.1-3.3-6.1C13.3 23.2 10.4 20.1 10 15Z"
          fill={`url(#bg-flame-${uid})`}
        />
        <circle cx="20" cy="14" r="2.2" fill="#FFB800" />
        <defs>
          <linearGradient id={`bg-flame-${uid}`} x1="10" y1="15" x2="30" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFB800" />
            <stop offset="1" stopColor="#FF3B1F" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: 'infinitek-paris',
    name: 'INFINITEK PARIS',
    subtitle: { es: 'Cosmética · Paris', en: 'Paris Cosmetics' },
    projectId: 'infinitek-paris-madres',
    accentColor: '#E6C57B',
    logoImage: '/assets/aistudio/image_9e24759e.png',
    logoInvertToWhite: true,
    logoAlt: {
      es: 'Logotipo oficial de Infinitek Paris en versión blanca — Cliente de Yavi Media Studio',
      en: 'Official Infinitek Paris white logo — Yavi Media Studio client',
    },
  },
  {
    id: 'chocolate-whisky-bar',
    name: 'CHOCOLATE',
    subtitle: { es: '1920 Whisky Bar', en: '1920 Whisky Bar' },
    projectId: 'chocolate-whisky-bar-fachada',
    accentColor: '#D99B4E',
    renderMark: () => (
      <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="36" height="36" rx="10" fill="#21140E" stroke="#D99B4E" strokeWidth="1.4" />
        <polygon points="20,8 32,20 20,32 8,20" fill="none" stroke="#D99B4E" strokeWidth="1.6" />
        <polygon points="20,13 27,20 20,27 13,20" fill="#C86D3B" />
        <circle cx="20" cy="20" r="2.2" fill="#FFE6B3" />
      </svg>
    ),
  },
  {
    id: 'grupo-trg',
    name: 'GRUPO TRG',
    subtitle: { es: 'Identidad Corporativa', en: 'Corporate Group' },
    projectId: 'grupo-trg-identidad',
    accentColor: '#00D2FF',
    renderMark: () => (
      <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="36" height="36" rx="10" fill="#0B1929" stroke="#00D2FF" strokeWidth="1.4" />
        <path d="M11 13h18v4h-7v12h-4V17h-7v-4Z" fill="#00D2FF" />
        <path d="M24 21h5v8h-5v-8Z" fill="#3B82F6" />
      </svg>
    ),
  },
  {
    id: 'varadero',
    name: 'VARADERO',
    subtitle: { es: 'Ron & Coctelería', en: 'Rum & Lounge' },
    projectId: 'varadero-cata-ron',
    accentColor: '#F59E0B',
    renderMark: () => (
      <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="36" height="36" rx="10" fill="#1D160B" stroke="#F59E0B" strokeWidth="1.4" />
        <path
          d="M11 13l9 15 9-15h-4.5L20 21.2 15.5 13H11Z"
          fill="#F59E0B"
        />
        <path d="M12 29c2.5-1.5 5.3-1.5 8 0s5.5 1.5 8 0" stroke="#14B8A6" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
    ),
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
            ? 'Pasa el cursor para revelar · Clic para ver el caso'
            : 'Hover to reveal color · Click to inspect case'}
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
              className="group relative flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-[#0B0B10]/85 border border-white/[0.08] hover:border-white/25 hover:bg-[#111119] transition-all duration-300 ease-out hover:-translate-y-0.5 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D2FF]"
            >
              {/* Grayscale-to-Color (or Muted-to-Pure-White) Brand Lockup */}
              <div
                className={`flex items-center gap-3.5 transition-all duration-300 ease-out ${
                  brand.logoImage && brand.logoInvertToWhite
                    ? 'opacity-60 group-hover:opacity-100 group-focus-visible:opacity-100'
                    : 'grayscale opacity-55 group-hover:grayscale-0 group-hover:opacity-100 group-focus-visible:grayscale-0 group-focus-visible:opacity-100'
                }`}
              >
                {brand.logoImage ? (
                  <div className="h-9 flex items-center px-1">
                    <img
                      src={brand.logoImage}
                      alt={brand.logoAlt?.[language] ?? brand.name}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`h-8 sm:h-9 w-auto max-w-[165px] object-contain select-none ${
                        brand.logoInvertToWhite ? 'brightness-0 invert' : ''
                      }`}
                    />
                  </div>
                ) : (
                  <>
                    {brand.renderMark?.(String(index))}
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
