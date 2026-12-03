import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SpotlightCard } from '../common/SpotlightCard';
import {
  CREATIVE_INSIGHTS,
  CreativeInsight,
  InsightTopic,
  getInsightWordCount,
} from '../../data/insightsData';

interface CreativeInsightsSectionProps {
  language: 'es' | 'en';
  onOpenArticleInBlog: (articleId?: string) => void;
}

const TOPIC_TABS: { id: InsightTopic; label: { es: string; en: string } }[] = [
  { id: 'all', label: { es: 'Todos', en: 'All' } },
  { id: 'design', label: { es: 'Diseño', en: 'Design' } },
  { id: 'technology', label: { es: 'Tecnología', en: 'Technology' } },
];

export const CreativeInsightsSection: React.FC<CreativeInsightsSectionProps> = ({
  language,
  onOpenArticleInBlog,
}) => {
  const [activeTopic, setActiveTopic] = useState<InsightTopic>('all');

  const visibleInsights = (
    activeTopic === 'all'
      ? CREATIVE_INSIGHTS.slice(0, 4)
      : CREATIVE_INSIGHTS.filter((item) => item.topic === activeTopic)
  );

  const handleCardKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>,
    article: CreativeInsight
  ) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onOpenArticleInBlog(article.id);
    }
  };

  return (
    <section
      aria-labelledby="creative-insights-heading"
      className="py-24 lg:py-28 border-b border-white/[0.08] bg-[#050507] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Clean Topic Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">
              <span className="w-6 h-[2px] yavi-spectrum-line" aria-hidden="true" />
              <span>
                {language === 'es' ? 'Insights Creativos · Blog' : 'Creative Insights · Blog'}
              </span>
            </p>
            <h2
              id="creative-insights-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F5F5F3] tracking-tight leading-[1.04]"
              style={{ textWrap: 'balance' }}
            >
              {language === 'es' ? (
                <>
                  Guías de diseño, marca y{' '}
                  <span className="yavi-spectrum-text">tecnología visual.</span>
                </>
              ) : (
                <>
                  Guides on design, brand and{' '}
                  <span className="yavi-spectrum-text">visual technology.</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/60 leading-relaxed max-w-xl">
              {language === 'es'
                ? 'Artículos extensos escritos desde el estudio sobre identidad visual, menús digitales, tarifas en Colombia y dirección de arte.'
                : 'In-depth studio guides on visual identity, digital menus, Colombia design pricing, and art direction.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto shrink-0">
            {/* Interactive Topic Filter Tabs */}
            <div
              role="tablist"
              aria-label={language === 'es' ? 'Filtrar insights por tema' : 'Filter insights by topic'}
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#0B0B10] border border-white/[0.08]"
            >
              {TOPIC_TABS.map((tab) => {
                const isActive = activeTopic === tab.id;
                const count =
                  tab.id === 'all'
                    ? CREATIVE_INSIGHTS.length
                    : CREATIVE_INSIGHTS.filter((item) => item.topic === tab.id).length;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTopic(tab.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#F5F5F3] text-[#050507]'
                        : 'text-white/65 hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    <span>{tab.label[language]}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-[#050507]/60' : 'text-white/35'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onOpenArticleInBlog()}
              className="btn-ghost text-xs py-2.5 px-5 group"
            >
              <span>{language === 'es' ? 'Ver todo el blog' : 'All blog guides'}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        {/* Editorial Cards Grid (Reusing Studio SpotlightCard) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleInsights.map((article, idx) => {
            const words = getInsightWordCount(article, language);
            return (
              <SpotlightCard
                key={article.id}
                tilt
                role="button"
                tabIndex={0}
                onClick={() => onOpenArticleInBlog(article.id)}
                onKeyDown={(e) => handleCardKeyDown(e, article)}
                aria-label={
                  language === 'es'
                    ? `Leer guía completa: ${article.title.es}`
                    : `Read full guide: ${article.title.en}`
                }
                className="group cursor-pointer p-7 sm:p-8 rounded-2xl flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D2FF]"
              >
                <div className="relative z-10">
                  {/* Unboxed Editorial Metadata */}
                  <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-white/[0.08]">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/45">
                      <span className="tabular-nums text-white/35">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold" style={{ color: article.accent }}>
                        {article.topicLabel[language]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{article.readTime[language]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {words} {language === 'es' ? 'palabras' : 'words'}
                      </span>
                    </div>

                    <time
                      dateTime={article.publishedISO}
                      className="text-[11px] font-mono text-white/40 tabular-nums shrink-0"
                    >
                      {article.publishedAt[language]}
                    </time>
                  </div>

                  <h3
                    className="text-xl sm:text-[22px] font-extrabold text-[#F5F5F3] group-hover:text-white tracking-tight leading-snug transition-colors"
                    style={{ textWrap: 'balance' }}
                  >
                    {article.title[language]}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-white/60 leading-relaxed">
                    {article.excerpt[language]}
                  </p>
                </div>

                <div className="relative z-10 mt-7 pt-5 border-t border-white/[0.07] flex items-center justify-between gap-4">
                  <span className="text-xs text-white/45 truncate">
                    {article.keywords[language].slice(0, 2).join(' · ')}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F5F5F3] group-hover:text-[#00D2FF] transition-colors whitespace-nowrap shrink-0">
                    <span>{language === 'es' ? 'Leer guía completa' : 'Read full guide'}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
