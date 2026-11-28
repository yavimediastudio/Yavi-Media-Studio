import React, { useState, useEffect, useMemo } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { updateDocumentHead } from '../../utils/seo';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { PortfolioItem, PortfolioCategory } from '../../types';
import { ProjectModal } from '../common/ProjectModal';
import { SpotlightCard } from '../common/SpotlightCard';
import { ArrowRight, ArrowUpRight, Search, SlidersHorizontal, X, RotateCcw } from 'lucide-react';

type SortOption = 'featured' | 'newest' | 'alpha';

const SPECTRUM_ACCENTS = ['#00D2FF', '#FFB800', '#FF3D68', '#8B5CF6'];

export const PortfolioView: React.FC = () => {
  const { language, setCurrentPage, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    const title = selectedProject
      ? `${selectedProject.title} – ${t('seo.portfolio.title')}`
      : t('seo.portfolio.title');
    const description = selectedProject
      ? selectedProject.description[language]
      : t('seo.portfolio.description');
    updateDocumentHead(title, description);
  }, [language, selectedProject, t]);

  const categoryFilters: { id: PortfolioCategory; labelKey: string }[] = [
    { id: 'all', labelKey: 'portfolio.filter.all' },
    { id: 'visual_identity', labelKey: 'portfolio.filter.branding' },
    { id: 'graphic_design', labelKey: 'portfolio.filter.graphic' },
    { id: 'social_media', labelKey: 'portfolio.filter.social' },
    { id: 'web_design', labelKey: 'portfolio.filter.web' },
    { id: 'illustration', labelKey: 'portfolio.filter.illustration' },
    { id: 'audiovisual', labelKey: 'portfolio.filter.audiovisual' },
  ];

  const filteredProjects = useMemo(() => {
    return PORTFOLIO_DATA.filter((project) => {
      const matchesCategory = activeCategory === 'all' || project.category === activeCategory;
      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;
      const query = searchQuery.toLowerCase().trim();
      const titleMatch = project.title.toLowerCase().includes(query);
      const descMatch = project.description[language].toLowerCase().includes(query);
      const roleMatch = project.studioRole[language].toLowerCase().includes(query);
      const catMatch = project.categoryLabel[language].toLowerCase().includes(query);
      const clientMatch = project.client ? project.client.toLowerCase().includes(query) : false;
      return titleMatch || descMatch || roleMatch || catMatch || clientMatch;
    });
  }, [activeCategory, searchQuery, language]);

  const sortedProjects = useMemo(() => {
    const list = [...filteredProjects];
    if (sortBy === 'newest') {
      return list.sort((a, b) => Number(b.year) - Number(a.year));
    }
    if (sortBy === 'alpha') {
      return list.sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [filteredProjects, sortBy]);

  const isFiltered = activeCategory !== 'all' || searchQuery.trim() !== '';
  const showAsymmetricLead = !isFiltered && sortBy === 'featured';

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="w-full text-[#F5F5F3] bg-[#050507]">
      {/* 1. Monumental Editorial Header */}
      <section className="grid-lines border-b border-white/[0.08] bg-[#050507]">
        <div className="container-site py-20 md:py-28">
          <p className="eyebrow mb-5">
            <span className="w-8 h-[2px] yavi-spectrum-line" aria-hidden="true" />
            <span>{language === 'es' ? 'Portafolio seleccionado' : 'Selected Portfolio'}</span>
          </p>
          <h1
            className="max-w-4xl font-display font-extrabold leading-[0.98] tracking-[-0.04em] text-[#F5F5F3]"
            style={{ fontSize: 'clamp(2.7rem, 6.2vw, 5.2rem)' }}
          >
            {language === 'es' ? (
              <>
                Trabajo con <span className="yavi-spectrum-text">criterio visual.</span>
              </>
            ) : (
              <>
                Work built with <span className="yavi-spectrum-text">visual craft.</span>
              </>
            )}
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-white/60 leading-relaxed">
            {language === 'es'
              ? 'Una curaduría de proyectos reales en identidad visual, diseño editorial, campañas comerciales, ilustración y web desarrollados por el estudio.'
              : 'A curated selection of real projects spanning visual identity, editorial design, commercial campaigns, illustration, and web developed by the studio.'}
          </p>
        </div>
      </section>

      {/* 2. Gallery Controls & Asymmetric Grid */}
      <section className="container-site py-16 md:py-24">
        {/* Clean Editorial Category Filters */}
        <div
          className="mb-8 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar"
          role="tablist"
        >
          {categoryFilters.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                aria-pressed={isActive}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#F5F5F3] text-[#050507]'
                    : 'bg-white/[0.03] border border-white/[0.1] text-white/65 hover:text-white hover:border-white/25'
                }`}
              >
                {t(cat.labelKey)}
              </button>
            );
          })}
        </div>

        {/* Search, Sort and Results feedback bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-12 pb-6 border-b border-white/[0.08]">
          <div className="flex items-center gap-2 text-xs text-white/55">
            <span>
              {language === 'es' ? 'Mostrando' : 'Showing'}{' '}
              <strong className="text-[#F5F5F3] font-mono tabular-nums">
                {sortedProjects.length}
              </strong>{' '}
              {language === 'es' ? 'proyectos' : 'projects'}
            </span>
            {isFiltered && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="ml-2 inline-flex items-center gap-1 text-[11px] text-[#00D2FF] hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                {language === 'es' ? 'Restablecer filtros' : 'Reset filters'}
              </button>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative min-w-[220px]">
              <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'es' ? 'Buscar proyectos...' : 'Search projects...'}
                className="w-full pl-9 pr-8 py-2 rounded-full bg-[#0C0C11] border border-white/[0.12] text-xs text-[#F5F5F3] placeholder:text-white/40 focus:outline-none focus:border-[#00D2FF] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 bg-[#0C0C11] border border-white/[0.12] rounded-full px-4 py-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-white/45 shrink-0" />
              <label htmlFor="portfolio-sort" className="text-xs text-white/50 shrink-0">
                {language === 'es' ? 'Ordenar:' : 'Sort:'}
              </label>
              <select
                id="portfolio-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-transparent text-xs text-[#F5F5F3] font-semibold focus:outline-none cursor-pointer pr-1"
              >
                <option value="featured" className="bg-[#0C0C11] text-[#F5F5F3]">
                  {language === 'es' ? 'Destacados' : 'Featured'}
                </option>
                <option value="newest" className="bg-[#0C0C11] text-[#F5F5F3]">
                  {language === 'es' ? 'Más recientes' : 'Newest'}
                </option>
                <option value="alpha" className="bg-[#0C0C11] text-[#F5F5F3]">
                  {language === 'es' ? 'Alfabético' : 'Alphabetical'}
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Asymmetric Editorial Gallery */}
        {sortedProjects.length === 0 ? (
          <p className="max-w-xl rounded-2xl border border-dashed border-white/15 p-10 text-white/60">
            {language === 'es'
              ? 'No encontramos proyectos con esos criterios. Prueba otra categoría o restablece los filtros.'
              : 'No projects matched those filters. Try another category or reset your search.'}
          </p>
        ) : (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {sortedProjects.map((project, idx) => {
              const isLead = showAsymmetricLead && idx === 0;
              const accent = SPECTRUM_ACCENTS[idx % SPECTRUM_ACCENTS.length];

              return (
                <SpotlightCard
                  key={project.id}
                  tilt
                  onClick={() => setSelectedProject(project)}
                  className={`group cursor-pointer rounded-2xl overflow-hidden flex flex-col ${
                    isLead ? 'md:col-span-2 lg:col-span-2 yavi-spectrum-border' : ''
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-[#08080C] ${
                      isLead ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      loading={idx < 2 ? 'eager' : 'lazy'}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050507]/85 via-transparent to-transparent" />

                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                      <span className="font-mono text-[11px] font-bold text-white/85 bg-[#050507]/80 px-2.5 py-1 rounded-md border border-white/12 tabular-nums">
                        {project.year}
                      </span>
                      <div className="w-9 h-9 rounded-full bg-[#F5F5F3] text-[#050507] flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>

                    {isLead && (
                      <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FFB800] font-semibold">
                          {language === 'es' ? 'Caso principal' : 'Lead Showcase'} · {project.client}
                        </span>
                        {project.documentPages && project.documentPages.length > 0 && (
                          <span className="text-[11px] font-mono font-bold text-[#00D2FF] bg-[#050507]/85 border border-[#00D2FF]/35 px-3 py-1 rounded-full tabular-nums">
                            PDF · {project.documentPages.length}{' '}
                            {language === 'es' ? 'PÁGS' : 'PGS'}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between relative z-10">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono mb-2">
                        <span className="uppercase tracking-[0.16em] font-semibold" style={{ color: accent }}>
                          {project.categoryLabel[language]}
                        </span>
                        <div className="flex items-center gap-2">
                          {project.pdfUrl && !isLead && (
                            <span className="text-[10px] text-[#00D2FF] font-semibold tabular-nums">
                              {project.documentPages && project.documentPages.length > 0
                                ? `PDF · ${project.documentPages.length} ${
                                    language === 'es' ? 'PÁGS' : 'PGS'
                                  }`
                                : 'PDF'}
                            </span>
                          )}
                          {project.externalUrl && project.externalUrl.includes('behance.net') && (
                            <span className="text-[10px] text-white/60 font-semibold">BEHANCE</span>
                          )}
                        </div>
                      </div>

                      <h3
                        className={`font-display font-bold text-[#F5F5F3] group-hover:text-white transition-colors leading-snug ${
                          isLead ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
                        }`}
                      >
                        {project.title}
                      </h3>

                      <p className="mt-2 text-xs sm:text-sm text-white/60 line-clamp-2 leading-relaxed">
                        {project.description[language]}
                      </p>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-white/[0.07] flex items-center justify-between text-xs text-white/50">
                      <span className="truncate">{project.client || 'Yavi Media Studio'}</span>
                      <span className="text-white/85 font-semibold group-hover:text-[#00D2FF] transition-colors shrink-0">
                        {language === 'es' ? 'Explorar →' : 'Inspect →'}
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        )}
      </section>

      {/* 3. High-Contrast Editorial CTA Banner */}
      <section className="container-site py-20 border-t border-white/[0.08]">
        <div className="relative overflow-hidden rounded-3xl bg-[#F5F5F3] px-8 py-16 text-[#050507] md:px-16">
          <div
            className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[26px] border-[#050507]/10 pointer-events-none"
            aria-hidden="true"
          />
          <div className="w-16 h-[3px] yavi-spectrum-line mb-6" aria-hidden="true" />
          <h2 className="relative max-w-2xl text-3xl font-extrabold md:text-5xl font-display tracking-tight leading-[1.04]">
            {language === 'es' ? '¿Quieres un proyecto con este nivel?' : 'Want work at this level?'}
          </h2>
          <p className="relative mt-4 text-sm md:text-base text-[#050507]/70 max-w-xl leading-relaxed">
            {language === 'es'
              ? 'Hablemos de tus objetivos y transformemos la comunicación visual de tu marca con dirección creativa real.'
              : 'Let’s talk about your goals and elevate your visual communication with real creative direction.'}
          </p>
          <button
            type="button"
            onClick={() => setCurrentPage('contact')}
            className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-[#050507] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#F5F5F3] transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            <span>{language === 'es' ? 'Solicitar cotización' : 'Request a custom quote'}</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </section>

      {/* Interactive Project Detail Modal (preserves 8-page Buffalo Grill viewer) */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onQuoteSimilar={(title) => {
          sessionStorage.setItem('yavi_quote_ref', title);
          setCurrentPage('contact');
        }}
      />
    </div>
  );
};
