import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Mail } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { STUDIO_CONTACT_INFO } from '../../data/faqData';
import { SpotlightCard } from './SpotlightCard';

type NewsletterFocus = 'all' | 'design' | 'tech';

interface StoredSubscription {
  email: string;
  focus: NewsletterFocus;
  subscribedAt: string;
}

const STORAGE_KEY = 'yavi_newsletter_subscription';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const FOCUS_OPTIONS: { id: NewsletterFocus; label: { es: string; en: string } }[] = [
  { id: 'all', label: { es: 'Todo el estudio', en: 'All studio notes' } },
  { id: 'design', label: { es: 'Diseño & Branding', en: 'Design & Branding' } },
  { id: 'tech', label: { es: 'Web & Tecnología', en: 'Web & Tech' } },
];

export const NewsletterSection: React.FC = () => {
  const { language, setCurrentPage } = useLanguage();
  const [email, setEmail] = useState('');
  const [focus, setFocus] = useState<NewsletterFocus>('all');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [subscription, setSubscription] = useState<StoredSubscription | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as StoredSubscription;
        if (parsed?.email) {
          setSubscription(parsed);
          setFocus(parsed.focus || 'all');
        }
      }
    } catch {
      // Ignore malformed storage entries
    }
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = email.trim().toLowerCase();

    if (!cleaned) {
      setErrorMsg(
        language === 'es'
          ? 'Ingresa tu correo electrónico para suscribirte.'
          : 'Enter your email address to subscribe.'
      );
      return;
    }

    if (!EMAIL_REGEX.test(cleaned)) {
      setErrorMsg(
        language === 'es'
          ? 'Escribe un correo válido (ej. nombre@empresa.com).'
          : 'Please enter a valid email address (e.g. name@company.com).'
      );
      return;
    }

    const record: StoredSubscription = {
      email: cleaned,
      focus,
      subscribedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Continue even if storage is restricted
    }

    setErrorMsg(null);
    setSubscription(record);
    setEmail('');
  };

  const handleReset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setEmail(subscription?.email ?? '');
    setSubscription(null);
    setErrorMsg(null);
  };

  const selectedFocusLabel =
    FOCUS_OPTIONS.find((item) => item.id === (subscription?.focus ?? focus))?.label[language] ??
    FOCUS_OPTIONS[0].label[language];

  const confirmMailtoHref = subscription
    ? `mailto:${STUDIO_CONTACT_INFO.email}?subject=${encodeURIComponent(
        language === 'es'
          ? 'Suscripción al Boletín Creativo — Yavi Media Studio'
          : 'Creative Newsletter Subscription — Yavi Media Studio'
      )}&body=${encodeURIComponent(
        language === 'es'
          ? `Hola equipo de Yavi Media Studio,\n\nQuiero confirmar mi suscripción al Boletín Creativo.\nCorreo: ${subscription.email}\nInterés principal: ${selectedFocusLabel}\n`
          : `Hello Yavi Media Studio,\n\nI would like to confirm my Creative Newsletter subscription.\nEmail: ${subscription.email}\nPrimary interest: ${selectedFocusLabel}\n`
      )}`
    : '#';

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="w-full py-20 lg:py-24 bg-[#07070B] border-t border-white/[0.08] relative overflow-hidden scroll-mt-24 lg:scroll-mt-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Value Proposition */}
          <div className="lg:col-span-6">
            <p className="eyebrow mb-3">
              <span className="w-6 h-[2px] yavi-spectrum-line" aria-hidden="true" />
              <span>{language === 'es' ? 'Boletín Creativo' : 'Creative Newsletter'}</span>
            </p>

            <h2
              id="newsletter-heading"
              className="text-3xl sm:text-4xl font-extrabold text-[#F5F5F3] tracking-tight leading-[1.06]"
              style={{ textWrap: 'balance' }}
            >
              {language === 'es' ? (
                <>
                  Tendencias de diseño y noticias del estudio{' '}
                  <span className="yavi-spectrum-text">en tu correo.</span>
                </>
              ) : (
                <>
                  Design trends and studio updates{' '}
                  <span className="yavi-spectrum-text">in your inbox.</span>
                </>
              )}
            </h2>

            <p className="mt-4 text-sm sm:text-base text-white/65 leading-relaxed max-w-xl">
              {language === 'es'
                ? 'Recibe una edición mensual curada por el estudio: análisis de identidad visual, tendencias de diseño digital, casos recientes y disponibilidad para nuevos proyectos.'
                : 'Receive a curated monthly edition from the studio: visual identity breakdowns, digital design trends, fresh case studies, and upcoming booking windows.'}
            </p>

            {/* Unboxed Metadata Line */}
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-mono text-white/45">
              <span>{language === 'es' ? 'Edición mensual' : 'Monthly edition'}</span>
              <span aria-hidden="true">·</span>
              <span>{language === 'es' ? 'Cero spam' : 'Zero spam'}</span>
              <span aria-hidden="true">·</span>
              <span>{language === 'es' ? 'Cancela cuando quieras' : 'Unsubscribe anytime'}</span>
            </div>
          </div>

          {/* Right Column: Subscription Form / Confirmed State */}
          <div className="lg:col-span-6">
            <SpotlightCard className="p-6 sm:p-8 rounded-2xl">
              <div className="relative z-10">
                {subscription ? (
                  <div className="space-y-5" role="status" aria-live="polite">
                    <div className="flex items-start gap-3.5">
                      <CheckCircle2 className="w-5 h-5 text-[#00D2FF] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-lg font-bold text-[#F5F5F3]">
                          {language === 'es'
                            ? '¡Suscripción registrada!'
                            : 'Subscription confirmed!'}
                        </h3>
                        <p className="text-xs sm:text-sm text-white/65 mt-1 leading-relaxed">
                          {language === 'es' ? (
                            <>
                              Guardamos{' '}
                              <span className="text-[#F5F5F3] font-semibold">
                                {subscription.email}
                              </span>{' '}
                              para recibir nuestro boletín ({selectedFocusLabel}).
                            </>
                          ) : (
                            <>
                              We registered{' '}
                              <span className="text-[#F5F5F3] font-semibold">
                                {subscription.email}
                              </span>{' '}
                              for our monthly newsletter ({selectedFocusLabel}).
                            </>
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={confirmMailtoHref}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#00D2FF] hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>
                          {language === 'es'
                            ? 'Enviar confirmación directa al estudio'
                            : 'Send direct confirmation to studio'}
                        </span>
                      </a>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="text-xs font-medium text-white/55 hover:text-white underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {language === 'es' ? 'Cambiar correo' : 'Change email'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {/* Interactive Topic Focus Selector */}
                    <div>
                      <span className="block text-xs font-medium text-white/75 mb-2.5">
                        {language === 'es'
                          ? '¿Qué contenido prefieres recibir?'
                          : 'What would you like to receive?'}
                      </span>
                      <div
                        className="flex flex-wrap gap-1.5"
                        role="radiogroup"
                        aria-label={
                          language === 'es' ? 'Temática del boletín' : 'Newsletter topic preference'
                        }
                      >
                        {FOCUS_OPTIONS.map((option) => {
                          const isSelected = focus === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              role="radio"
                              aria-checked={isSelected}
                              onClick={() => setFocus(option.id)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                                isSelected
                                  ? 'bg-[#F5F5F3] text-[#050507]'
                                  : 'bg-white/[0.04] text-white/65 hover:text-white hover:bg-white/[0.09]'
                              }`}
                            >
                              {option.label[language]}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Email Input + Submit CTA */}
                    <div>
                      <label htmlFor="newsletter-email-input" className="sr-only">
                        {language === 'es' ? 'Correo electrónico' : 'Email address'}
                      </label>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <input
                          id="newsletter-email-input"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errorMsg) setErrorMsg(null);
                          }}
                          placeholder={
                            language === 'es' ? 'tu@correo.com' : 'you@company.com'
                          }
                          aria-invalid={Boolean(errorMsg)}
                          aria-describedby={errorMsg ? 'newsletter-error' : 'newsletter-privacy'}
                          className={`flex-1 min-w-0 px-4 py-3.5 rounded-full bg-[#050507] border text-sm text-[#F5F5F3] placeholder:text-white/40 focus:outline-none transition-colors ${
                            errorMsg
                              ? 'border-[#FF3D68] focus:border-[#FF3D68]'
                              : 'border-white/14 focus:border-[#00D2FF]'
                          }`}
                        />

                        <button
                          type="submit"
                          className="btn-primary py-3.5 px-6 text-xs group whitespace-nowrap shrink-0"
                        >
                          <span>{language === 'es' ? 'Suscribirme' : 'Subscribe'}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      </div>

                      {errorMsg && (
                        <p
                          id="newsletter-error"
                          role="alert"
                          className="mt-2.5 flex items-center gap-1.5 text-xs text-[#FF3D68]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errorMsg}</span>
                        </p>
                      )}
                    </div>

                    {/* Privacy & Habeas Data Note */}
                    <p id="newsletter-privacy" className="text-[11px] text-white/45 leading-relaxed">
                      {language === 'es'
                        ? 'Al suscribirte aceptas recibir correos editoriales de Yavi Media Studio bajo nuestra '
                        : 'By subscribing you agree to receive editorial emails from Yavi Media Studio under our '}
                      <button
                        type="button"
                        onClick={() => setCurrentPage('privacy')}
                        className="text-white/75 hover:text-[#00D2FF] underline underline-offset-2 transition-colors cursor-pointer"
                      >
                        {language === 'es' ? 'Política de Privacidad' : 'Privacy Policy'}
                      </button>
                      .
                    </p>
                  </form>
                )}
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
