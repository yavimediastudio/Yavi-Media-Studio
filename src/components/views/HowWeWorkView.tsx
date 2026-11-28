import React, { useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { updateDocumentHead } from '../../utils/seo';
import { SpotlightCard } from '../common/SpotlightCard';
import { ArrowRight, Clock, AlertTriangle, ShieldCheck } from 'lucide-react';

const SPECTRUM_ACCENTS = ['#00D2FF', '#1DE9B6', '#FFB800', '#FF6B2B', '#FF3D68', '#D946EF', '#8B5CF6'];

export const HowWeWorkView: React.FC = () => {
  const { language, setCurrentPage, t } = useLanguage();

  useEffect(() => {
    updateDocumentHead(t('seo.process.title'), t('seo.process.description'));
  }, [language, t]);

  const steps = [
    {
      num: '01',
      titleKey: 'process.step1.title',
      descKey: 'process.step1.desc',
      timeframe: language === 'es' ? 'Día 1' : 'Day 1',
    },
    {
      num: '02',
      titleKey: 'process.step2.title',
      descKey: 'process.step2.desc',
      timeframe: language === 'es' ? '12 - 24 horas' : '12 - 24 hours',
    },
    {
      num: '03',
      titleKey: 'process.step3.title',
      descKey: 'process.step3.desc',
      timeframe: language === 'es' ? 'Propuesta formal (15 días)' : 'Formal proposal (15 days)',
    },
    {
      num: '04',
      titleKey: 'process.step4.title',
      descKey: 'process.step4.desc',
      timeframe: language === 'es' ? 'Anticipo 50%' : '50% Advance deposit',
    },
    {
      num: '05',
      titleKey: 'process.step5.title',
      descKey: 'process.step5.desc',
      timeframe: language === 'es' ? 'Producción y diseño' : 'Production & design',
    },
    {
      num: '06',
      titleKey: 'process.step6.title',
      descKey: 'process.step6.desc',
      timeframe: language === 'es' ? '2 rondas de ajustes' : '2 revision rounds',
    },
    {
      num: '07',
      titleKey: 'process.step7.title',
      descKey: 'process.step7.desc',
      timeframe: language === 'es' ? 'Saldo 50% y entrega' : 'Final 50% & handoff',
    },
  ];

  return (
    <div className="w-full text-[#F5F5F3] bg-[#050507]">
      {/* Monumental Header */}
      <section className="grid-lines border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <p className="eyebrow mb-5">
            <span className="w-8 h-[2px] yavi-spectrum-line" aria-hidden="true" />
            <span>
              Yavi Media Studio · {language === 'es' ? 'Metodología & Flujo' : 'Methodology & Workflow'}
            </span>
          </p>
          <h1
            className="max-w-4xl font-display font-extrabold tracking-[-0.04em] leading-[0.98] text-[#F5F5F3]"
            style={{ fontSize: 'clamp(2.6rem, 5.8vw, 4.9rem)' }}
          >
            {t('process.header.title')}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/65 max-w-2xl leading-relaxed">
            {t('process.header.subtitle')}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* 7-Step Editorial Progression */}
        <div className="space-y-4 mb-20">
          {steps.map((step, idx) => {
            const accent = SPECTRUM_ACCENTS[idx % SPECTRUM_ACCENTS.length];
            return (
              <SpotlightCard
                key={step.num}
                className="p-6 sm:p-8 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="flex items-start gap-5 sm:gap-7 relative z-10">
                  <span
                    className="font-display text-3xl sm:text-4xl font-extrabold leading-none shrink-0 w-12 tabular-nums"
                    style={{ color: accent }}
                  >
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#F5F5F3]">
                      {t(step.titleKey)}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-white/60 leading-relaxed max-w-2xl">
                      {t(step.descKey)}
                    </p>
                  </div>
                </div>

                <div className="md:text-right shrink-0 relative z-10">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-white/70">
                    {step.timeframe}
                  </span>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Commercial Conditions Highlights */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#0C0C11] border border-white/[0.08] space-y-6 mb-16">
          <h3 className="text-xl sm:text-2xl font-bold text-[#F5F5F3]">
            {language === 'es'
              ? 'Puntos clave de nuestra relación comercial'
              : 'Key Pillars of Our Working Relationship'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 pt-2">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#00D2FF]">
                <Clock className="w-4 h-4" />
                <span>{language === 'es' ? 'Vigencia y Retrasos' : 'Validity & Pauses'}</span>
              </div>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                {language === 'es'
                  ? 'Las cotizaciones son válidas por 15 días calendario. Si el cliente demora más de cinco (5) días hábiles en entregar información o aprobaciones, el proyecto podrá pausarse y reprogramarse según disponibilidad.'
                  : 'Quotations are valid for 15 calendar days. If client feedback or materials are delayed beyond 5 business days, the project may be paused and rescheduled according to studio availability.'}
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#FFB800]">
                <AlertTriangle className="w-4 h-4" />
                <span>{language === 'es' ? 'Urgencias (+30%)' : 'Rush Projects (+30%)'}</span>
              </div>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                {language === 'es'
                  ? 'Los requerimientos con plazos express o urgentes contemplan un recargo del 30% sobre la tarifa base, sujeto a disponibilidad de agenda del estudio y aprobación previa por escrito.'
                  : 'Projects requiring express or rush turnaround incur a 30% surcharge on base fees, strictly subject to agenda availability and written agreement.'}
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#FF3D68]">
                <ShieldCheck className="w-4 h-4" />
                <span>{language === 'es' ? 'Garantía oficial' : 'Official Warranty'}</span>
              </div>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                {language === 'es'
                  ? 'Dispones de cinco (5) días hábiles posteriores a la entrega final para subsanar errores técnicos atribuibles al estudio sobre el alcance acordado.'
                  : 'You have five (5) business days post-delivery to request corrections for technical errors attributable to the studio regarding the agreed scope.'}
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center max-w-xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F3]">
            {language === 'es' ? '¿Listo para dar el primer paso?' : 'Ready to take the first step?'}
          </h3>
          <p className="mt-2 text-sm text-white/60">
            {language === 'es'
              ? 'Hablemos de tus necesidades y diseñemos la propuesta ideal para tu marca.'
              : 'Let us talk about your requirements and tailor the ideal solution for your brand.'}
          </p>
          <div className="mt-7 flex justify-center">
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
    </div>
  );
};
