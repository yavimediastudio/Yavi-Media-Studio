import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { StudioLogo } from '../common/StudioLogo';
import { PageId } from '../../types';
import { STUDIO_CONTACT_INFO } from '../../data/faqData';
import { BROCHURE_PDF_URL, BROCHURE_DOWNLOAD_FILENAME } from '../common/BrochureSection';
import { Mail, MapPin, Clock, MessageSquare, Download, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { language, setCurrentPage, t } = useLanguage();

  const handleNav = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#050507] text-white/70 relative">
      {/* Razor-thin Yavi chromatic spectrum top divider */}
      <div className="h-[1px] w-full yavi-spectrum-line opacity-60" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Monumental editorial footer signature */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 mb-14 border-b border-white/[0.08]">
          <div>
            <StudioLogo onClick={() => handleNav('home')} />
            <p className="mt-5 font-display text-2xl sm:text-3xl font-bold text-[#F5F5F3] tracking-tight max-w-xl leading-snug">
              {t('brand.tagline')}
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="btn-primary self-start lg:self-end group"
          >
            <span>{t('nav.startProject')}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Column 1 & 2: Studio identity & direct channels */}
          <div className="lg:col-span-2 space-y-5">
            <p className="text-xs sm:text-sm text-white/55 max-w-sm leading-relaxed">
              {language === 'es'
                ? 'Estudio creativo independiente fundado y dirigido por Javier Escobar. Transformamos ideas comerciales en identidades memorables, diseño editorial, web y producción audiovisual con rigor visual.'
                : 'Independent creative practice directed by Javier Escobar. Transforming commercial concepts into memorable visual identities, editorial design, web platforms, and audiovisual production.'}
            </p>

            <div className="flex flex-col gap-2.5 text-xs text-white/65">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#00D2FF] shrink-0" />
                <span>
                  {STUDIO_CONTACT_INFO.city}, {STUDIO_CONTACT_INFO.country}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-[#FFB800] shrink-0" />
                <a
                  href={`mailto:${STUDIO_CONTACT_INFO.email}`}
                  className="hover:text-white transition-colors underline decoration-white/20 underline-offset-4"
                >
                  {STUDIO_CONTACT_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
                <a
                  href={`https://wa.me/${STUDIO_CONTACT_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 hover:text-[#25D366] transition-colors underline decoration-white/20 underline-offset-4"
                >
                  WhatsApp: {STUDIO_CONTACT_INFO.whatsappDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Navigation */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/45">
              {language === 'es' ? 'Navegación' : 'Navigation'}
            </h4>
            <ul className="space-y-2.5 text-xs">
              {(
                [
                  ['home', 'nav.home'],
                  ['services', 'nav.services'],
                  ['portfolio', 'nav.portfolio'],
                  ['blog', 'nav.blog'],
                  ['about', 'nav.about'],
                  ['process', 'nav.process'],
                  ['contact', 'nav.contact'],
                ] as [PageId, string][]
              ).map(([id, key]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => handleNav(id)}
                    className="text-white/70 hover:text-white transition-colors cursor-pointer"
                  >
                    {t(key)}
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={BROCHURE_PDF_URL}
                  download={BROCHURE_DOWNLOAD_FILENAME}
                  className="inline-flex items-center gap-1.5 text-[#00D2FF] hover:text-white font-semibold transition-colors"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {language === 'es' ? 'Brochure de servicios (PDF)' : 'Services Brochure (PDF)'}
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Policies */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/45">
              {language === 'es' ? 'Condiciones & Legal' : 'Terms & Legal'}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('faq')}
                  className="text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav.faq')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('terms')}
                  className="text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav.terms')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('privacy')}
                  className="text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav.privacy')}
                </button>
              </li>
              <li className="pt-2 text-[11px] text-white/40 leading-relaxed">
                {language === 'es'
                  ? 'Garantía oficial de 5 días hábiles sobre el alcance acordado.'
                  : 'Official 5-day warranty upon agreed project scope.'}
              </li>
            </ul>
          </div>

          {/* Column 5: Hours & Payments */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/45 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#FF3D68]" />
              <span>{language === 'es' ? 'Atención' : 'Hours'}</span>
            </h4>
            <div className="space-y-1.5 text-xs text-white/65">
              <p>{STUDIO_CONTACT_INFO.hours[language].weekdays}</p>
              <p>{STUDIO_CONTACT_INFO.hours[language].saturday}</p>
              <p className="text-white/40 text-[11px]">{STUDIO_CONTACT_INFO.hours[language].sunday}</p>
              <p className="text-white/45 text-[11px] pt-1">
                {STUDIO_CONTACT_INFO.hours[language].note}
              </p>
            </div>

            <div className="pt-3 border-t border-white/[0.08]">
              <p className="text-[10px] uppercase tracking-[0.18em] text-white/40 font-semibold mb-1">
                {language === 'es' ? 'Métodos de pago' : 'Payment methods'}
              </p>
              <p className="text-xs text-white/60">
                {STUDIO_CONTACT_INFO.paymentMethods[language].join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>
            © {new Date().getFullYear()} YAVI MEDIA STUDIO · {t('footer.rights')}
          </p>
          <p className="text-center sm:text-right">
            {t('footer.madeIn')} · <span className="text-white/80 font-medium">{t('brand.founder')}</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
