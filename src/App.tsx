/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomeView } from './components/views/HomeView';
import { ServicesView } from './components/views/ServicesView';
import { PortfolioView } from './components/views/PortfolioView';
import { BlogView } from './components/views/BlogView';
import { AboutView } from './components/views/AboutView';
import { HowWeWorkView } from './components/views/HowWeWorkView';
import { ContactView } from './components/views/ContactView';
import { FaqView } from './components/views/FaqView';
import { PrivacyView } from './components/views/PrivacyView';
import { TermsView } from './components/views/TermsView';
import { WhatsAppButton } from './components/common/WhatsAppButton';
import { NewsletterSection } from './components/common/NewsletterSection';

const MainContent: React.FC = () => {
  const { currentPage } = useLanguage();

  const renderCurrentView = () => {
    switch (currentPage) {
      case 'home':
        return <HomeView />;
      case 'services':
        return <ServicesView />;
      case 'portfolio':
        return <PortfolioView />;
      case 'blog':
        return <BlogView />;
      case 'about':
        return <AboutView />;
      case 'process':
        return <HowWeWorkView />;
      case 'contact':
        return <ContactView />;
      case 'faq':
        return <FaqView />;
      case 'privacy':
        return <PrivacyView />;
      case 'terms':
        return <TermsView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#050507] text-[#F5F5F3] selection:bg-[#00D2FF]/25 selection:text-white">
        <Header />

        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderCurrentView()}
            </motion.div>
          </AnimatePresence>
        </main>

        <WhatsAppButton />

        <NewsletterSection />

        <Footer />
      </div>
    </MotionConfig>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <MainContent />
    </LanguageProvider>
  );
}
