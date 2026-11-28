import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { updateDocumentHead } from '../../utils/seo';
import { FAQ_DATA, STUDIO_CONTACT_INFO } from '../../data/faqData';
import { ChevronDown, Mail, Clock, CreditCard, ArrowRight } from 'lucide-react';

export const FaqView: React.FC = () => {
  const { language, setCurrentPage, t } = useLanguage();

  useEffect(() => {
    updateDocumentHead(t('seo.faq.title'), t('seo.faq.description'));
  }, [language, t]);

  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    'faq-contracting': true,
    'faq-payments': true,
  });

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="w-full text-[#F5F5F3] bg-[#050507]">
      {/* Monumental Header */}
      <section className="grid-lines border-b border-white/[0.08]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <p className="eyebrow mb-5">
            <span className="w-8 h-[2px] yavi-spectrum-line" aria-hidden="true" />
            <span>{language === 'es' ? 'Resolución de Dudas' : 'Inquiries & FAQ'}</span>
          </p>
          <h1
            className="max-w-3xl font-display font-extrabold tracking-[-0.04em] leading-[0.98] text-[#F5F5F3]"
            style={{ fontSize: 'clamp(2.5rem, 5.4vw, 4.5rem)' }}
          >
            {t('faq.header.title')}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/65 max-w-2xl leading-relaxed">
            {t('faq.header.subtitle')}
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* Operating Hours & Payment Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          <div className="p-6 rounded-2xl bg-[#0C0C11] border border-white/[0.09] flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#00D2FF] shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div className="space-y-1 text-xs">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                {language === 'es' ? 'Horario de atención oficial' : 'Official Operating Hours'}
              </h3>
              <p className="text-white/80">{STUDIO_CONTACT_INFO.hours[language].weekdays}</p>
              <p className="text-white/80">{STUDIO_CONTACT_INFO.hours[language].saturday}</p>
              <p className="text-white/45 text-[11px]">{STUDIO_CONTACT_INFO.hours[language].sunday}</p>
              <p className="text-[#00D2FF] text-[11px] pt-1">
                {STUDIO_CONTACT_INFO.hours[language].note}
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#0C0C11] border border-white/[0.09] flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#FFB800] shrink-0">
              <CreditCard className="w-5 h-5" />
            </div>
            <div className="space-y-1 text-xs">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                {language === 'es' ? 'Canales de pago autorizados' : 'Authorized Payment Channels'}
              </h3>
              <p className="text-white/80">
                {STUDIO_CONTACT_INFO.paymentMethods[language].join(' · ')}
              </p>
              <p className="text-white/45 text-[11px] pt-1">
                {language === 'es'
                  ? 'Anticipo del 50% para iniciar; 50% restante antes de la entrega final de entregables.'
                  : '50% deposit to commence; 50% balance before final master deliverables.'}
              </p>
            </div>
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-3 mb-16">
          {FAQ_DATA.map((item) => {
            const isOpen = !!openItems[item.id];
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-white/[0.09] bg-[#0C0C11] overflow-hidden transition-colors hover:border-white/20"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-[#F5F5F3]">
                    {item.question[language]}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center shrink-0 text-white/70 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#00D2FF]' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 sm:pb-6 pt-2 text-xs sm:text-sm text-white/65 leading-relaxed border-t border-white/[0.06]">
                    {item.answer[language]}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#0C0C11] yavi-spectrum-border text-center space-y-4">
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#F5F5F3]">{t('faq.needMore')}</h3>
          <p className="text-xs sm:text-sm text-white/60 max-w-md mx-auto">
            {language === 'es'
              ? 'Escríbenos directamente y te responderemos con claridad en menos de 24 horas hábiles.'
              : 'Write to us directly and we will respond with clarity within 24 business hours.'}
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href={`mailto:${STUDIO_CONTACT_INFO.email}`} className="btn-ghost text-xs py-3 px-6">
              <Mail className="w-4 h-4 text-[#00D2FF]" />
              <span>{STUDIO_CONTACT_INFO.email}</span>
            </a>
            <button
              type="button"
              onClick={() => setCurrentPage('contact')}
              className="btn-primary text-xs py-3 px-6 group"
            >
              <span>{t('nav.contact')}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
