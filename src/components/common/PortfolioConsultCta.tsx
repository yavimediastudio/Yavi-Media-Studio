import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CalendarCheck } from 'lucide-react';

interface PortfolioConsultCtaProps {
  language: 'es' | 'en';
  onBookConsultation: () => void;
}

export const PortfolioConsultCta: React.FC<PortfolioConsultCtaProps> = ({
  language,
  onBookConsultation,
}) => {
  return (
    <section
      aria-labelledby="portfolio-cta-heading"
      className="border-t border-white/[0.08] bg-[#050507] py-20 sm:py-24 lg:py-32 relative overflow-hidden"
    >
      <div className="container-site relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/[0.12] bg-[#09090E]"
        >
          {/* Razor-thin top Yavi chromatic signature line */}
          <div className="h-[2px] w-full yavi-spectrum-line" aria-hidden="true" />

          {/* Architectural hairline grid & restrained studio aura */}
          <div
            className="grid-lines absolute inset-0 pointer-events-none opacity-55"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-32 -right-24 w-[460px] h-[460px] rounded-full opacity-25 blur-[110px]"
            style={{
              background:
                'radial-gradient(circle, rgba(0,210,255,0.45) 0%, rgba(255,61,104,0.35) 48%, rgba(9,9,14,0) 74%)',
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-36 -left-24 w-[380px] h-[380px] rounded-full opacity-18 blur-[110px]"
            style={{
              background:
                'radial-gradient(circle, rgba(255,184,0,0.4) 0%, rgba(139,92,246,0.28) 52%, rgba(9,9,14,0) 76%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
            {/* Clean Unboxed Editorial Kicker */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-white/55 mb-7">
              <span className="inline-block w-8 h-[2px] yavi-spectrum-line" aria-hidden="true" />
              <span className="text-white/90 font-semibold">
                {language === 'es' ? 'Consultoría creativa' : 'Creative consultation'}
              </span>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <span>Yavi Media Studio</span>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <span>{language === 'es' ? 'Barranquilla & Remoto' : 'Barranquilla & Remote'}</span>
            </div>

            {/* Monumental Display Headline */}
            <h2
              id="portfolio-cta-heading"
              className="font-display font-extrabold tracking-[-0.045em] text-[#F5F5F3] leading-[0.94] max-w-5xl"
              style={{
                fontSize: 'clamp(2.5rem, 6.2vw, 5.35rem)',
                textWrap: 'balance',
              }}
            >
              {language === 'es' ? (
                <>
                  Hagamos que tu marca sea{' '}
                  <span className="yavi-spectrum-text">imposible de ignorar.</span>
                </>
              ) : (
                <>
                  Let’s make your brand{' '}
                  <span className="yavi-spectrum-text">impossible to ignore.</span>
                </>
              )}
            </h2>

            {/* Asymmetric Conversion Row */}
            <div className="mt-10 lg:mt-14 pt-8 border-t border-white/[0.1] grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7">
                <p className="text-base sm:text-lg text-white/70 leading-relaxed max-w-2xl">
                  {language === 'es'
                    ? 'Cuéntanos qué quieres construir. Evaluamos el estado actual de tu marca, definimos el alcance ideal y te entregamos una ruta clara con tiempos y presupuesto en COP.'
                    : 'Tell us what you want to build. We review your current brand positioning, define the right deliverables, and provide a clear roadmap with timelines and COP rates.'}
                </p>

                {/* Clean Unboxed Value Metadata */}
                <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-mono text-white/50">
                  <span className="text-white/80">
                    {language === 'es' ? 'Diagnóstico directo' : 'Direct diagnosis'}
                  </span>
                  <span className="text-white/25" aria-hidden="true">
                    ·
                  </span>
                  <span>
                    {language === 'es' ? '2 rondas de ajuste incluidas' : '2 revision rounds included'}
                  </span>
                  <span className="text-white/25" aria-hidden="true">
                    ·
                  </span>
                  <span>
                    {language === 'es' ? 'Garantía técnica de 5 días' : '5-day technical warranty'}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start lg:items-end justify-end gap-4">
                <button
                  type="button"
                  onClick={onBookConsultation}
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#F5F5F3] hover:bg-white text-[#050507] px-8 py-4 text-sm font-extrabold tracking-tight transition-all duration-200 hover:-translate-y-0.5 shadow-[0_12px_40px_rgba(245,245,243,0.16)] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D2FF]"
                >
                  <CalendarCheck className="w-4 h-4 shrink-0" />
                  <span>
                    {language === 'es' ? 'Agendar consultoría' : 'Book a consultation'}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-[#050507] text-[#F5F5F3] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
