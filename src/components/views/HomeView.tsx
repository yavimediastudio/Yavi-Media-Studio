import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { updateDocumentHead } from '../../utils/seo';
import { SERVICES_DATA } from '../../data/servicesData';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { STUDIO_CONTACT_INFO } from '../../data/faqData';
import { ProjectModal } from '../common/ProjectModal';
import { BrochureSection } from '../common/BrochureSection';
import { PortfolioItem } from '../../types';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Check,
  Layers,
  Palette,
  Layout,
  Video,
  Share2,
  ShieldCheck,
  Clock,
  Compass,
  MessageCircle,
  Zap,
  CheckCircle2,
  FileCheck,
  Award,
} from 'lucide-react';

import heroWorkspaceImg from '../../assets/images/hero_creative_workspace_1793512043090.jpg';

export const HomeView: React.FC = () => {
  const { language, setCurrentPage, t } = useLanguage();

  useEffect(() => {
    updateDocumentHead(t('seo.home.title'), t('seo.home.description'));
  }, [language, t]);

  const [activeModalProject, setActiveModalProject] = useState<PortfolioItem | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  // Featured services subset
  const featuredServices = SERVICES_DATA.filter(
    (s) =>
      s.id === 'graphic-commercial' ||
      s.id === 'brand-essential' ||
      s.id === 'social-intermediate' ||
      s.id === 'web-landing-commercial'
  );

  // Selected works subset (from current curated portfolio)
  const featuredProjects = PORTFOLIO_DATA.slice(0, 6);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'visual_identity':
        return <Palette className="w-4 h-4 text-[#7F77DD]" />;
      case 'web_design':
        return <Layout className="w-4 h-4 text-[#7F77DD]" />;
      case 'audiovisual':
        return <Video className="w-4 h-4 text-[#7F77DD]" />;
      case 'social_media':
        return <Share2 className="w-4 h-4 text-[#7F77DD]" />;
      default:
        return <Layers className="w-4 h-4 text-[#7F77DD]" />;
    }
  };

  const openWhatsApp = (customMsg?: string) => {
    const text = customMsg
      ? encodeURIComponent(customMsg)
      : language === 'es'
      ? encodeURIComponent('Hola Javier / Yavi Media Studio, me gustaría cotizar un proyecto.')
      : encodeURIComponent('Hello Javier / Yavi Media Studio, I would like to inquire about a project.');
    window.open(`https://wa.me/${STUDIO_CONTACT_INFO.whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full text-[#F5F5F3] bg-[#0F0F0F]">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-gradient-to-b from-[#141414] via-[#0F0F0F] to-[#0A0A0A]">
        {/* Subtle grid pattern */}
        <div className="grid-lines absolute inset-0 pointer-events-none opacity-50" aria-hidden="true" />
        
        {/* Atmospheric ambient glow */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#7F77DD]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#06B6D4]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative py-16 md:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[65vh]">
            
            {/* Left Column: Title, Value Proposition & Actions */}
            <div className="lg:col-span-7 animate-rise z-10">
              
              {/* Studio Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-mono text-[#F5F5F3] mb-6 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-[#7F77DD] animate-pulse" />
                <span className="tracking-wider text-[11px] uppercase">
                  {t('hero.badge')}
                </span>
                <span className="text-white/30">|</span>
                <span className="text-white/60 text-[11px]">Barranquilla, COL</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F5F5F3] leading-[1.08] mb-6">
                {language === 'es' ? (
                  <>
                    Diseño, estrategia e <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E6E6E6] to-[#7F77DD]">impacto visual</span> para marcas que lideran.
                  </>
                ) : (
                  <>
                    Design, strategy and <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E6E6E6] to-[#7F77DD]">visual impact</span> for leading brands.
                  </>
                )}
              </h1>

              {/* Subtitle / Value Proposition */}
              <p className="text-base sm:text-lg text-white/70 max-w-xl leading-relaxed mb-8">
                {language === 'es'
                  ? 'Ayudamos a marcas y negocios en Barranquilla y Latinoamérica a construir identidades memorables, presencia digital de alto nivel y contenido que convierte.'
                  : 'We help brands and businesses in Barranquilla and across the Americas build memorable identities, high-level digital presence, and content that converts.'}
              </p>

              {/* Primary Call to Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 mb-10">
                <button
                  onClick={() => setCurrentPage('services')}
                  className="px-6 py-3.5 rounded-lg text-sm font-semibold uppercase tracking-wider bg-[#F5F5F3] text-[#0F0F0F] hover:bg-white transition-all shadow-md hover:shadow-[#7F77DD]/20 inline-flex items-center gap-2 cursor-pointer group"
                >
                  <span>{t('hero.ctaServices')}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>

                <button
                  onClick={() => setCurrentPage('contact')}
                  className="px-6 py-3.5 rounded-lg text-sm font-semibold uppercase tracking-wider bg-white/5 border border-white/20 text-[#F5F5F3] hover:bg-white/10 hover:border-white/40 transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{t('hero.ctaProject')}</span>
                  <ArrowUpRight className="w-4 h-4 text-white/60" />
                </button>

                <button
                  onClick={() => openWhatsApp()}
                  className="px-4 py-3.5 rounded-lg text-xs font-semibold bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] hover:bg-[#25D366]/20 transition-all inline-flex items-center gap-2 cursor-pointer"
                  title="WhatsApp directo"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </button>
              </div>

              {/* Key Trust Signals */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-white/[0.08] text-xs text-white/60">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#7F77DD] shrink-0" />
                  <span>Garantía técnica de 5 días</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#7F77DD] shrink-0" />
                  <span>2 rondas de ajuste incluidas</span>
                </div>
                <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                  <Compass className="w-4 h-4 text-[#7F77DD] shrink-0" />
                  <span>Tarifas transparentes en COP</span>
                </div>
              </div>
            </div>

            {/* Right Column: Creative Studio Visual Asset Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl p-2 bg-gradient-to-b from-white/15 via-white/5 to-white/0 shadow-2xl backdrop-blur-xl border border-white/10 group">
                
                {/* Visual Image Container */}
                <div className="relative rounded-xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] bg-[#1A1A1A]">
                  {!heroImgFailed ? (
                    <img
                      src={heroWorkspaceImg}
                      alt="Yavi Media Studio Workspace & Creative Direction"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      onError={() => setHeroImgFailed(true)}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#1E1E24] to-[#121214] text-center">
                      <Palette className="w-12 h-12 text-[#7F77DD] mb-3" />
                      <p className="font-bold text-white text-base">Yavi Media Studio</p>
                      <p className="text-xs text-white/60">Creative Direction & Design Practice</p>
                    </div>
                  )}

                  {/* Gradient overlay for readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                  {/* Image bottom info overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#7F77DD]/80 backdrop-blur-md text-[10px] font-semibold text-white uppercase tracking-wider mb-1.5">
                        <Sparkles className="w-3 h-3" />
                        <span>Estudio Creativo</span>
                      </div>
                      <h3 className="text-base font-semibold text-white leading-snug drop-shadow-sm">
                        Yavi Media Studio
                      </h3>
                      <p className="text-xs text-white/80">
                        Barranquilla, Colombia · Proyectos remotos y presenciales
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <span className="inline-block px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/15 text-[11px] font-mono text-emerald-400">
                        ● Activo
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating Studio Credentials Strip */}
                <div className="mt-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between text-xs text-white/70">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#7F77DD]" />
                    <span className="font-medium text-white/90">Dirección: Javier Escobar</span>
                  </div>
                  <span className="text-white/40 font-mono text-[11px]">yavimediastudio@gmail.com</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. STUDIO PHILOSOPHY & ABOUT SUMMARY */}
      <section className="py-20 lg:py-24 border-b border-white/[0.08] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5">
              <span className="text-xs font-mono uppercase tracking-widest text-[#7F77DD]">
                {t('home.aboutSummary.tag')}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F5F5F3] mt-3 mb-6 leading-tight">
                {t('home.aboutSummary.title')}
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-white/70 leading-relaxed">
                <p>{t('home.aboutSummary.p1')}</p>
                <p>{t('home.aboutSummary.p2')}</p>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => setCurrentPage('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#7F77DD] hover:text-[#9F97F0] transition-colors cursor-pointer group"
                >
                  <span>{t('home.aboutSummary.link')}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Differential Points Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              <div className="p-6 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-white/20 transition-all">
                <div className="w-9 h-9 rounded-lg bg-[#7F77DD]/10 border border-[#7F77DD]/30 flex items-center justify-center text-[#7F77DD] mb-4">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">
                  {t('home.diff1.title')}
                </h3>
                <p className="text-xs text-white/60 leading-relaxed">
                  {t('home.diff1.desc')}
                </p>
              </div>

              <div className="p-6 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-white/20 transition-all">
                <div className="w-9 h-9 rounded-lg bg-[#7F77DD]/10 border border-[#7F77DD]/30 flex items-center justify-center text-[#7F77DD] mb-4">
                  <FileCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">
                  {t('home.diff2.title')}
                </h3>
                <p className="text-xs text-white/60 leading-relaxed">
                  {t('home.diff2.desc')}
                </p>
              </div>

              <div className="p-6 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-white/20 transition-all">
                <div className="w-9 h-9 rounded-lg bg-[#7F77DD]/10 border border-[#7F77DD]/30 flex items-center justify-center text-[#7F77DD] mb-4">
                  <Palette className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">
                  {t('home.diff3.title')}
                </h3>
                <p className="text-xs text-white/60 leading-relaxed">
                  {t('home.diff3.desc')}
                </p>
              </div>

              <div className="p-6 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-white/20 transition-all">
                <div className="w-9 h-9 rounded-lg bg-[#7F77DD]/10 border border-[#7F77DD]/30 flex items-center justify-center text-[#7F77DD] mb-4">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">
                  {t('home.diff4.title')}
                </h3>
                <p className="text-xs text-white/60 leading-relaxed">
                  {t('home.diff4.desc')}
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 3. SELECTED WORK / PORTFOLIO HIGHLIGHTS */}
      <section className="py-20 lg:py-24 border-b border-white/[0.08] bg-[#0A0A0A]/50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#7F77DD]">
                {t('home.selectedProjects.tag')}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F5F5F3] mt-2">
                {t('home.selectedProjects.title')}
              </h2>
              <p className="text-sm text-white/60 mt-2 max-w-xl">
                {t('home.selectedProjects.subtitle')}
              </p>
            </div>

            <button
              onClick={() => setCurrentPage('portfolio')}
              className="px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider bg-white/10 hover:bg-white/20 text-[#F5F5F3] transition-all self-start md:self-auto cursor-pointer inline-flex items-center gap-2 group"
            >
              <span>{t('home.selectedProjects.viewAll')}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setActiveModalProject(project)}
                className="group cursor-pointer rounded-xl bg-white/[0.03] border border-white/[0.08] overflow-hidden hover:border-[#7F77DD]/50 transition-all flex flex-col"
              >
                {/* Thumbnail */}
                <div className="relative aspect-[16/10] overflow-hidden bg-black/40">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                  
                  {/* Category Pill */}
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium bg-black/70 backdrop-blur-md border border-white/15 text-white">
                      {getCategoryIcon(project.category)}
                      <span>
                        {project.categoryLabel[language]}
                      </span>
                    </span>
                  </div>

                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center shadow-lg">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-mono text-white/50 uppercase tracking-wider block mb-1">
                      {project.client || 'Yavi Media'} · {project.year}
                    </span>
                    <h3 className="text-base font-semibold text-white group-hover:text-[#7F77DD] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-white/60 mt-1.5 line-clamp-2 leading-relaxed">
                      {project.description[language]}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-white/50">
                    <span>
                      {project.deliverables ? `${project.deliverables[language].length} entregables` : 'Ver detalles'}
                    </span>
                    <span className="text-[#7F77DD] font-medium group-hover:underline">Ver caso de estudio →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. FEATURED COMMERCIAL SERVICES */}
      <section className="py-20 lg:py-24 border-b border-white/[0.08] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#7F77DD]">
                {t('home.featuredServices.tag')}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F5F5F3] mt-2">
                {t('home.featuredServices.title')}
              </h2>
              <p className="text-sm text-white/60 mt-2 max-w-xl">
                {t('home.featuredServices.subtitle')}
              </p>
            </div>

            <button
              onClick={() => setCurrentPage('services')}
              className="px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider bg-white/10 hover:bg-white/20 text-[#F5F5F3] transition-all self-start md:self-auto cursor-pointer inline-flex items-center gap-2 group"
            >
              <span>{t('home.featuredServices.viewAll')}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Services Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service) => (
              <div
                key={service.id}
                className="p-6 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-white/20 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#7F77DD]">
                      {service.category === 'graphic_design' && (language === 'es' ? 'Diseño Gráfico' : 'Graphic Design')}
                      {service.category === 'social_media' && (language === 'es' ? 'Redes Sociales' : 'Social Media')}
                      {service.category === 'visual_identity' && (language === 'es' ? 'Branding' : 'Branding')}
                      {service.category === 'web_design' && (language === 'es' ? 'Diseño Web Lovable' : 'Lovable Web')}
                    </span>
                    <span className="text-xs text-white/40">
                      {service.turnaround ? service.turnaround[language] : ''}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 leading-snug">
                    {service.name[language]}
                  </h3>

                  <div className="mb-4">
                    <span className="text-2xl font-bold text-white tracking-tight">
                      {service.formattedPrice[language]}
                    </span>
                  </div>

                  <p className="text-xs text-white/60 mb-5 leading-relaxed line-clamp-3">
                    {service.shortDescription[language]}
                  </p>

                  <div className="space-y-2 mb-6 pt-4 border-t border-white/[0.06]">
                    {service.includes[language].slice(0, 3).map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-white/70">
                        <Check className="w-3.5 h-3.5 text-[#7F77DD] shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setCurrentPage('contact');
                  }}
                  className="w-full py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider bg-white/10 hover:bg-[#7F77DD] text-white hover:text-white transition-all text-center cursor-pointer"
                >
                  {language === 'es' ? 'Cotizar servicio' : 'Inquire Service'}
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4B. DESCARGAR BROCHURE DE SERVICIOS */}
      <BrochureSection variant="section" />

      {/* 5. WORKFLOW & PROCESS OVERVIEW */}
      <section className="py-20 lg:py-24 border-b border-white/[0.08] bg-[#0A0A0A]/50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#7F77DD]">
              {t('home.processSummary.tag')}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F5F5F3] mt-2 mb-4">
              {t('home.processSummary.title')}
            </h2>
            <p className="text-sm text-white/60">
              {language === 'es'
                ? 'Un marco de trabajo claro para evitar reprocesos, garantizar cumplimiento y dar tranquilidad desde el primer día.'
                : 'A transparent workflow designed to eliminate friction, ensure delivery, and provide peace of mind.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="p-6 rounded-xl bg-white/[0.03] border border-white/[0.08] relative">
              <span className="text-2xl font-mono font-bold text-[#7F77DD]/40 block mb-3">01</span>
              <h3 className="text-base font-semibold text-white mb-2">Diagnóstico y Brief</h3>
              <p className="text-xs text-white/60 leading-relaxed">
                {language === 'es'
                  ? 'Analizamos tus necesidades, contexto competitivo y objetivos antes de presentar una propuesta formal.'
                  : 'We analyze your requirements, competitive context, and goals before formulating a formal proposal.'}
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white/[0.03] border border-white/[0.08] relative">
              <span className="text-2xl font-mono font-bold text-[#7F77DD]/40 block mb-3">02</span>
              <h3 className="text-base font-semibold text-white mb-2">Propuesta & Anticipo (50%)</h3>
              <p className="text-xs text-white/60 leading-relaxed">
                {language === 'es'
                  ? 'Definimos entregables precisos, cronograma y condiciones. Se inicia con el 50% de anticipo acordado.'
                  : 'Precise scope, timeline, and terms established. Production begins upon receipt of the 50% deposit.'}
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white/[0.03] border border-white/[0.08] relative">
              <span className="text-2xl font-mono font-bold text-[#7F77DD]/40 block mb-3">03</span>
              <h3 className="text-base font-semibold text-white mb-2">Desarrollo & 2 Ajustes</h3>
              <p className="text-xs text-white/60 leading-relaxed">
                {language === 'es'
                  ? 'Ejecución visual con 2 rondas formales de revisión para pulir cada detalle a satisfacción.'
                  : 'Design execution with 2 formal revision rounds included to refine every deliverable to satisfaction.'}
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white/[0.03] border border-white/[0.08] relative">
              <span className="text-2xl font-mono font-bold text-[#7F77DD]/40 block mb-3">04</span>
              <h3 className="text-base font-semibold text-white mb-2">Entrega & Garantía (5 Días)</h3>
              <p className="text-xs text-white/60 leading-relaxed">
                {language === 'es'
                  ? 'Saldo final, entrega de artes finales en alta resolución o web activa, con 5 días de soporte técnico.'
                  : 'Final payment, handoff of high-res master files or live web deployment, with 5 days of warranty.'}
              </p>
            </div>

          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => setCurrentPage('process')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#7F77DD] hover:text-[#9F97F0] transition-colors cursor-pointer group"
            >
              <span>{t('home.processSummary.link')}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

        </div>
      </section>

      {/* 6. TRUST & GUARANTEE BANNER */}
      <section className="py-14 border-b border-white/[0.08] bg-gradient-to-r from-white/[0.02] via-[#7F77DD]/5 to-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-8 rounded-2xl bg-white/[0.03] border border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#7F77DD]/20 border border-[#7F77DD]/40 flex items-center justify-center text-[#7F77DD] shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-semibold text-white">
                  {language === 'es' ? 'Garantía Técnica Oficial de 5 Días' : 'Official 5-Day Technical Warranty'}
                </h4>
                <p className="text-xs text-white/60 mt-0.5">
                  {language === 'es'
                    ? 'Cualquier error tipográfico menor o desajuste técnico se corrige sin costo adicional dentro de los 5 días posteriores a la entrega.'
                    : 'Any minor technical flaw or typographical slip is rectified at zero charge within 5 days of final delivery.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => setCurrentPage('faq')}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                {language === 'es' ? 'Preguntas Frecuentes' : 'FAQ'}
              </button>
              <button
                onClick={() => setCurrentPage('terms')}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-white/5 border border-white/10 hover:bg-white/10 text-white/80 transition-colors cursor-pointer"
              >
                {language === 'es' ? 'Ver Términos' : 'View Terms'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FINAL CALL TO ACTION */}
      <section className="py-20 lg:py-24 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-xs font-mono uppercase tracking-widest text-[#7F77DD]">
            Yavi Media Studio · Barranquilla, COL
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#F5F5F3] mt-3 mb-6 tracking-tight">
            {t('home.cta.title')}
          </h2>
          <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            {t('home.cta.desc')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => openWhatsApp()}
              className="px-6 py-3.5 rounded-lg text-sm font-semibold uppercase tracking-wider bg-[#25D366] text-black hover:bg-[#20bd5a] transition-all shadow-lg hover:shadow-[#25D366]/20 inline-flex items-center gap-2 cursor-pointer font-sans"
            >
              <MessageCircle className="w-4 h-4 fill-black" />
              <span>{t('home.cta.btnWhatsApp')}</span>
            </button>

            <button
              onClick={() => setCurrentPage('contact')}
              className="px-6 py-3.5 rounded-lg text-sm font-semibold uppercase tracking-wider bg-white/10 hover:bg-white/20 border border-white/20 text-[#F5F5F3] transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{t('home.cta.btnForm')}</span>
              <ArrowUpRight className="w-4 h-4 text-white/60" />
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Project Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
        onQuoteSimilar={() => {
          setActiveModalProject(null);
          setCurrentPage('contact');
        }}
      />

    </div>
  );
};
