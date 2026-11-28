import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { updateDocumentHead } from '../../utils/seo';
import { SERVICES_DATA } from '../../data/servicesData';
import { QuoteCalculator } from '../tools/QuoteCalculator';
import { BrochureSection } from '../common/BrochureSection';
import { SpotlightCard } from '../common/SpotlightCard';
import { Check, X, ArrowUpRight, AlertCircle, Info } from 'lucide-react';

const SPECTRUM_ACCENTS = ['#00D2FF', '#FFB800', '#FF3D68', '#8B5CF6'];

export const ServicesView: React.FC = () => {
  const { language, setCurrentPage, t } = useLanguage();

  useEffect(() => {
    updateDocumentHead(t('seo.services.title'), t('seo.services.description'));
  }, [language, t]);

  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', labelKey: 'services.filter.all' },
    { id: 'graphic_design', labelKey: 'services.filter.graphic' },
    { id: 'social_media', labelKey: 'services.filter.social' },
    { id: 'visual_identity', labelKey: 'services.filter.branding' },
    { id: 'web_design', labelKey: 'services.filter.web' },
    { id: 'web_maintenance', labelKey: 'services.filter.maintenance' },
    { id: 'audiovisual', labelKey: 'services.filter.audiovisual' },
  ];

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((s) => s.category === activeCategory);

  const handleSelectServiceForQuote = (serviceName: string) => {
    sessionStorage.setItem('yavi_quote_ref', serviceName);
    setCurrentPage('contact');
  };

  return (
    <div className="w-full text-[#F5F5F3] bg-[#050507]">
      {/* Monumental Header */}
      <section className="grid-lines border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <p className="eyebrow mb-5">
            <span className="w-8 h-[2px] yavi-spectrum-line" aria-hidden="true" />
            <span>
              Yavi Media Studio · {language === 'es' ? 'Tarifas Oficiales 2026' : 'Official 2026 Rates'}
            </span>
          </p>
          <h1
            className="max-w-4xl font-display font-extrabold tracking-[-0.04em] leading-[0.98] text-[#F5F5F3]"
            style={{ fontSize: 'clamp(2.6rem, 5.8vw, 4.9rem)' }}
          >
            {t('services.header.title')}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/65 max-w-2xl leading-relaxed">
            {t('services.header.subtitle')}
          </p>
          <div className="mt-6 inline-flex items-center gap-2 text-xs text-[#00D2FF] font-mono">
            <Info className="w-4 h-4 shrink-0" />
            <span>{t('services.note.currency')}</span>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* Official Services Brochure Download */}
        <BrochureSection variant="compact" />

        {/* Interactive Live Budget Calculator */}
        <div className="mb-16">
          <QuoteCalculator
            onApplySelectionToForm={(ids) => {
              sessionStorage.setItem('yavi_selected_services', JSON.stringify(ids));
            }}
          />
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-5 mb-12 no-scrollbar border-b border-white/[0.08]">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] rounded-full whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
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

        {/* Services Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredServices.map((service, idx) => {
            const accent = SPECTRUM_ACCENTS[idx % SPECTRUM_ACCENTS.length];
            return (
              <SpotlightCard
                key={service.id}
                className={`flex flex-col justify-between p-7 rounded-2xl ${
                  service.popular ? 'yavi-spectrum-border' : ''
                }`}
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className="text-[11px] font-mono font-bold uppercase tracking-[0.16em]"
                      style={{ color: accent }}
                    >
                      {String(idx + 1).padStart(2, '0')} · {service.category.replace('_', ' ')}
                    </span>
                    {service.popular && (
                      <span className="text-[10px] font-mono uppercase font-bold tracking-[0.16em] text-[#050507] bg-[#F5F5F3] px-2.5 py-0.5 rounded-full">
                        {t('services.card.popular')}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-[#F5F5F3] mb-2 leading-snug">
                    {service.name[language]}
                  </h3>

                  <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-6">
                    {service.shortDescription[language]}
                  </p>

                  {/* Included */}
                  <div className="space-y-2.5 mb-5 pt-4 border-t border-white/[0.07]">
                    <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/40 block">
                      {t('services.card.includes')}
                    </span>
                    <ul className="space-y-2 text-xs text-white/80">
                      {service.includes[language].map((inc, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: accent }} />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Excluded */}
                  {service.notIncludes && (
                    <div className="space-y-2 mb-5 pt-4 border-t border-white/[0.07]">
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/40 block">
                        {t('services.card.notIncludes')}
                      </span>
                      <ul className="space-y-1.5 text-xs text-white/50">
                        {service.notIncludes[language].map((notInc, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <X className="w-3.5 h-3.5 text-white/30 shrink-0 mt-0.5" />
                            <span>{notInc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Conditions */}
                  {service.conditions && (
                    <div className="space-y-1.5 mb-5 pt-3 border-t border-white/[0.07] text-[11px] text-white/55 bg-white/[0.02] p-3.5 rounded-xl">
                      <span className="font-semibold text-white/75 block">
                        {t('services.card.conditions')}
                      </span>
                      {service.conditions[language].map((cond, i) => (
                        <p key={i}>• {cond}</p>
                      ))}
                    </div>
                  )}
                </div>

                {/* Price & Action */}
                <div className="pt-6 border-t border-white/[0.09] mt-6 relative z-10">
                  <div className="mb-5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F3] tabular-nums">
                        {service.formattedPrice[language]}
                      </span>
                      {service.unit && (
                        <span className="text-xs text-white/50">{service.unit[language]}</span>
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-white/40 block mt-0.5">
                      {language === 'es' ? 'Pesos colombianos (COP)' : 'Colombian Pesos (COP)'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectServiceForQuote(service.name[language])}
                    className="w-full py-3.5 px-5 rounded-full bg-[#F5F5F3] text-[#050507] hover:bg-white text-xs font-bold uppercase tracking-[0.14em] transition-transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer group"
                  >
                    <span>{t('services.card.quote')}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* External costs transparency note */}
        <div className="mt-16 p-7 sm:p-9 rounded-2xl bg-[#0C0C11] border border-white/[0.08] text-xs sm:text-sm text-white/60 space-y-3">
          <div className="flex items-center gap-2.5 font-display font-bold uppercase tracking-[0.14em] text-[#F5F5F3] text-sm">
            <AlertCircle className="w-4 h-4 text-[#FFB800]" />
            <span>
              {language === 'es'
                ? 'Transparencia de costos externos'
                : 'Third-Party Cost Transparency'}
            </span>
          </div>
          <p className="leading-relaxed">
            {language === 'es'
              ? 'En Yavi Media Studio valoramos la honestidad comercial absoluta: los costos de registro de dominio (.com, .co), suscripción a plataformas externas (Lovable, alojamiento web o correos corporativos) y herramientas de terceros no están incluidos automáticamente en las tarifas de diseño y son cubiertos directamente por el cliente.'
              : 'At Yavi Media Studio we uphold complete commercial honesty: domain registration fees (.com, .co), third-party platform subscriptions (Lovable, web hosting, or business email suites) are external fees not bundled into base design rates and are handled directly by the client.'}
          </p>
          <p className="leading-relaxed">
            {language === 'es'
              ? 'Todos los proyectos incluyen dos (2) rondas de ajustes sobre el alcance original aprobado. Los archivos editables y fuentes abiertas no se incluyen en los paquetes estándar y se cotizan por separado por escrito.'
              : 'All standard projects include two (2) revision rounds on the approved scope. Editable source files and raw fonts are not included in standard deliverables and are quoted separately upon written agreement.'}
          </p>
        </div>
      </div>
    </div>
  );
};
