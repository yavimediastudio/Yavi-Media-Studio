import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { updateDocumentHead } from '../../utils/seo';
import { SERVICES_DATA } from '../../data/servicesData';
import { PORTFOLIO_DATA, getPortfolioImageAlt } from '../../data/portfolioData';
import { STUDIO_CONTACT_INFO } from '../../data/faqData';
import { ProjectModal } from '../common/ProjectModal';
import { BrochureSection } from '../common/BrochureSection';
import { SpotlightCard } from '../common/SpotlightCard';
import { YaviLogo3DScene, LogoMaterialMode } from '../three/YaviLogo3DScene';
import { HeroPortfolioStage } from '../home/HeroPortfolioStage';
import { ClientLogoCarousel } from '../home/ClientLogoCarousel';
import { RelevantStatsSection } from '../home/RelevantStatsSection';
import {
  PortfolioCategoryFilter,
  PortfolioEmptyCategoryCard,
} from '../common/PortfolioCategoryFilter';
import { PortfolioItem, PortfolioCategory } from '../../types';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ShieldCheck,
  Clock,
  Compass,
  MessageCircle,
  Award,
  MousePointer2,
  Sparkles,
  Flame,
  Gem,
  TreePine,
  Crown,
  Zap,
  Calculator,
} from 'lucide-react';

const SPECTRUM_ACCENTS = ['#00D2FF', '#FFB800', '#FF3D68', '#8B5CF6'];

const HERO_QUICK_SERVICES: {
  serviceId: string;
  shortLabel: { es: string; en: string };
}[] = [
  { serviceId: 'brand-essential', shortLabel: { es: 'Identidad Visual', en: 'Brand Identity' } },
  { serviceId: 'graphic-commercial', shortLabel: { es: 'Diseño & Menús', en: 'Design & Menus' } },
  { serviceId: 'social-basic', shortLabel: { es: 'Redes Sociales', en: 'Social Media' } },
  { serviceId: 'web-landing-basic', shortLabel: { es: 'Diseño Web', en: 'Web Design' } },
  { serviceId: 'av-video-record-and-edit', shortLabel: { es: 'Video Reels', en: 'Short Video' } },
];

const HERO_PROJECT_IDS = [
  'buffalo-grill-menu-digital-2025',
  'entre-barriles-maridaje',
  'chonchi-crunchy-buffalo-grill',
  'chocolate-whisky-bar-fachada',
  'infinitek-paris-madres',
];

const MATERIAL_OPTIONS: {
  id: LogoMaterialMode;
  label: { es: string; en: string };
  swatch: string;
}[] = [
  {
    id: 'chrome',
    label: { es: 'Metalizado', en: 'Metallic' },
    swatch: 'linear-gradient(135deg, #00D2FF 0%, #FFE41E 45%, #FF3D68 78%, #E5E7EB 100%)',
  },
  {
    id: 'crystal',
    label: { es: 'Cristal', en: 'Crystal' },
    swatch: 'linear-gradient(135deg, #E0F7FF 0%, #7DD3FC 48%, #E879F9 100%)',
  },
  {
    id: 'fire',
    label: { es: 'Lava / Fuego', en: 'Molten Lava' },
    swatch: 'linear-gradient(135deg, #FFF3B0 0%, #FF6B00 45%, #1A0A08 100%)',
  },
  {
    id: 'wood',
    label: { es: 'Madera Nogal', en: 'Walnut Wood' },
    swatch: 'linear-gradient(135deg, #A97142 0%, #6B3E21 52%, #2F190D 100%)',
  },
  {
    id: 'gold',
    label: { es: 'Oro 24K', en: '24K Gold' },
    swatch: 'linear-gradient(135deg, #FFF3B0 0%, #FFCB47 52%, #9A6B11 100%)',
  },
  {
    id: 'neon',
    label: { es: 'Carbono Neón', en: 'Forged Neon' },
    swatch: 'linear-gradient(135deg, #00D2FF 0%, #1F2028 52%, #FF3D68 100%)',
  },
];

const SHOW_3D_LOGO_LAB = false;

