/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ActiveView, User } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import ConverterView from './components/ConverterView';
import AboutView from './components/AboutView';
import FaqView from './components/FaqView';
import BlogView from './components/BlogView';
import ContactView from './components/ContactView';
import { PrivacyView, TermsView } from './components/LegalViews';
import AuthModal from './components/AuthModal';
import AdminDashboardView from './components/AdminDashboardView';
import DeveloperApiView from './components/DeveloperApiView';
import BoaToExcelView from './components/BoaToExcelView';
import FreePdfConverterView from './components/FreePdfConverterView';

// Worldwide SEO Landing Pages
import BankStatementConverterView from './components/seo/BankStatementConverterView';
import PdfBankStatementToExcelView from './components/seo/PdfBankStatementToExcelView';
import BankStatementToExcelView from './components/seo/BankStatementToExcelView';
import BankStatementToCsvView from './components/seo/BankStatementToCsvView';
import BankStatementToJsonView from './components/seo/BankStatementToJsonView';
import ScannedStatementConverterView from './components/seo/ScannedStatementConverterView';
import PasswordProtectedStatementView from './components/seo/PasswordProtectedStatementView';
import FinancialStatementConverterView from './components/seo/FinancialStatementConverterView';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [user, setUser] = useState<User | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Helper to map pathname to active view
  const getViewFromPath = (path: string): ActiveView => {
    switch (path) {
      case '/bank-statement-converter':
        return 'bank-statement-converter';
      case '/pdf-bank-statement-to-excel':
        return 'pdf-bank-statement-to-excel';
      case '/bank-statement-to-excel':
        return 'bank-statement-to-excel';
      case '/bank-statement-to-csv':
        return 'bank-statement-to-csv';
      case '/bank-statement-to-json':
        return 'bank-statement-to-json';
      case '/scanned-statement-converter':
        return 'scanned-statement-converter';
      case '/password-protected-statement-converter':
        return 'password-protected-statement-converter';
      case '/financial-statement-converter':
        return 'financial-statement-converter';
      case '/bank-of-america-to-excel':
      case '/boa-to-excel':
        return 'boa-to-excel';
      case '/free-pdf-bank-statement-converter':
        return 'free-pdf-converter';
      case '/converter':
        return 'converter';
      case '/about':
        return 'about';
      case '/faq':
        return 'faq';
      case '/blog':
        return 'blog';
      case '/contact':
        return 'contact';
      case '/privacy':
        return 'privacy';
      case '/terms':
        return 'terms';
      case '/admin':
        return 'admin';
      case '/developer-api':
        return 'developer-api';
      default:
        return 'home';
    }
  };

  // Helper to map active view to canonical pathname
  const getPathFromView = (view: ActiveView): string => {
    switch (view) {
      case 'bank-statement-converter':
        return '/bank-statement-converter';
      case 'pdf-bank-statement-to-excel':
        return '/pdf-bank-statement-to-excel';
      case 'bank-statement-to-excel':
        return '/bank-statement-to-excel';
      case 'bank-statement-to-csv':
        return '/bank-statement-to-csv';
      case 'bank-statement-to-json':
        return '/bank-statement-to-json';
      case 'scanned-statement-converter':
        return '/scanned-statement-converter';
      case 'password-protected-statement-converter':
        return '/password-protected-statement-converter';
      case 'financial-statement-converter':
        return '/financial-statement-converter';
      case 'boa-to-excel':
        return '/bank-of-america-to-excel';
      case 'free-pdf-converter':
        return '/free-pdf-bank-statement-converter';
      case 'converter':
        return '/converter';
      case 'about':
        return '/about';
      case 'faq':
        return '/faq';
      case 'blog':
        return '/blog';
      case 'contact':
        return '/contact';
      case 'privacy':
        return '/privacy';
      case 'terms':
        return '/terms';
      case 'admin':
        return '/admin';
      case 'developer-api':
        return '/developer-api';
      default:
        return '/';
    }
  };

  // Synchronize initial URL path on mount
  useEffect(() => {
    const initialView = getViewFromPath(window.location.pathname);
    setActiveView(initialView);
  }, []);

  // Sync state changes with the browser URL bar
  useEffect(() => {
    const currentPath = window.location.pathname;
    const targetPath = getPathFromView(activeView);

    if (currentPath !== targetPath) {
      window.history.pushState({ view: activeView }, '', targetPath);
    }
  }, [activeView]);

  // Support back/forward navigation buttons
  useEffect(() => {
    const handlePopState = () => {
      const view = getViewFromPath(window.location.pathname);
      setActiveView(view);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Load user from localStorage or seed a friendly default for instant preview accessibility
  useEffect(() => {
    const cachedUser = localStorage.getItem('st_user');
    if (cachedUser) {
      setUser(JSON.parse(cachedUser));
    } else {
      const demoUser: User = {
        id: 'u-google-101',
        name: 'Amreen Khatun',
        email: 'amreenkhatun04@gmail.com',
        role: 'user',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
      };
      localStorage.setItem('st_user', JSON.stringify(demoUser));
      setUser(demoUser);
    }
  }, []);

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    localStorage.setItem('st_user', JSON.stringify(loggedInUser));
    if (loggedInUser.role === 'admin') {
      setActiveView('admin');
    } else {
      setActiveView('converter');
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('st_user');
    setActiveView('home');
  };

  // Page Content Renderer with Framer Motion entry animations
  const renderContent = () => {
    switch (activeView) {
      case 'home':
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <HomeView setView={setActiveView} />
          </motion.div>
        );
      case 'converter':
        return (
          <motion.div
            key="converter"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <ConverterView />
          </motion.div>
        );
      case 'bank-statement-converter':
        return (
          <motion.div
            key="bank-statement-converter"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <BankStatementConverterView setView={setActiveView} />
          </motion.div>
        );
      case 'pdf-bank-statement-to-excel':
        return (
          <motion.div
            key="pdf-bank-statement-to-excel"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <PdfBankStatementToExcelView setView={setActiveView} />
          </motion.div>
        );
      case 'bank-statement-to-excel':
        return (
          <motion.div
            key="bank-statement-to-excel"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <BankStatementToExcelView setView={setActiveView} />
          </motion.div>
        );
      case 'bank-statement-to-csv':
        return (
          <motion.div
            key="bank-statement-to-csv"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <BankStatementToCsvView setView={setActiveView} />
          </motion.div>
        );
      case 'bank-statement-to-json':
        return (
          <motion.div
            key="bank-statement-to-json"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <BankStatementToJsonView setView={setActiveView} />
          </motion.div>
        );
      case 'scanned-statement-converter':
        return (
          <motion.div
            key="scanned-statement-converter"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <ScannedStatementConverterView setView={setActiveView} />
          </motion.div>
        );
      case 'password-protected-statement-converter':
        return (
          <motion.div
            key="password-protected-statement-converter"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <PasswordProtectedStatementView setView={setActiveView} />
          </motion.div>
        );
      case 'financial-statement-converter':
        return (
          <motion.div
            key="financial-statement-converter"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <FinancialStatementConverterView setView={setActiveView} />
          </motion.div>
        );
      case 'about':
        return (
          <motion.div
            key="about"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <AboutView setView={setActiveView} />
          </motion.div>
        );
      case 'faq':
        return (
          <motion.div
            key="faq"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <FaqView setView={setActiveView} />
          </motion.div>
        );
      case 'blog':
        return (
          <motion.div
            key="blog"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <BlogView setView={setActiveView} />
          </motion.div>
        );
      case 'contact':
        return (
          <motion.div
            key="contact"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <ContactView />
          </motion.div>
        );
      case 'privacy':
        return (
          <motion.div
            key="privacy"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <PrivacyView />
          </motion.div>
        );
      case 'terms':
        return (
          <motion.div
            key="terms"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <TermsView />
          </motion.div>
        );
      case 'admin':
        return (
          <motion.div
            key="admin"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {user && user.role === 'admin' ? (
              <AdminDashboardView />
            ) : (
              <div className="max-w-md mx-auto py-20 px-4 text-center">
                <h3 className="text-lg font-bold text-slate-800">Access Restricted</h3>
                <p className="text-sm text-slate-500 mt-2">
                  Please log in as an administrator to access the system cockpit.
                </p>
                <button
                  onClick={() => setIsAuthOpen(true)}
                  className="mt-4 bg-blue-600 text-white font-semibold text-sm px-4 py-2 rounded-xl"
                >
                  Log In as Admin
                </button>
              </div>
            )}
          </motion.div>
        );
      case 'developer-api':
        return (
          <motion.div
            key="developer-api"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {user ? (
              <DeveloperApiView setView={setActiveView} />
            ) : (
              <div className="max-w-md mx-auto py-20 px-4 text-center">
                <h3 className="text-lg font-bold text-slate-800">Developer Registration Required</h3>
                <p className="text-sm text-slate-500 mt-2">
                  Please log in to access developer documentation and integration resources.
                </p>
                <button
                  onClick={() => setIsAuthOpen(true)}
                  className="mt-4 bg-violet-600 text-white font-semibold text-sm px-4 py-2 rounded-xl"
                >
                  Log In Account
                </button>
              </div>
            )}
          </motion.div>
        );
      case 'boa-to-excel':
        return (
          <motion.div
            key="boa-to-excel"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <BoaToExcelView setView={setActiveView} />
          </motion.div>
        );
      case 'free-pdf-converter':
        return (
          <motion.div
            key="free-pdf-converter"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <FreePdfConverterView setView={setActiveView} />
          </motion.div>
        );
      default:
        return <HomeView setView={setActiveView} />;
    }
  };

  return (
    <div id="app-root-container" className="min-h-screen flex flex-col bg-slate-50 text-slate-950 font-sans">
      
      {/* 1. Global Navigation */}
      <Navbar 
        activeView={activeView} 
        setView={setActiveView} 
        user={user}
        onLogout={handleLogout}
        onLoginClick={() => setIsAuthOpen(true)}
      />

      {/* 2. Main Content Canvas */}
      <main id="app-main-content" className="flex-grow">
        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </main>

      {/* 3. Global Footer */}
      <Footer setView={setActiveView} />

      {/* 4. Global Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
      
    </div>
  );
}
