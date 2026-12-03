import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { StudioLogo } from '../common/StudioLogo';
import { PageId } from '../../types';
import { Menu, X, Globe, ArrowUpRight } from 'lucide-react';

export const Header: React.FC = () => {
  const { language, setLanguage, currentPage, setCurrentPage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const mainNavItems: { id: PageId; labelKey: string }[] = [
    { id: 'home', labelKey: 'nav.home' },
    { id: 'services', labelKey: 'nav.services' },
    { id: 'portfolio', labelKey: 'nav.portfolio' },
    { id: 'blog', labelKey: 'nav.blog' },
    { id: 'about', labelKey: 'nav.about' },
    { id: 'process', labelKey: 'nav.process' },
    { id: 'contact', labelKey: 'nav.contact' },
  ];

  const allNavItems: { id: PageId; labelKey: string }[] = [
    { id: 'home', labelKey: 'nav.home' },
    { id: 'services', labelKey: 'nav.services' },
    { id: 'portfolio', labelKey: 'nav.portfolio' },
    { id: 'blog', labelKey: 'nav.blog' },
    { id: 'about', labelKey: 'nav.about' },
    { id: 'process', labelKey: 'nav.process' },
    { id: 'contact', labelKey: 'nav.contact' },
    { id: 'faq', labelKey: 'nav.faq' },
    { id: 'terms', labelKey: 'nav.terms' },
    { id: 'privacy', labelKey: 'nav.privacy' },
  ];

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [currentPage]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (page: PageId) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#050507]/95 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        {/* Left: Official Yavi Media Studio Logo */}
        <div className="shrink-0">
          <StudioLogo onClick={() => handleNavClick('home')} />
        </div>

        {/* Center: Editorial navigation links with Yavi spectrum active underline */}
        <nav
          aria-label={language === 'es' ? 'Navegación principal' : 'Primary navigation'}
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] font-medium tracking-wide"
        >
          {mainNavItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1.5 relative transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#F5F5F3] font-semibold'
                    : 'text-white/60 hover:text-[#F5F5F3]'
                }`}
              >
                {t(item.labelKey)}
                {isActive && (
                  <span className="absolute -bottom-0.5 left-0 right-0 h-[2px] yavi-spectrum-line rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Language Switcher, Primary Action & Compact Menu Toggle (< lg) */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Desktop / Tablet Language Switcher */}
          <div className="hidden sm:flex items-center gap-1 px-1.5 py-1 bg-white/[0.03] border border-white/[0.1] rounded-full text-[11px] font-semibold">
            <Globe className="w-3.5 h-3.5 text-white/40 ml-1" />
            <button
              type="button"
              onClick={() => setLanguage('es')}
              className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                language === 'es'
                  ? 'bg-[#F5F5F3] text-[#050507]'
                  : 'text-white/55 hover:text-white'
              }`}
              title="Español"
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                language === 'en'
                  ? 'bg-[#F5F5F3] text-[#050507]'
                  : 'text-white/55 hover:text-white'
              }`}
              title="English"
            >
              EN
            </button>
          </div>

          {/* Mobile Single-Button Language Toggle */}
          <button
            type="button"
            onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
            className="sm:hidden px-2.5 py-1.5 text-[11px] font-bold text-white/85 border border-white/15 rounded-full bg-white/[0.04] cursor-pointer"
            aria-label={language === 'es' ? 'Cambiar idioma a inglés' : 'Switch language to Spanish'}
          >
            {language.toUpperCase()}
          </button>

          {/* Primary CTA (sm+) */}
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-[0.14em] bg-[#F5F5F3] text-[#050507] hover:bg-white transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer group"
          >
            <span>{t('nav.startProject')}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#050507] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          {/* Responsive Menu Button (visible on all viewports < lg where center nav collapses) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="site-nav-drawer"
            aria-label={
              mobileMenuOpen
                ? language === 'es'
                  ? 'Cerrar menú de navegación'
                  : 'Close navigation menu'
                : language === 'es'
                ? 'Abrir menú de navegación'
                : 'Open navigation menu'
            }
            className="lg:hidden inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold text-white/90 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] rounded-full border border-white/14 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span className="hidden sm:inline">
              {language === 'es' ? 'Menú' : 'Menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Chromatic Spectrum Scroll Progress Hairline */}
      <div
        className="h-[2px] w-full origin-left yavi-spectrum-line pointer-events-none"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {/* Responsive Navigation Drawer (Mobile & Tablet < lg) */}
      {mobileMenuOpen && (
        <nav
          id="site-nav-drawer"
          aria-label={language === 'es' ? 'Menú de páginas del sitio' : 'Site pages menu'}
          className="lg:hidden border-b border-white/10 bg-[#050507] px-5 pt-4 pb-6"
        >
          <div className="max-w-7xl mx-auto flex flex-col space-y-1">
            {allNavItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-between cursor-pointer ${
                    isActive
                      ? 'bg-white/[0.08] text-white font-semibold'
                      : 'text-white/65 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  <span>{t(item.labelKey)}</span>
                  {isActive && <span className="w-8 h-[2px] yavi-spectrum-line rounded-full" />}
                </button>
              );
            })}
            <div className="pt-4 sm:hidden">
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="w-full py-3 px-4 rounded-full bg-[#F5F5F3] text-[#050507] text-xs font-bold uppercase tracking-[0.14em] text-center cursor-pointer"
              >
                {t('nav.startProject')}
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