export const HomeView: React.FC = () => {
  const { language, setCurrentPage, t } = useLanguage();

  useEffect(() => {
    updateDocumentHead(t('seo.home.title'), t('seo.home.description'));
  }, [language, t]);

  const [activeModalProject, setActiveModalProject] = useState<PortfolioItem | null>(null);
  const [logoMaterial, setLogoMaterial] = useState<LogoMaterialMode>('chrome');
  const [selectedQuickServiceId, setSelectedQuickServiceId] = useState<string>('brand-essential');
  const [activePortfolioCategory, setActivePortfolioCategory] = useState<PortfolioCategory>('all');

  const getMaterialIcon = (id: LogoMaterialMode) => {
    switch (id) {
      case 'chrome':
        return <Sparkles className="w-3.5 h-3.5 shrink-0" />;
      case 'crystal':
        return <Gem className="w-3.5 h-3.5 shrink-0" />;
      case 'fire':
        return <Flame className="w-3.5 h-3.5 shrink-0" />;
      case 'wood':
        return <TreePine className="w-3.5 h-3.5 shrink-0" />;
      case 'gold':
        return <Crown className="w-3.5 h-3.5 shrink-0" />;
      case 'neon':
        return <Zap className="w-3.5 h-3.5 shrink-0" />;
    }
  };

  const selectedQuickService =
    SERVICES_DATA.find((s) => s.id === selectedQuickServiceId) ?? SERVICES_DATA[0];

  const heroShowcaseProjects = HERO_PROJECT_IDS.map((id) =>
    PORTFOLIO_DATA.find((item) => item.id === id)
  ).filter((item): item is PortfolioItem => Boolean(item));

  const featuredServices = SERVICES_DATA.filter(
    (s) =>
      s.id === 'graphic-commercial' ||
      s.id === 'brand-essential' ||
      s.id === 'social-intermediate' ||
      s.id === 'web-landing-commercial'
  );

  const featuredProjects =
    activePortfolioCategory === 'all'
      ? PORTFOLIO_DATA.slice(0, 6)
      : PORTFOLIO_DATA.filter((item) => item.category === activePortfolioCategory);

  const marqueeItems =
    language === 'es'
      ? [
          'IDENTIDAD VISUAL',
          'DIRECCIÓN DE ARTE',
          'DISEÑO EDITORIAL',
          'DISEÑO WEB',
          'ILUSTRACIÓN DIGITAL',
          'AUDIOVISUAL',
          'REDES SOCIALES',
          'BRANDING',
        ]
      : [
          'VISUAL IDENTITY',
          'ART DIRECTION',
          'EDITORIAL DESIGN',
          'WEB DESIGN',
          'DIGITAL ILLUSTRATION',
          'AUDIOVISUAL',
          'SOCIAL MEDIA',
          'BRANDING',
        ];

  const buildWhatsAppHref = (customMsg?: string) => {
    const text = customMsg
      ? encodeURIComponent(customMsg)
      : language === 'es'
      ? encodeURIComponent('Hola Javier / Yavi Media Studio, me gustaría cotizar un proyecto.')
      : encodeURIComponent('Hello Javier / Yavi Media Studio, I would like to inquire about a project.');
    return `https://wa.me/${STUDIO_CONTACT_INFO.whatsappNumber}?text=${text}`;
  };

  const openWhatsApp = (customMsg?: string) => {
    window.open(buildWhatsAppHref(customMsg), '_blank', 'noopener,noreferrer');
  };

  const quickServiceWhatsAppHref = buildWhatsAppHref(
    language === 'es'
      ? `Hola Javier / Yavi Media Studio, quiero cotizar "${selectedQuickService.name.es}" (tarifa base ${selectedQuickService.formattedPrice.es}). ¿Me compartes disponibilidad y próximos pasos?`
      : `Hello Javier / Yavi Media Studio, I would like to request a quote for "${selectedQuickService.name.en}" (starting at ${selectedQuickService.formattedPrice.en}). Could you share availability and next steps?`
  );

  const handleQuoteSelectedService = () => {
    sessionStorage.setItem('yavi_quote_ref', selectedQuickService.name[language]);
    setCurrentPage('contact');
  };

  const handleQuoteSimilarProject = (project: PortfolioItem) => {
    sessionStorage.setItem(
      'yavi_quote_ref',
      language === 'es'
        ? `Proyecto similar a: ${project.title}`
        : `Project similar to: ${project.title}`
    );
    setCurrentPage('contact');
  };

  return (
    <div className="w-full text-[#F5F5F3] bg-[#050507]">
      {/* 1. DYNAMIC VISUAL & LEAD CONVERSION SPLIT HERO */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#050507]">
        {/* Architectural hairline grid */}
        <div className="grid-lines absolute inset-0 pointer-events-none opacity-60" aria-hidden="true" />
        {/* Restrained Yavi spectrum ambient glow */}
        <div
          className="pointer-events-none absolute -top-28 right-[-8%] w-[520px] h-[520px] rounded-full opacity-18 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(0,210,255,0.42) 0%, rgba(255,61,104,0.28) 52%, rgba(5,5,7,0) 76%)',
          }}
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative pt-10 pb-10 sm:pt-14 sm:pb-14 lg:pt-16 lg:pb-16">
          {/* 2-Column Split-Screen Stage (items-stretch for balanced desktop rhythm) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* LEFT COLUMN: Value Proposition + Instant Service-to-Quote Funnel */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-between"
            >
              <div>
                {/* Clean Unboxed Kicker */}
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-white/60 mb-5">
                  <span className="inline-block w-8 h-[2px] yavi-spectrum-line" aria-hidden="true" />
                  <span className="text-white/90 font-semibold">{t('hero.badge')}</span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span>Barranquilla, Colombia</span>
                </div>

                <h1
                  className="font-display font-extrabold tracking-[-0.035em] text-[#F5F5F3] leading-[0.98]"
                  style={{
                    fontSize: 'clamp(2.25rem, 3.85vw, 3.65rem)',
                    textWrap: 'balance',
                  }}
                >
                  {language === 'es' ? (
                    <>
                      Diseño que posiciona tu marca y{' '}
                      <span className="yavi-spectrum-text">convierte clientes.</span>
                    </>
                  ) : (
                    <>
                      Design that positions your brand and{' '}
                      <span className="yavi-spectrum-text">converts clients.</span>
                    </>
                  )}
                </h1>

                <p className="mt-5 text-[15px] sm:text-base text-white/65 leading-relaxed max-w-xl">
                  {language === 'es'
                    ? 'Creamos identidades visuales, menús digitales, empaques, campañas y sitios web listos para vender, con tarifas claras en COP y atención directa.'
                    : 'We craft visual identities, digital menus, packaging, ad campaigns, and websites built to sell—with transparent COP rates and direct studio direction.'}
                </p>

                {/* Interactive Quick-Quote Service Selector (Real SERVICES_DATA pricing) */}
                <div className="mt-7 p-4 sm:p-5 rounded-2xl bg-[#0B0B10] border border-white/[0.09]">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-medium text-white/75">
                      {language === 'es'
                        ? '¿Qué proyecto necesitas cotizar hoy?'
                        : 'What project are you looking to quote today?'}
                    </span>
                    <span className="text-[11px] font-mono text-white/45 tabular-nums">
                      {language === 'es' ? 'Tarifas 2026' : '2026 Rates'}
                    </span>
                  </div>

                  {/* Interactive Segmented Discipline Buttons */}
                  <div
                    className="flex flex-wrap gap-1.5"
                    role="tablist"
                    aria-label={language === 'es' ? 'Especialidades cotizables' : 'Quotable services'}
                  >
                    {HERO_QUICK_SERVICES.map((item) => {
                      const isActive = item.serviceId === selectedQuickService.id;
                      return (
                        <button
                          key={item.serviceId}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setSelectedQuickServiceId(item.serviceId)}
                          className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            isActive
                              ? 'bg-[#F5F5F3] text-[#050507]'
                              : 'bg-white/[0.04] text-white/70 hover:text-white hover:bg-white/[0.09]'
                          }`}
                        >
                          {item.shortLabel[language]}
                        </button>
                      );
                    })}
                  </div>

                  {/* Live Dynamic Price & Scope Readout */}
                  <div className="mt-4 pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#F5F5F3] truncate">
                        {selectedQuickService.name[language]}
                      </p>
                      <p className="text-xs text-white/60 mt-0.5 line-clamp-2 leading-relaxed">
                        {selectedQuickService.shortDescription[language]}
                      </p>
                    </div>
                    <div className="sm:text-right shrink-0">
                      <p className="text-[11px] font-mono text-white/45">
                        {language === 'es' ? 'Inversión desde' : 'Starting at'}
                      </p>
                      <p className="font-mono text-lg sm:text-xl font-bold text-[#00D2FF] tabular-nums whitespace-nowrap">
                        {selectedQuickService.formattedPrice[language]}
                      </p>
                      {selectedQuickService.unit && (
                        <p className="text-[11px] text-white/45">
                          {selectedQuickService.unit[language]}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Primary Conversion Action Block */}
              <div className="mt-6">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={quickServiceWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.12em] bg-[#25D366] text-[#050507] hover:bg-[#20bd5a] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 fill-[#050507]" />
                    <span>
                      {language === 'es' ? 'Cotizar por WhatsApp' : 'Quote via WhatsApp'}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleQuoteSelectedService}
                    className="btn-ghost py-3.5 px-5 text-xs group"
                  >
                    <Calculator className="w-3.5 h-3.5 text-white/70" />
                    <span>
                      {language === 'es' ? 'Cotizar en formulario' : 'Quote via Form'}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/55">
                  <button
                    type="button"
                    onClick={() => setCurrentPage('portfolio')}
                    className="inline-flex items-center gap-1.5 text-white/80 hover:text-[#00D2FF] font-medium transition-colors cursor-pointer group"
                  >
                    <span>
                      {language === 'es' ? 'Explorar portafolio completo' : 'Explore full portfolio'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                  <span className="text-white/20" aria-hidden="true">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrentPage('services')}
                    className="text-white/65 hover:text-white transition-colors cursor-pointer"
                  >
                    {language === 'es' ? 'Ver lista completa de tarifas' : 'View full rate card'}
                  </button>
                </div>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: Dynamic Interactive Showcase of Real Featured Works */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <HeroPortfolioStage
                projects={heroShowcaseProjects}
                language={language}
                onOpenProject={(project) => setActiveModalProject(project)}
                onQuoteSimilar={handleQuoteSimilarProject}
              />
            </motion.div>
          </div>

          {/* Clean Architectural Commercial Guarantees Row */}
          <div className="mt-10 pt-6 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-xs text-white/60">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#00D2FF] shrink-0" />
              <span>
                {language === 'es' ? 'Garantía técnica oficial de 5 días' : 'Official 5-day technical warranty'}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#FFB800] shrink-0" />
              <span>
                {language === 'es' ? '2 rondas de ajuste incluidas' : '2 revision rounds included'}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Compass className="w-4 h-4 text-[#FF3D68] shrink-0" />
              <span>
                {language === 'es' ? 'Tarifas claras y transparentes en COP' : 'Transparent COP studio rates'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 1B. PAST CLIENTS & PARTNERS LOGO CAROUSEL (GRAYSCALE-TO-COLOR HOVER) */}
      <ClientLogoCarousel
        language={language}
        onOpenProject={(project) => setActiveModalProject(project)}
      />

      {/* 2. FULL-BLEED KINETIC TYPOGRAPHY MARQUEE */}
      <section
        aria-label={language === 'es' ? 'Disciplinas del estudio' : 'Studio disciplines'}
        className="w-full py-6 border-b border-white/[0.08] bg-[#08080C] overflow-hidden select-none"
      >
        <div className="animate-marquee flex items-center gap-10">
          {[...marqueeItems, ...marqueeItems].map((label, idx) => (
            <div key={idx} className="flex items-center gap-10 shrink-0">
              <span className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white/85">
                {label}
              </span>
              <span
                className="w-2.5 h-2.5 rotate-45 shrink-0"
                style={{ backgroundColor: SPECTRUM_ACCENTS[idx % SPECTRUM_ACCENTS.length] }}
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 3. RELEVANT STUDIO STATS & ANIMATED COUNTERS */}
      <RelevantStatsSection language={language} />

      {/* 4. ASYMMETRIC EDITORIAL PORTFOLIO SHOWCASE */}
      <section className="py-24 lg:py-32 border-b border-white/[0.08] bg-[#050507] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="eyebrow mb-3">
                <span className="w-6 h-[2px] yavi-spectrum-line" aria-hidden="true" />
                <span>{t('home.selectedProjects.tag')}</span>
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F3] tracking-tight leading-[1.04]">
                {t('home.selectedProjects.title')}
              </h2>
              <p className="text-sm sm:text-base text-white/55 mt-3 max-w-xl leading-relaxed">
                {t('home.selectedProjects.subtitle')}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCurrentPage('portfolio')}
              className="btn-ghost text-xs py-3 px-6 self-start md:self-auto group"
            >
              <span>{t('home.selectedProjects.viewAll')}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Interactive Project Category Filter (Branding, Graphic Design, Web, Audiovisual, etc.) */}
          <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
            <PortfolioCategoryFilter
              activeCategory={activePortfolioCategory}
              onSelectCategory={setActivePortfolioCategory}
              projects={PORTFOLIO_DATA}
              language={language}
              className="pb-0"
            />
            <span className="text-xs font-mono text-white/45 shrink-0 tabular-nums">
              {featuredProjects.length}{' '}
              {language === 'es'
                ? featuredProjects.length === 1
                  ? 'proyecto'
                  : 'proyectos'
                : featuredProjects.length === 1
                ? 'project'
                : 'projects'}
            </span>
          </div>

          {/* Asymmetric Gallery Grid: Lead #1 project (Buffalo Grill) spans 2 columns on desktop when showing All */}
          {featuredProjects.length === 0 ? (
            <PortfolioEmptyCategoryCard
              category={activePortfolioCategory}
              language={language}
              onReset={() => setActivePortfolioCategory('all')}
              onRequestSamples={(categoryLabel) => {
                sessionStorage.setItem(
                  'yavi_quote_ref',
                  language === 'es'
                    ? `Muestras y cotización de ${categoryLabel}`
                    : `Samples & quote for ${categoryLabel}`
                );
                setCurrentPage('contact');
              }}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {featuredProjects.map((project, index) => {
                const isLead = activePortfolioCategory === 'all' && index === 0;
              return (
                <SpotlightCard
                  key={project.id}
                  tilt
                  onClick={() => setActiveModalProject(project)}
                  className={`group cursor-pointer rounded-2xl overflow-hidden flex flex-col ${
                    isLead ? 'md:col-span-2 lg:col-span-2 yavi-spectrum-border' : ''
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-[#08080C] ${
                      isLead ? 'aspect-[16/9]' : 'aspect-[16/11]'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={getPortfolioImageAlt(project, language)}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050507]/90 via-[#050507]/15 to-transparent" />

                    {/* Top index & action cue */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-white/85 bg-[#050507]/80 px-2.5 py-1 rounded-md border border-white/12 tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="w-9 h-9 rounded-full bg-[#F5F5F3] text-[#050507] flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Bottom overlay for lead showcase */}
                    {isLead && (
                      <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4">
                        <div>
                          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#FFB800] mb-1">
                            {language === 'es' ? 'Proyecto destacado' : 'Featured Case'} ·{' '}
                            {project.client} · {project.year}
                          </p>
                          <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
                            {project.title}
                          </h3>
                        </div>
                        {project.documentPages && project.documentPages.length > 0 && (
                          <span className="text-[11px] font-mono font-bold text-[#00D2FF] bg-[#050507]/85 border border-[#00D2FF]/35 px-3 py-1 rounded-full tabular-nums">
                            PDF · {project.documentPages.length}{' '}
                            {language === 'es' ? 'PÁGINAS' : 'PAGES'}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between relative z-10">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-white/45 mb-2">
                        <span
                          className="font-semibold uppercase tracking-wider"
                          style={{ color: SPECTRUM_ACCENTS[index % SPECTRUM_ACCENTS.length] }}
                        >
                          {project.categoryLabel[language]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.client || 'Yavi Media'}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      {!isLead && (
                        <h3 className="text-lg font-bold text-[#F5F5F3] group-hover:text-white transition-colors leading-snug">
                          {project.title}
                        </h3>
                      )}

                      <p
                        className={`text-xs sm:text-sm text-white/60 leading-relaxed ${
                          isLead ? 'mt-1 line-clamp-2 max-w-2xl' : 'mt-2 line-clamp-2'
                        }`}
                      >
                        {project.description[language]}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-center justify-between text-xs">
                      <span className="text-white/45 font-mono">
                        {project.documentPages && project.documentPages.length > 0
                          ? language === 'es'
                            ? `Visor interactivo (${project.documentPages.length} págs)`
                            : `Interactive viewer (${project.documentPages.length} pgs)`
                          : project.deliverables
                          ? `${project.deliverables[language].length} ${
                              language === 'es' ? 'entregables' : 'deliverables'
                            }`
                          : language === 'es'
                          ? 'Caso de estudio'
                          : 'Case study'}
                      </span>
                      <span className="text-white/85 font-semibold group-hover:text-[#00D2FF] transition-colors">
                        {language === 'es' ? 'Abrir proyecto →' : 'Open project →'}
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
            </div>
          )}
        </div>
      </section>

      {/* 4. STUDIO MANIFESTO & DIFFERENTIAL PILLARS */}
      <section className="py-24 lg:py-32 border-b border-white/[0.08] bg-[#07070B] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="eyebrow mb-3">
                <span className="w-6 h-[2px] yavi-spectrum-line" aria-hidden="true" />
                <span>{t('home.aboutSummary.tag')}</span>
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F3] leading-[1.04] mb-6">
                {t('home.aboutSummary.title')}
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-white/65 leading-relaxed">
                <p>{t('home.aboutSummary.p1')}</p>
                <p>{t('home.aboutSummary.p2')}</p>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setCurrentPage('about')}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#F5F5F3] hover:text-[#00D2FF] transition-colors cursor-pointer group"
                >
                  <span>{t('home.aboutSummary.link')}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Numbered Editorial Pillars */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { num: '01', title: t('home.diff1.title'), desc: t('home.diff1.desc'), color: '#00D2FF' },
                { num: '02', title: t('home.diff2.title'), desc: t('home.diff2.desc'), color: '#FFB800' },
                { num: '03', title: t('home.diff3.title'), desc: t('home.diff3.desc'), color: '#FF3D68' },
                { num: '04', title: t('home.diff4.title'), desc: t('home.diff4.desc'), color: '#8B5CF6' },
              ].map((pillar) => (
                <SpotlightCard key={pillar.num} className="p-7 rounded-2xl overflow-hidden">
                  <div
                    className="w-10 h-[2px] mb-6"
                    style={{ backgroundColor: pillar.color }}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-white/40 block mb-2">{pillar.num}</span>
                  <h3 className="text-lg font-bold text-[#F5F5F3] mb-2.5 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60 leading-relaxed">{pillar.desc}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. EDITORIAL NUMBERED SERVICES INDEX */}
      <section className="py-24 lg:py-32 border-b border-white/[0.08] bg-[#050507] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="eyebrow mb-3">
                <span className="w-6 h-[2px] yavi-spectrum-line" aria-hidden="true" />
                <span>{t('home.featuredServices.tag')}</span>
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F3] leading-[1.04]">
                {t('home.featuredServices.title')}
              </h2>
              <p className="text-sm sm:text-base text-white/55 mt-3 max-w-xl">
                {t('home.featuredServices.subtitle')}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCurrentPage('services')}
              className="btn-ghost text-xs py-3 px-6 self-start md:self-auto group"
            >
              <span>{t('home.featuredServices.viewAll')}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredServices.map((service, idx) => {
              const accent = SPECTRUM_ACCENTS[idx % SPECTRUM_ACCENTS.length];
              return (
                <SpotlightCard
                  key={service.id}
                  className="p-7 sm:p-8 rounded-2xl flex flex-col justify-between"
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-white/[0.08]">
                      <div className="flex items-center gap-3 text-xs font-mono">
                        <span className="text-white/40">{String(idx + 1).padStart(2, '0')}</span>
                        <span className="uppercase tracking-wider font-semibold" style={{ color: accent }}>
                          {service.category === 'graphic_design' &&
                            (language === 'es' ? 'Diseño Gráfico' : 'Graphic Design')}
                          {service.category === 'social_media' &&
                            (language === 'es' ? 'Redes Sociales' : 'Social Media')}
                          {service.category === 'visual_identity' && 'Branding'}
                          {service.category === 'web_design' &&
                            (language === 'es' ? 'Diseño Web' : 'Web Design')}
                        </span>
                      </div>
                      {service.turnaround && (
                        <span className="text-xs font-mono text-white/45">
                          {service.turnaround[language]}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 mb-4">
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#F5F5F3] leading-tight">
                        {service.name[language]}
                      </h3>
                      <span className="text-2xl font-extrabold text-white tracking-tight tabular-nums shrink-0">
                        {service.formattedPrice[language]}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-6">
                      {service.shortDescription[language]}
                    </p>

                    <div className="space-y-2 mb-7">
                      {service.includes[language].slice(0, 3).map((item, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs text-white/75">
                          <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: accent }} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      sessionStorage.setItem('yavi_quote_ref', service.name[language]);
                      setCurrentPage('contact');
                    }}
                    className="relative z-10 w-full py-3.5 px-5 rounded-full bg-white/[0.06] hover:bg-[#F5F5F3] text-[#F5F5F3] hover:text-[#050507] border border-white/12 text-xs font-bold uppercase tracking-[0.14em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{language === 'es' ? 'Cotizar servicio' : 'Inquire Service'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. DESCARGAR BROCHURE DE SERVICIOS (PRESERVED WITH 19-PAGE VIEWER) */}
      <BrochureSection variant="section" />

      {/* 7. STUDIO WORKFLOW STRIP */}
      <section className="py-24 lg:py-28 border-b border-white/[0.08] bg-[#07070B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="eyebrow mb-3">
                <span className="w-6 h-[2px] yavi-spectrum-line" aria-hidden="true" />
                <span>{t('home.processSummary.tag')}</span>
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F3] leading-[1.04]">
                {t('home.processSummary.title')}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setCurrentPage('process')}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-white/75 hover:text-[#00D2FF] transition-colors cursor-pointer group self-start md:self-auto"
            >
              <span>{t('home.processSummary.link')}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                num: '01',
                title: language === 'es' ? 'Diagnóstico y Brief' : 'Diagnosis & Brief',
                desc:
                  language === 'es'
                    ? 'Analizamos tus objetivos, contexto competitivo y alcance antes de emitir una propuesta.'
                    : 'We analyze your goals, competitive context, and scope before crafting a formal proposal.',
                color: '#00D2FF',
              },
              {
                num: '02',
                title: language === 'es' ? 'Propuesta & 50%' : 'Proposal & 50%',
                desc:
                  language === 'es'
                    ? 'Entregables claros, cronograma oficial y reserva de producción con el 50% de anticipo.'
                    : 'Clear deliverables, official timeline, and production kickoff upon 50% advance deposit.',
                color: '#FFB800',
              },
              {
                num: '03',
                title: language === 'es' ? 'Diseño & 2 Ajustes' : 'Craft & 2 Revisions',
                desc:
                  language === 'es'
                    ? 'Ejecución creativa con 2 rondas formales de calibración para perfeccionar cada pieza.'
                    : 'Creative execution with 2 formal calibration rounds included to refine every detail.',
                color: '#FF3D68',
              },
              {
                num: '04',
                title: language === 'es' ? 'Entrega & Garantía' : 'Delivery & Warranty',
                desc:
                  language === 'es'
                    ? 'Saldo final, archivos maestros en alta resolución o web activa con 5 días de garantía.'
                    : 'Final settlement, high-res master assets or live deployment backed by a 5-day warranty.',
                color: '#8B5CF6',
              },
            ].map((step) => (
              <SpotlightCard key={step.num} className="p-6 rounded-2xl">
                <span
                  className="font-display text-4xl font-extrabold block mb-4 leading-none"
                  style={{ color: step.color }}
                >
                  {step.num}
                </span>
                <h3 className="text-base font-bold text-[#F5F5F3] mb-2">{step.title}</h3>
                <p className="text-xs text-white/60 leading-relaxed">{step.desc}</p>
              </SpotlightCard>
            ))}
          </div>

          {/* Official 5-Day Technical Warranty Strip */}
          <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-[#0C0C11] border border-white/[0.08] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/12 flex items-center justify-center text-[#00D2FF] shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-bold text-[#F5F5F3]">
                  {language === 'es'
                    ? 'Garantía Técnica Oficial de 5 Días'
                    : 'Official 5-Day Technical Warranty'}
                </h4>
                <p className="text-xs text-white/60 mt-0.5 leading-relaxed">
                  {language === 'es'
                    ? 'Cualquier error tipográfico menor o desajuste técnico se corrige sin costo adicional dentro de los 5 días posteriores a la entrega.'
                    : 'Any minor technical flaw or typographical slip is rectified at zero charge within 5 days of final delivery.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setCurrentPage('faq')}
                className="px-4 py-2 rounded-full text-xs font-semibold bg-white/[0.06] hover:bg-white/[0.14] text-white transition-colors cursor-pointer"
              >
                {language === 'es' ? 'Preguntas Frecuentes' : 'FAQ'}
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage('terms')}
                className="px-4 py-2 rounded-full text-xs font-semibold border border-white/14 hover:bg-white/[0.08] text-white/80 transition-colors cursor-pointer"
              >
                {language === 'es' ? 'Ver Términos' : 'View Terms'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. MONUMENTAL CALL TO ACTION */}
      <section
        className={`py-24 lg:py-32 ${
          SHOW_3D_LOGO_LAB ? 'border-b border-white/[0.08]' : ''
        } bg-[#050507] relative overflow-hidden`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="w-20 h-[2px] yavi-spectrum-line mx-auto mb-6" aria-hidden="true" />
          <p className="text-[11px] font-mono uppercase tracking-[0.26em] text-white/50 mb-4">
            Yavi Media Studio · Barranquilla, COL
          </p>
          <h2
            className="font-display font-extrabold text-[#F5F5F3] tracking-tight leading-[1.02] mb-6"
            style={{ fontSize: 'clamp(2.3rem, 5.2vw, 4.4rem)' }}
          >
            {t('home.cta.title')}
          </h2>
          <p className="text-base sm:text-lg text-white/65 max-w-2xl mx-auto mb-10 leading-relaxed">
            {t('home.cta.desc')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openWhatsApp()}
              className="px-7 py-4 rounded-full text-xs font-bold uppercase tracking-[0.14em] bg-[#25D366] text-[#050507] hover:bg-[#20bd5a] transition-transform hover:-translate-y-0.5 inline-flex items-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-[#050507]" />
              <span>{t('home.cta.btnWhatsApp')}</span>
            </button>

            <button
              type="button"
              onClick={() => setCurrentPage('contact')}
              className="btn-primary py-4 px-7 group"
            >
              <span>{t('home.cta.btnForm')}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 9. INTERACTIVE 3D OFFICIAL LOGO MATERIAL LAB (TEMPORARILY HIDDEN) */}
      {SHOW_3D_LOGO_LAB && (
      <section className="py-20 lg:py-28 bg-[#07070B] relative overflow-hidden">
        <div className="grid-lines absolute inset-0 pointer-events-none opacity-45" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="eyebrow mb-3">
                <span className="w-6 h-[2px] yavi-spectrum-line" aria-hidden="true" />
                <span>
                  {language === 'es' ? 'Laboratorio 3D Interactivo' : 'Interactive 3D Material Lab'}
                </span>
              </p>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F3] tracking-tight leading-[1.04]">
                {language === 'es' ? (
                  <>
                    Nuestra identidad en <span className="yavi-spectrum-text">tiempo real.</span>
                  </>
                ) : (
                  <>
                    Our identity in <span className="yavi-spectrum-text">real time.</span>
                  </>
                )}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-white/55 max-w-md leading-relaxed">
              {language === 'es'
                ? 'Alterna entre seis acabados fotorrealistas y escenarios a juego. Arrastra la escultura para explorarla desde cualquier ángulo.'
                : 'Switch between six photorealistic finishes and matching environments. Drag the sculpture to explore every angle.'}
            </p>
          </div>

          {/* Full-Width Panoramic 3D Yavi Media Official Logo Sculpture (NO backdrop-blur over WebGL) */}
          <div className="relative w-full rounded-3xl border border-white/[0.1] bg-[#07070B] overflow-hidden shadow-2xl">
            <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[480px]">
              <YaviLogo3DScene materialMode={logoMaterial} className="w-full h-full" />
            </div>

            {/* Interactive 3D Material / Texture Studio Bar (below canvas, never overlapping WebGL) */}
            <div className="border-t border-white/[0.08] bg-[#0A0A0F] px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/45 mr-1.5">
                  {language === 'es' ? 'Textura 3D:' : '3D Texture:'}
                </span>
                {MATERIAL_OPTIONS.map((opt) => {
                  const isActive = logoMaterial === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setLogoMaterial(opt.id)}
                      aria-pressed={isActive}
                      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#F5F5F3] text-[#050507] shadow-sm'
                          : 'bg-white/[0.04] border border-white/[0.1] text-white/75 hover:text-white hover:border-white/25'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-black/25 shrink-0"
                        style={{ background: opt.swatch }}
                        aria-hidden="true"
                      />
                      {getMaterialIcon(opt.id)}
                      <span>{opt.label[language]}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 text-[11px] font-mono text-white/45 shrink-0">
                <MousePointer2 className="w-3.5 h-3.5 text-[#00D2FF]" />
                <span>
                  {language === 'es'
                    ? 'Arrastra para rotar · Clic para pulsar'
                    : 'Drag to rotate · Click to pulse'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Interactive Project Modal (includes 8-page Buffalo Grill Menu viewer) */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
        onQuoteSimilar={(title) => {
          setActiveModalProject(null);
          if (title) sessionStorage.setItem('yavi_quote_ref', title);
          setCurrentPage('contact');
        }}
      />
    </div>
  );
};
