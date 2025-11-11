import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from '@/components/ui/toaster';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Services from '@/pages/Services';
import Articles from '@/pages/Articles';
import YouTube from '@/pages/YouTube';
import BookSession from '@/pages/BookSession';
import Contact from '@/pages/Contact';
import PageWrapper from '@/components/PageWrapper';
import ThemePanel from '@/components/ThemePanel'; // ← bring back the theme box

const PageLayout = ({ children }) => {
  const location = useLocation();
  const path = location.pathname;
  const showFooter = path === '/' || path === '/contact'; // footer only on Home + Contact

  return (
    <>
      <Navigation />
      {/* Inner snap scroller (content + conditional footer) */}
      <PageWrapper>
        <main className="pt-20">
          {children}
        </main>
        {showFooter && <Footer />}
      </PageWrapper>

      {/* Fixed, always-on theme panel (sits above everything) */}
      <ThemePanel />
    </>
  );
};

function App() {
  const location = useLocation();
  return (
    <div className="min-h-screen flex flex-col">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageLayout><Home /></PageLayout>} />
          <Route path="/about" element={<PageLayout><About /></PageLayout>} />
          <Route path="/services" element={<PageLayout><Services /></PageLayout>} />
          <Route path="/articles" element={<PageLayout><Articles /></PageLayout>} />
          <Route path="/youtube" element={<PageLayout><YouTube /></PageLayout>} />
          <Route path="/book-session" element={<PageLayout><BookSession /></PageLayout>} />
          <Route path="/contact" element={<PageLayout><Contact /></PageLayout>} />
        </Routes>
      </AnimatePresence>
      <Toaster />
    </div>
  );
}

const Root = () => <Router><App /></Router>;

export default Root;
