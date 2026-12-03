import React, { useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { updateDocumentHead } from '../../utils/seo';
import { SpotlightCard } from '../common/SpotlightCard';
import { StudioStatsSection } from '../common/StudioStatsSection';
import { MapPin, User, Users, Compass, ArrowRight } from 'lucide-react';

export const AboutView: React.FC = () => {
  const { language, setCurrentPage, t } = useLanguage();

  useEffect(() => {
    updateDocumentHead(t('seo.about.title'), t('seo.about.description'));
  }, [language, t]);

  return (
    <div className="w-full text-[#F5F5F3] bg-[#050507]">
      {/* Monumental Header */}
      <section className="grid-lines border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <p className="eyebrow mb-5">
            <span className="w-8 h-[2px] yavi-spectrum-line" aria-hidden="true" />
            <span>
              Yavi Media Studio · {language === 'es' ? 'Identidad & Enfoque' : 'Identity & Approach'}
            </span>
          </p>
          <h1
            className="max-w-4xl font-display font-extrabold tracking-[-0.04em] leading-[0.98] text-[#F5F5F3]"
            style={{ fontSize: 'clamp(2.6rem, 5.8vw, 4.9rem)' }}
          >
            {t('about.header.title')}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/65 max-w-2xl leading-relaxed">
            {t('about.header.subtitle')}
          </p>
        </div>
      </section>

      <section className="border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          {/* Founder & Core Philosophy */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F5F5F3]">
              {t('about.story.title')}
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-white/65 leading-relaxed">
              <p>{t('about.story.p1')}</p>
              <p>{t('about.story.p2')}</p>
            </div>

            <div className="pt-5 space-y-3 border-t border-white/[0.08]">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-white/80">
                <User className="w-4 h-4 text-[#00D2FF] shrink-0" />
                <span>
                  <strong className="text-white">
                    {language === 'es'
                      ? 'Fundador y Dirección Creativa:'
                      : 'Founder & Creative Direction:'}
                  </strong>{' '}
                  Javier Escobar
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-white/80">
                <MapPin className="w-4 h-4 text-[#FFB800] shrink-0" />
                <span>
                  <strong className="text-white">{language === 'es' ? 'Sede:' : 'Headquarters:'}</strong>{' '}
                  Barranquilla, Atlántico, Colombia
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-white/80">
                <Compass className="w-4 h-4 text-[#FF3D68] shrink-0" />
                <span>
                  <strong className="text-white">
                    {language === 'es' ? 'Mercado de atención:' : 'Market reach:'}
                  </strong>{' '}
                  {language === 'es'
                    ? 'Colombia e internacional (servicios digitales remotos; producción presencial en Barranquilla)'
                    : 'Colombia and international (remote digital services; on-location production in Barranquilla)'}
                </span>
              </div>
            </div>
          </div>

          <SpotlightCard className="lg:col-span-5 yavi-spectrum-border p-8 rounded-3xl">
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/12 flex items-center justify-center text-[#00D2FF] mb-6">
                <Users className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-[#F5F5F3] mb-3">{t('about.model.title')}</h3>

              <div className="space-y-3 text-xs sm:text-sm text-white/65 leading-relaxed">
                <p>{t('about.model.p1')}</p>
                <p>{t('about.model.p2')}</p>
              </div>

              <div className="mt-7 pt-6 border-t border-white/[0.08] text-[11px] font-mono text-[#00D2FF] uppercase tracking-wider">
                {language === 'es'
                  ? 'Estructura ligera · Trato directo · Criterio visual'
                  : 'Lightweight structure · Direct founder access · Visual craft'}
              </div>
            </div>
          </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Studio Statistics with Viewport-Triggered Animated Counters */}
      <StudioStatsSection language={language} surface="elevated" headingId="about-studio-stats" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-24">
        {/* Studio Values */}
        <div className="py-20 border-b border-white/[0.08]">
          <div className="max-w-2xl mb-12">
            <p className="eyebrow mb-3">
              <span className="w-6 h-[2px] yavi-spectrum-line" aria-hidden="true" />
              <span>{language === 'es' ? 'Principios rectores' : 'Guiding Principles'}</span>
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F5F5F3]">
              {language === 'es' ? 'Cómo entendemos el diseño' : 'How We Understand Design'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                title: t('about.values.v1.title'),
                desc: t('about.values.v1.desc'),
                color: '#00D2FF',
              },
              {
                num: '02',
                title: t('about.values.v2.title'),
                desc: t('about.values.v2.desc'),
                color: '#FFB800',
              },
              {
                num: '03',
                title: t('about.values.v3.title'),
                desc: t('about.values.v3.desc'),
                color: '#FF3D68',
              },
            ].map((val) => (
              <SpotlightCard key={val.num} className="p-7 rounded-2xl">
                <div
                  className="w-10 h-[2px] mb-5"
                  style={{ backgroundColor: val.color }}
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-white/40 block mb-2">{val.num}</span>
                <h3 className="text-lg font-bold text-[#F5F5F3] mb-2.5">{val.title}</h3>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed">{val.desc}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Direct CTA */}
        <div className="pt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-[#F5F5F3]">
              {language === 'es'
                ? '¿Quieres trabajar directamente con nosotros?'
                : 'Ready to work directly with us?'}
            </h3>
            <p className="text-xs sm:text-sm text-white/60 mt-1">
              {language === 'es'
                ? 'Cotizaciones claras en COP y respuesta en menos de 24 horas hábiles.'
                : 'Transparent quotes in COP and turnaround within 24 business hours.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCurrentPage('contact')}
            className="btn-primary group"
          >
            <span>{t('nav.startProject')}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
};
