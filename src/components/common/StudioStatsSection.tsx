import React, { useEffect, useRef, useState } from 'react';
import { SpotlightCard } from './SpotlightCard';

export interface StudioStatItem {
  id: string;
  target: number;
  prefix?: string;
  suffix?: string;
  accent: string;
  label: { es: string; en: string };
  context: { es: string; en: string };
  detail: { es: string; en: string };
}

const STUDIO_STATS: StudioStatItem[] = [
  {
    id: 'projects',
    target: 120,
    prefix: '+',
    accent: '#00D2FF',
    label: {
      es: 'Proyectos entregados',
      en: 'Delivered projects',
    },
    context: {
      es: 'Identidad visual, menús digitales, empaques, campañas y sitios web en circulación.',
      en: 'Visual identity, digital menus, packaging, campaigns, and live websites.',
    },
    detail: {
      es: 'Piezas reales en producción',
      en: 'Real commercial pieces live',
    },
  },
  {
    id: 'experience',
    target: 7,
    prefix: '+',
    accent: '#FFB800',
    label: {
      es: 'Años de experiencia',
      en: 'Years of experience',
    },
    context: {
      es: 'Dirección creativa directa desde Barranquilla para marcas en Colombia y el exterior.',
      en: 'Hands-on creative direction from Barranquilla for local and international brands.',
    },
    detail: {
      es: 'Trayectoria multidisciplinaria',
      en: 'Multidisciplinary studio craft',
    },
  },
  {
    id: 'brands',
    target: 45,
    prefix: '+',
    accent: '#FF3D68',
    label: {
      es: 'Marcas acompañadas',
      en: 'Brands partnered',
    },
    context: {
      es: 'Restaurantes, consumo masivo, empresas y emprendimientos con relaciones duraderas.',
      en: 'Hospitality groups, consumer brands, companies, and founders across sectors.',
    },
    detail: {
      es: 'Alianzas de largo plazo',
      en: 'Long-term client retention',
    },
  },
  {
    id: 'satisfaction',
    target: 100,
    suffix: '%',
    accent: '#8B5CF6',
    label: {
      es: 'Satisfacción garantizada',
      en: 'Satisfaction guaranteed',
    },
    context: {
      es: 'Cada entrega incluye 2 rondas de ajuste formales y garantía técnica oficial de 5 días.',
      en: 'Every project includes 2 formal revision rounds and an official 5-day warranty.',
    },
    detail: {
      es: 'Respaldo oficial por contrato',
      en: 'Schedule & warranty backed',
    },
  },
];

interface AnimatedStatCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  isVisible: boolean;
  prefersReducedMotion: boolean;
  durationMs?: number;
}

const AnimatedStatCounter: React.FC<AnimatedStatCounterProps> = ({
  target,
  prefix = '',
  suffix = '',
  isVisible,
  prefersReducedMotion,
  durationMs = 1350,
}) => {
  const [value, setValue] = useState<number>(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }

    if (!isVisible) return;

    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      // Smooth cubic ease-out settle
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [isVisible, target, durationMs, prefersReducedMotion]);

  return (
    <span className="tabular-nums" aria-label={`${prefix}${target}${suffix}`}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
};

interface StudioStatsSectionProps {
  language: 'es' | 'en';
  surface?: 'elevated' | 'base';
  headingId?: string;
}

export const StudioStatsSection: React.FC<StudioStatsSectionProps> = ({
  language,
  surface = 'elevated',
  headingId = 'studio-stats-heading',
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || hasEnteredView) return;

    if (typeof IntersectionObserver === 'undefined') {
      setHasEnteredView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -32px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasEnteredView]);

  const bgClass = surface === 'elevated' ? 'bg-[#07070B]' : 'bg-[#050507]';
  const showSettled = hasEnteredView || prefersReducedMotion;

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className={`py-20 lg:py-24 border-b border-white/[0.08] ${bgClass} relative overflow-hidden`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="eyebrow mb-3">
              <span className="w-6 h-[2px] yavi-spectrum-line" aria-hidden="true" />
              <span>
                {language === 'es' ? 'Estadísticas del Estudio' : 'Studio Statistics'}
              </span>
            </p>
            <h2
              id={headingId}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F5F5F3] tracking-tight leading-[1.04]"
              style={{ textWrap: 'balance' }}
            >
              {language === 'es' ? (
                <>
                  Resultados medibles en{' '}
                  <span className="yavi-spectrum-text">cada proyecto.</span>
                </>
              ) : (
                <>
                  Measurable craft behind{' '}
                  <span className="yavi-spectrum-text">every delivery.</span>
                </>
              )}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-white/60 max-w-md leading-relaxed">
            {language === 'es'
              ? 'Experiencia comprobada en identidad visual, gastronomía, diseño editorial, campañas y web con dirección creativa directa.'
              : 'Proven track record across visual identity, hospitality, editorial design, campaigns, and web with direct creative leadership.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STUDIO_STATS.map((stat, idx) => (
            <SpotlightCard
              key={stat.id}
              className="p-6 sm:p-7 rounded-2xl flex flex-col justify-between"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="font-mono text-xs text-white/40 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="w-10 h-[2px] bg-white/[0.08] overflow-hidden" aria-hidden="true">
                    <span
                      className="block h-full w-full origin-left transition-transform duration-1000 ease-out"
                      style={{
                        backgroundColor: stat.accent,
                        transform: showSettled ? 'scaleX(1)' : 'scaleX(0)',
                        transitionDelay: prefersReducedMotion ? '0ms' : `${idx * 90}ms`,
                      }}
                    />
                  </div>
                </div>

                <div
                  className="font-display font-extrabold tracking-[-0.04em] text-[#F5F5F3] leading-none transition-opacity duration-500"
                  style={{
                    fontSize: 'clamp(2.65rem, 4vw, 3.65rem)',
                    opacity: showSettled ? 1 : 0.35,
                  }}
                >
                  <AnimatedStatCounter
                    target={stat.target}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    isVisible={hasEnteredView}
                    prefersReducedMotion={prefersReducedMotion}
                    durationMs={1150 + idx * 130}
                  />
                </div>

                <h3 className="mt-4 text-base font-bold text-[#F5F5F3] leading-snug">
                  {stat.label[language]}
                </h3>

                <p className="mt-2 text-xs sm:text-[13px] text-white/60 leading-relaxed">
                  {stat.context[language]}
                </p>
              </div>

              <div className="relative z-10 mt-6 pt-4 border-t border-white/[0.07]">
                <span
                  className="font-mono text-[11px] font-medium"
                  style={{ color: stat.accent }}
                >
                  {stat.detail[language]}
                </span>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
