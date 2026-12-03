import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Search,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { removeSeoJsonLd, updateDocumentHead } from '../../utils/seo';
import { SpotlightCard } from '../common/SpotlightCard';
import {
  CREATIVE_INSIGHTS,
  CreativeInsight,
  InsightTopic,
  getInsightWordCount,
} from '../../data/insightsData';

const TOPIC_TABS: { id: InsightTopic; label: { es: string; en: string } }[] = [
  { id: 'all', label: { es: 'Todos', en: 'All' } },
  { id: 'design', label: { es: 'Diseño', en: 'Design' } },
  { id: 'technology', label: { es: 'Tecnología', en: 'Technology' } },
];

const BLOG_JSONLD_ID = 'yavi-blog-schema-jsonld';

export const BlogView: React.FC = () => {
  const { language, setCurrentPage, t } = useLanguage();
  const [activeTopic, setActiveTopic] = useState<InsightTopic>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(() => {
    const queued = sessionStorage.getItem('yavi_blog_article_id');
    if (queued) {
      sessionStorage.removeItem('yavi_blog_article_id');
      return queued;
    }
    return null;
  });

  const selectedArticle =
    selectedArticleId
      ? CREATIVE_INSIGHTS.find((item) => item.id === selectedArticleId) ?? null
      : null;

  // Dynamic SEO head tags + Schema.org JSON-LD (Blog collection vs BlogPosting + FAQPage)
  useEffect(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';

    if (selectedArticle) {
      const wordCount = getInsightWordCount(selectedArticle, language);
      const articleUrl = `${origin}/#blog/${selectedArticle.slug}`;
      const articleBodyText = [
        selectedArticle.intro[language],
        ...selectedArticle.sections.flatMap((s) => [s.heading[language], ...s.paragraphs[language]]),
      ].join('\n\n');

      updateDocumentHead(
        selectedArticle.seoTitle[language],
        selectedArticle.seoDescription[language],
        {
          keywords: selectedArticle.keywords[language].join(', '),
          ogType: 'article',
          canonicalUrl: articleUrl,
          jsonLdId: BLOG_JSONLD_ID,
          jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'BlogPosting',
                headline: selectedArticle.title[language],
                description: selectedArticle.seoDescription[language],
                keywords: selectedArticle.keywords[language].join(', '),
                inLanguage: language === 'es' ? 'es-CO' : 'en-US',
                datePublished: selectedArticle.publishedISO,
                dateModified: selectedArticle.publishedISO,
                wordCount,
                articleSection: selectedArticle.topicLabel[language],
                articleBody: articleBodyText,
                mainEntityOfPage: {
                  '@type': 'WebPage',
                  '@id': articleUrl,
                },
                author: {
                  '@type': 'Person',
                  name: selectedArticle.author.name,
                  jobTitle: selectedArticle.author.role[language],
                },
                publisher: {
                  '@type': 'Organization',
                  name: 'Yavi Media Studio',
                  url: origin,
                },
              },
              ...(selectedArticle.faq.length > 0
                ? [
                    {
                      '@type': 'FAQPage',
                      mainEntity: selectedArticle.faq.map((item) => ({
                        '@type': 'Question',
                        name: item.question[language],
                        acceptedAnswer: {
                          '@type': 'Answer',
                          text: item.answer[language],
                        },
                      })),
                    },
                  ]
                : []),
            ],
          },
        }
      );
    } else {
      updateDocumentHead(t('seo.blog.title'), t('seo.blog.description'), {
        keywords:
          language === 'es'
            ? 'blog diseño gráfico Barranquilla, identidad visual Colombia, menús digitales restaurantes, precios diseño gráfico COP, dirección de arte, Yavi Media Studio'
            : 'graphic design blog Colombia, visual identity systems, digital menus UX, web design pricing Colombia, creative studio Barranquilla',
        ogType: 'website',
        canonicalUrl: `${origin}/#blog`,
        jsonLdId: BLOG_JSONLD_ID,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name:
            language === 'es'
              ? 'Blog & Insights Creativos – Yavi Media Studio'
              : 'Blog & Creative Insights – Yavi Media Studio',
          description: t('seo.blog.description'),
          inLanguage: language === 'es' ? 'es-CO' : 'en-US',
          url: `${origin}/#blog`,
          publisher: {
            '@type': 'Organization',
            name: 'Yavi Media Studio',
          },
          blogPost: CREATIVE_INSIGHTS.map((article) => ({
            '@type': 'BlogPosting',
            headline: article.title[language],
            description: article.seoDescription[language],
            keywords: article.keywords[language].join(', '),
            datePublished: article.publishedISO,
            wordCount: getInsightWordCount(article, language),
            url: `${origin}/#blog/${article.slug}`,
            author: {
              '@type': 'Person',
              name: article.author.name,
            },
          })),
        },
      });
    }

    return () => {
      removeSeoJsonLd(BLOG_JSONLD_ID);
    };
  }, [selectedArticle, language, t]);

  const openArticle = (articleId: string) => {
    setSelectedArticleId(articleId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeArticle = () => {
    setSelectedArticleId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConsult = (quoteRef: string) => {
    sessionStorage.setItem('yavi_quote_ref', quoteRef);
    setCurrentPage('contact');
  };

  const handleCardKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>,
    article: CreativeInsight
  ) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openArticle(article.id);
    }
  };

  const scrollToHeading = (headingId: string) => {
    const el = document.getElementById(headingId);
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  // FULL EDITORIAL LONG-FORM ARTICLE VIEW (Semantic HTML + SEO H1/H2/FAQ/Internal Links)
  if (selectedArticle) {
    const wordCount = getInsightWordCount(selectedArticle, language);
    const relatedArticles = CREATIVE_INSIGHTS.filter((a) => a.id !== selectedArticle.id).slice(0, 2);

    return (
      <div className="w-full text-[#F5F5F3] bg-[#050507]">
        {/* Editorial Article Header */}
        <section className="grid-lines border-b border-white/[0.08]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 md:pt-16 md:pb-20">
            <button
              type="button"
              onClick={closeArticle}
              className="inline-flex items-center gap-2 text-xs font-mono text-white/60 hover:text-[#00D2FF] transition-colors mb-8 cursor-pointer group"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>{language === 'es' ? 'Volver al blog' : 'Back to blog'}</span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-white/50 mb-5">
              <span className="font-semibold" style={{ color: selectedArticle.accent }}>
                {selectedArticle.topicLabel[language]}
              </span>
              <span aria-hidden="true">·</span>
              <time dateTime={selectedArticle.publishedISO} className="tabular-nums">
                {selectedArticle.publishedAt[language]}
              </time>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{selectedArticle.readTime[language]}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {wordCount} {language === 'es' ? 'palabras' : 'words'}
              </span>
            </div>

            <h1
              className="font-display font-extrabold tracking-[-0.035em] leading-[1.04] text-[#F5F5F3]"
              style={{ fontSize: 'clamp(2rem, 4.4vw, 3.6rem)', textWrap: 'balance' }}
            >
              {selectedArticle.title[language]}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-white/65 leading-relaxed max-w-3xl">
              {selectedArticle.excerpt[language]}
            </p>

            <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4 text-xs text-white/60">
              <div>
                <span className="text-[#F5F5F3] font-semibold">
                  {selectedArticle.author.name}
                </span>
                <span className="mx-2 text-white/25" aria-hidden="true">
                  ·
                </span>
                <span>{selectedArticle.author.role[language]}</span>
              </div>

              <span className="font-mono text-[11px] text-white/40">
                Barranquilla, Colombia
              </span>
            </div>
          </div>
        </section>

        {/* Main Article Body + Sticky Desktop Table of Contents */}
        <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Long-Form Editorial Prose */}
            <div className="lg:col-span-8 space-y-10">
              {/* Opening Lead */}
              <p className="text-base sm:text-[17px] text-white/85 leading-[1.8] font-normal">
                {selectedArticle.intro[language]}
              </p>

              {/* Semantic H2 Sections */}
              {selectedArticle.sections.map((section, idx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 space-y-4 pt-2"
                >
                  <div className="flex items-center gap-3 text-xs font-mono text-white/35">
                    <span className="tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                    <span
                      className="w-6 h-[2px]"
                      style={{ backgroundColor: selectedArticle.accent }}
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#F5F5F3] tracking-tight leading-snug">
                    {section.heading[language]}
                  </h2>
                  <div className="space-y-4 text-sm sm:text-[15.5px] text-white/70 leading-[1.8]">
                    {section.paragraphs[language].map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}

              {/* Key Studio Takeaways */}
              <SpotlightCard className="p-6 sm:p-8 rounded-2xl">
                <div className="relative z-10">
                  <p className="text-xs font-mono text-white/45 mb-2">
                    {language === 'es' ? 'Resumen accionable' : 'Actionable summary'}
                  </p>
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#F5F5F3] mb-5">
                    {language === 'es' ? 'Claves prácticas del estudio' : 'Key studio takeaways'}
                  </h2>
                  <ul className="space-y-3">
                    {selectedArticle.takeaways[language].map((point, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-xs sm:text-sm text-white/80 leading-relaxed"
                      >
                        <Check
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: selectedArticle.accent }}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>

              {/* Structured SEO FAQ Section */}
              {selectedArticle.faq.length > 0 && (
                <section className="pt-4 border-t border-white/[0.08] space-y-5">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#F5F5F3] tracking-tight">
                    {language === 'es' ? 'Preguntas frecuentes sobre este tema' : 'Frequently asked questions'}
                  </h2>
                  <div className="space-y-4">
                    {selectedArticle.faq.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-5 sm:p-6 rounded-2xl bg-[#0B0B10] border border-white/[0.08]"
                      >
                        <h3 className="text-sm sm:text-base font-bold text-[#F5F5F3] leading-snug">
                          {item.question[language]}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm text-white/65 leading-relaxed">
                          {item.answer[language]}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Semantic Topic Keywords Footer (Clean Unboxed Metadata) */}
              <div className="pt-6 border-t border-white/[0.08] text-xs font-mono text-white/40 leading-relaxed">
                <span className="text-white/60 mr-2">
                  {language === 'es' ? 'Temas tratados:' : 'Topics covered:'}
                </span>
                {selectedArticle.keywords[language].join(' · ')}
              </div>
            </div>

            {/* Right Column: Sticky Index + Direct Internal Link & Consultation Box */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="p-6 rounded-2xl bg-[#0B0B10] border border-white/[0.08]">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-white/45 mb-4">
                  {language === 'es' ? 'Índice del artículo' : 'Article outline'}
                </p>
                <ol className="space-y-2.5 text-xs">
                  {selectedArticle.sections.map((section, idx) => (
                    <li key={section.id}>
                      <button
                        type="button"
                        onClick={() => scrollToHeading(section.id)}
                        className="text-left text-white/65 hover:text-[#00D2FF] transition-colors flex items-start gap-2.5 cursor-pointer leading-snug"
                      >
                        <span className="font-mono text-white/35 tabular-nums shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{section.heading[language]}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>

              <SpotlightCard className="p-6 rounded-2xl yavi-spectrum-border">
                <div className="relative z-10 space-y-4">
                  <p className="text-xs font-mono text-[#00D2FF]">
                    Yavi Media Studio
                  </p>
                  <h3 className="text-lg font-extrabold text-[#F5F5F3] leading-snug">
                    {language === 'es'
                      ? '¿Aplicamos esto en tu marca?'
                      : 'Ready to apply this to your brand?'}
                  </h3>
                  <p className="text-xs text-white/65 leading-relaxed">
                    {language === 'es'
                      ? 'Tarifas claras en COP, 2 rondas de ajuste incluidas y atención directa en Barranquilla y remoto.'
                      : 'Transparent COP rates, 2 revision rounds included, and direct creative leadership.'}
                  </p>

                  <div className="pt-2 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => handleConsult(selectedArticle.quoteRef[language])}
                      className="btn-primary w-full py-3 px-4 text-xs group"
                    >
                      <span>
                        {language === 'es' ? 'Agendar consultoría' : 'Book consultation'}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setCurrentPage(selectedArticle.relatedPage)}
                      className="w-full py-2.5 px-4 rounded-full border border-white/14 hover:bg-white/[0.06] text-xs font-semibold text-white/80 hover:text-white transition-colors cursor-pointer text-center"
                    >
                      {selectedArticle.relatedPageLabel[language]}
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            </aside>
          </div>
        </article>

        {/* Related Articles */}
        <section className="py-16 lg:py-20 border-t border-white/[0.08] bg-[#07070B]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-8">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#F5F5F3] tracking-tight">
                {language === 'es' ? 'Sigue leyendo en el blog' : 'Continue reading'}
              </h2>
              <button
                type="button"
                onClick={closeArticle}
                className="text-xs font-semibold text-white/65 hover:text-[#00D2FF] transition-colors cursor-pointer"
              >
                {language === 'es' ? 'Ver todos los artículos →' : 'View all articles →'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map((related) => (
                <SpotlightCard
                  key={related.id}
                  tilt
                  role="button"
                  tabIndex={0}
                  onClick={() => openArticle(related.id)}
                  onKeyDown={(e) => handleCardKeyDown(e, related)}
                  className="group cursor-pointer p-6 rounded-2xl flex flex-col justify-between"
                >
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 text-xs font-mono text-white/45 mb-3">
                      <span className="font-semibold" style={{ color: related.accent }}>
                        {related.topicLabel[language]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{related.readTime[language]}</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#F5F5F3] group-hover:text-white leading-snug">
                      {related.title[language]}
                    </h3>
                    <p className="mt-2 text-xs text-white/60 leading-relaxed line-clamp-2">
                      {related.excerpt[language]}
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 pt-4 border-t border-white/[0.07] flex items-center justify-end">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F5F5F3] group-hover:text-[#00D2FF] transition-colors">
                      <span>{language === 'es' ? 'Leer guía completa' : 'Read full guide'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // BLOG INDEX VIEW
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredArticles = CREATIVE_INSIGHTS.filter((article) => {
    const matchesTopic = activeTopic === 'all' || article.topic === activeTopic;
    if (!matchesTopic) return false;
    if (!normalizedQuery) return true;

    const searchable = [
      article.title[language],
      article.excerpt[language],
      article.topicLabel[language],
      ...article.keywords[language],
      ...article.takeaways[language],
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalizedQuery);
  });

  return (
    <div className="w-full text-[#F5F5F3] bg-[#050507]">
      {/* Monumental Editorial Blog Header */}
      <section className="grid-lines border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <p className="eyebrow mb-5">
            <span className="w-8 h-[2px] yavi-spectrum-line" aria-hidden="true" />
            <span>
              Yavi Media Studio ·{' '}
              {language === 'es' ? 'Blog & Guías de Diseño y SEO' : 'Blog & Creative Insights'}
            </span>
          </p>
          <h1
            className="max-w-4xl font-display font-extrabold tracking-[-0.04em] leading-[0.98] text-[#F5F5F3]"
            style={{ fontSize: 'clamp(2.5rem, 5.6vw, 4.7rem)', textWrap: 'balance' }}
          >
            {language === 'es' ? (
              <>
                Guías profundas sobre diseño, marca y{' '}
                <span className="yavi-spectrum-text">tecnología visual.</span>
              </>
            ) : (
              <>
                In-depth guides on design, brand and{' '}
                <span className="yavi-spectrum-text">visual technology.</span>
              </>
            )}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/65 max-w-2xl leading-relaxed">
            {language === 'es'
              ? 'Artículos extensos y prácticos sobre identidad visual, menús digitales, tarifas en Colombia, dirección de arte y SEO técnico escritos desde nuestro estudio en Barranquilla.'
              : 'In-depth studio guides on visual identity, interactive digital menus, Colombia design pricing, art direction, and technical SEO.'}
          </p>
        </div>
      </section>

      {/* Filter & Search Bar + Editorial Articles Grid */}
      <section className="py-16 lg:py-24 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-10 border-b border-white/[0.08]">
            {/* Topic Tabs */}
            <div
              role="tablist"
              aria-label={language === 'es' ? 'Filtrar artículos por tema' : 'Filter articles by topic'}
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#0B0B10] border border-white/[0.08] self-start"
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

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search
                className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  language === 'es'
                    ? 'Buscar branding, precios COP, menús, SEO...'
                    : 'Search branding, pricing, menus, SEO...'
                }
                aria-label={language === 'es' ? 'Buscar en el blog' : 'Search blog'}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0B0B10] border border-white/[0.1] text-xs sm:text-sm text-[#F5F5F3] placeholder:text-white/40 focus:outline-none focus:border-[#00D2FF] transition-colors"
              />
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="p-10 sm:p-12 rounded-2xl bg-[#0B0B10] border border-white/[0.08] text-center">
              <p className="text-base font-bold text-[#F5F5F3]">
                {language === 'es'
                  ? 'No encontramos artículos con esa búsqueda.'
                  : 'No articles matched your search.'}
              </p>
              <p className="text-xs sm:text-sm text-white/55 mt-2">
                {language === 'es'
                  ? 'Prueba con otra palabra clave o vuelve a ver todas las guías del estudio.'
                  : 'Try another keyword or reset filters to view all studio guides.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTopic('all');
                  setSearchQuery('');
                }}
                className="mt-6 btn-ghost py-2.5 px-5 text-xs"
              >
                {language === 'es' ? 'Ver todos los artículos' : 'Show all articles'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredArticles.map((article, idx) => {
                const words = getInsightWordCount(article, language);
                const isLead = activeTopic === 'all' && !normalizedQuery && idx === 0;

                return (
                  <SpotlightCard
                    key={article.id}
                    tilt
                    role="button"
                    tabIndex={0}
                    onClick={() => openArticle(article.id)}
                    onKeyDown={(e) => handleCardKeyDown(e, article)}
                    aria-label={
                      language === 'es'
                        ? `Leer guía completa: ${article.title.es}`
                        : `Read full guide: ${article.title.en}`
                    }
                    className={`group cursor-pointer p-7 sm:p-8 rounded-2xl flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D2FF] ${
                      isLead ? 'md:col-span-2 yavi-spectrum-border' : ''
                    }`}
                  >
                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-5 border-b border-white/[0.08]">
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

                      <h2
                        className={`font-extrabold text-[#F5F5F3] group-hover:text-white tracking-tight leading-snug transition-colors ${
                          isLead ? 'text-2xl sm:text-3xl max-w-3xl' : 'text-xl sm:text-2xl'
                        }`}
                        style={{ textWrap: 'balance' }}
                      >
                        {article.title[language]}
                      </h2>

                      <p
                        className={`mt-3 text-xs sm:text-sm text-white/60 leading-relaxed ${
                          isLead ? 'max-w-3xl sm:text-[15px]' : ''
                        }`}
                      >
                        {article.excerpt[language]}
                      </p>

                      {isLead && (
                        <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px] font-mono text-white/40">
                          <BookOpen className="w-3.5 h-3.5 text-[#00D2FF] shrink-0" />
                          <span>
                            {article.sections.length}{' '}
                            {language === 'es' ? 'secciones detalladas' : 'in-depth sections'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {article.faq.length}{' '}
                            {language === 'es' ? 'preguntas frecuentes' : 'FAQs included'}
                          </span>
                        </div>
                      )}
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
          )}
        </div>
      </section>

      {/* Bottom Consultation Strip */}
      <section className="py-16 lg:py-20 bg-[#07070B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-mono text-white/45 mb-2">
              {language === 'es' ? 'Consultoría creativa' : 'Creative consultation'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F3] tracking-tight">
              {language === 'es'
                ? '¿Quieres aplicar estas estrategias en tu marca?'
                : 'Ready to apply these strategies to your brand?'}
            </h2>
            <p className="text-xs sm:text-sm text-white/60 mt-1.5 max-w-xl">
              {language === 'es'
                ? 'Cuéntanos tu proyecto y recibe una propuesta clara en COP en menos de 24 horas hábiles.'
                : 'Tell us about your project and get a clear COP proposal within 24 business hours.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              handleConsult(
                language === 'es'
                  ? 'Consultoría creativa (desde Blog del Estudio)'
                  : 'Creative consultation (from Studio Blog)'
              )
            }
            className="btn-primary group shrink-0"
          >
            <span>{language === 'es' ? 'Agendar consultoría' : 'Book consultation'}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </section>
    </div>
  );
};
