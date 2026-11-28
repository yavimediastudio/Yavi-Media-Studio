import React, { useEffect, useRef, useState } from 'react';
import { SpotlightCard } from '../common/SpotlightCard';

interface StatMetric {
  id: string;
  target: number;
  prefix?: string;
  suffix?: string;
  accent: string;
  label: { es: string; en: string };
  context: { es: string; en: string };
  detail: { es: string; en: string };
}

const STUDIO_METRICS: StatMetric[] = [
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
      es: 'Identidad visual, menús digitales, empaques, campañas y web',
      en: 'Visual identity, digital menus, packaging, campaigns & web',
    },
    detail: {
      es: 'Piezas reales en circulación',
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
      es: 'Dirección creativa directa en Barranquilla y clientes remotos',
      en: 'Hands-on art direction in Barranquilla & international remote',
    },
    detail: {
      es: 'Trayectoria multidisciplinaria',
      en: 'Multidisciplinary craft',
    },
  },
  {
    id: 'clients',
    target: 45,
    prefix: '+',
    accent: '#FF3D68',
    label: {
      es: 'Clientes satisfechos',
      en: 'Satisfied clients',
    },
    context: {
      es: 'Restaurantes, marcas de consumo, empresas y emprendimientos',
      en: 'Restaurants, consumer brands, companies & founders',
    },
    detail: {
      es: 'Relaciones de largo plazo',
      en: 'Long-term partnerships',
    },
  },
  {
    id: 'satisfaction',
    target: 98,
    suffix: '%',
    accent: '#8B5CF6',
    label: {
      es: 'Aprobación y cumplimiento',
      en: 'On-time approval rate',
    },
    context: {
      es: 'Respaldado por 2 rondas de ajuste y garantía técnica de 5 días',
      en: 'Backed by 2 revision rounds and an official 5-day warranty',
    },
    detail: {
      es: 'Entregas bajo cronograma',
      en: 'Schedule-backed delivery',
    },
  },
];

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  shouldAnimate: boolean;
  prefersReducedMotion: boolean;
  durationMs?: number;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  prefix = '',
  suffix = '',
  shouldAnimate,
  prefersReducedMotion,
  durationMs = 1400,
}) => {
  const [displayValue, setDisplayValue] = useState<number>(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    if (!shouldAnimate) return;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Cubic ease-out for authoritative settle
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(target);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [shouldAnimate, target, durationMs, prefersReducedMotion]);

  return (
    <span
      className="tabular-nums"
      aria-label={`${prefix}${target}${suffix}`}
    >
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
};

interface RelevantStatsSectionProps {
  language: 'es' | 'en';
}

export const RelevantStatsSection: React.FC<RelevantStatsSectionProps> = ({ language }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasEnteredView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasEnteredView]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="relevant-stats-heading"
      className="py-20 lg:py-24 border-b border-white/[0.08] bg-[#07070B] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="eyebrow mb-3">
              <span className="w-6 h-[2px] yavi-spectrum-line" aria-hidden="true" />
              <span>{language === 'es' ? 'Datos Relevantes' : 'Key Figures'}</span>
            </p>
            <h2
              id="relevant-stats-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F5F5F3] tracking-tight leading-[1.04]"
              style={{ textWrap: 'balance' }}
            >
              {language === 'es' ? (
                <>
                  Cifras que respaldan{' '}
                  <span className="yavi-spectrum-text">cada entrega.</span>
                </>
              ) : (
                <>
                  Numbers behind{' '}
                  <span className="yavi-spectrum-text">every delivery.</span>
                </>
              )}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-white/60 max-w-md leading-relaxed">
            {language === 'es'
              ? 'Experiencia comprobada en gastronomía, consumo masivo, marcas corporativas y proyectos digitales con dirección creativa directa.'
              : 'Proven track record across hospitality, consumer brands, corporate identities, and digital platforms with direct creative leadership.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STUDIO_METRICS.map((metric, idx) => (
            <SpotlightCard
              key={metric.id}
              className="p-6 sm:p-7 rounded-2xl flex flex-col justify-between"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="font-mono text-xs text-white/35 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    className="w-8 h-[2px] shrink-0"
                    style={{ backgroundColor: metric.accent }}
                    aria-hidden="true"
                  />
                </div>

                <div
                  className="font-display font-extrabold tracking-[-0.04em] text-[#F5F5F3] leading-none"
                  style={{ fontSize: 'clamp(2.6rem, 4vw, 3.6rem)' }}
                >
                  <AnimatedCounter
                    target={metric.target}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                    shouldAnimate={hasEnteredView}
                    prefersReducedMotion={prefersReducedMotion}
                    durationMs={1250 + idx * 140}
                  />
                </div>

                <h3 className="mt-4 text-base font-bold text-[#F5F5F3] leading-snug">
                  {metric.label[language]}
                </h3>

                <p className="mt-2 text-xs sm:text-[13px] text-white/60 leading-relaxed">
                  {metric.context[language]}
                </p>
              </div>

              <div className="relative z-10 mt-6 pt-4 border-t border-white/[0.07]">
                <span
                  className="font-mono text-[11px] font-medium"
                  style={{ color: metric.accent }}
                >
                  {metric.detail[language]}
                </span>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
