import React, { useMemo } from 'react';
import { PortfolioCategory, PortfolioItem } from '../../types';
import { ArrowUpRight, RotateCcw } from 'lucide-react';

export interface CategoryFilterOption {
  id: PortfolioCategory;
  label: { es: string; en: string };
}

export const PORTFOLIO_CATEGORY_OPTIONS: CategoryFilterOption[] = [
  { id: 'all', label: { es: 'Todos', en: 'All' } },
  { id: 'visual_identity', label: { es: 'Branding', en: 'Branding' } },
  { id: 'graphic_design', label: { es: 'Diseño Gráfico', en: 'Graphic Design' } },
  { id: 'illustration', label: { es: 'Ilustración', en: 'Illustration' } },
  { id: 'social_media', label: { es: 'Redes Sociales', en: 'Social Media' } },
  { id: 'web_design', label: { es: 'Web', en: 'Web' } },
  { id: 'audiovisual', label: { es: 'Audiovisual', en: 'Audiovisual' } },
];

interface PortfolioCategoryFilterProps {
  activeCategory: PortfolioCategory;
  onSelectCategory: (category: PortfolioCategory) => void;
  projects: PortfolioItem[];
  language: 'es' | 'en';
  className?: string;
}

export const PortfolioCategoryFilter: React.FC<PortfolioCategoryFilterProps> = ({
  activeCategory,
  onSelectCategory,
  projects,
  language,
  className = '',
}) => {
  const counts = useMemo(() => {
    const map: Record<PortfolioCategory, number> = {
      all: projects.length,
      visual_identity: 0,
      graphic_design: 0,
      social_media: 0,
      web_design: 0,
      illustration: 0,
      audiovisual: 0,
    };
    for (const item of projects) {
      map[item.category] = (map[item.category] ?? 0) + 1;
    }
    return map;
  }, [projects]);

  return (
    <div
      className={`flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar ${className}`}
      role="tablist"
      aria-label={language === 'es' ? 'Filtrar proyectos por categoría' : 'Filter projects by category'}
    >
      {PORTFOLIO_CATEGORY_OPTIONS.map((option) => {
        const isActive = activeCategory === option.id;
        const count = counts[option.id];

        return (
          <button
            key={option.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(option.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D2FF] ${
              isActive
                ? 'bg-[#F5F5F3] text-[#050507]'
                : 'bg-white/[0.04] border border-white/[0.1] text-white/75 hover:text-white hover:border-white/25'
            }`}
          >
            <span>{option.label[language]}</span>
            <span
              className={`font-mono text-[11px] tabular-nums ${
                isActive ? 'text-[#050507]/60' : 'text-white/40'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};

interface PortfolioEmptyCategoryCardProps {
  category: PortfolioCategory;
  language: 'es' | 'en';
  onReset: () => void;
  onRequestSamples: (categoryLabel: string) => void;
}

export const PortfolioEmptyCategoryCard: React.FC<PortfolioEmptyCategoryCardProps> = ({
  category,
  language,
  onReset,
  onRequestSamples,
}) => {
  const option = PORTFOLIO_CATEGORY_OPTIONS.find((o) => o.id === category);
  const categoryName = option ? option.label[language] : '';

  return (
    <div className="rounded-2xl border border-white/[0.1] bg-[#0B0B10] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div className="max-w-xl">
        <p className="text-xs font-mono text-[#00D2FF] mb-2">
          {language === 'es' ? 'Muestras bajo solicitud' : 'Samples available on request'}
        </p>
        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F5F3]">
          {language === 'es'
            ? `¿Buscas un proyecto de ${categoryName}?`
            : `Looking for a ${categoryName} project?`}
        </h3>
        <p className="mt-2 text-sm text-white/60 leading-relaxed">
          {language === 'es'
            ? `Estamos actualizando nuestra galería pública de ${categoryName}. Escríbenos para compartirte casos privados recientes y cotizar tu proyecto.`
            : `We are currently updating our public ${categoryName} showcase. Reach out to view recent private cases and get a tailored quote.`}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={() => onRequestSamples(categoryName)}
          className="btn-primary py-3 px-5 text-xs whitespace-nowrap shrink-0"
        >
          <span>
            {language === 'es' ? `Cotizar ${categoryName}` : `Inquire ${categoryName}`}
          </span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={onReset}
          className="btn-ghost py-3 px-5 text-xs whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{language === 'es' ? 'Ver todos' : 'View all'}</span>
        </button>
      </div>
    </div>
  );
};
