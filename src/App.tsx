import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import MedcyTemplateLanding from './components/MedcyTemplateLanding';

import Contact from './pages/Contact';
import ChallengesPage from './pages/ChallengesPage';
import OfferingsPage from './pages/OfferingsPage';
import WhyUsPage from './pages/WhyUsPage';
import SolutionDetailsPage from './pages/SolutionDetailsPage';
import AboutUsPage from './pages/AboutUsPage';

import BackToTop from './components/BackToTop';
import content from './tier3-content/content.json';
import SEO from './components/SEO';
import Footer from './components/Footer';

const HomePage = () => (
  <>
    <SEO title="Home" description={content.hero.subtitle} />
    <MedcyTemplateLanding />
  </>
);

const ScrollToTop = () => {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  return null;
};

const PageTransition = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence
      mode="wait"
      onExitComplete={() => {
        if (!window.location.hash) {
          window.scrollTo(0, 0);
        } else {
          const scrollToTarget = (attempt = 0) => {
            const id = window.location.hash.substring(1);
            const element = document.getElementById(id);
            if (element) {
              element.scrollIntoView({ behavior: 'auto', block: 'start' });
            } else if (attempt < 15) {
              setTimeout(() => scrollToTarget(attempt + 1), 30);
            }
          };
          setTimeout(() => scrollToTarget(0), 20);
        }
      }}
    >
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/challenges" element={<PageTransition><ChallengesPage content={content} /></PageTransition>} />
        <Route path="/offerings" element={<PageTransition><OfferingsPage content={content} /></PageTransition>} />
        <Route path="/about" element={<PageTransition><AboutUsPage content={content} /></PageTransition>} />
        <Route path="/about-us" element={<PageTransition><AboutUsPage content={content} /></PageTransition>} />
        <Route path="/why-us" element={<PageTransition><WhyUsPage content={content} /></PageTransition>} />
        <Route path="/solutions/:id" element={<PageTransition><SolutionDetailsPage /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

const AppShell = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isAboutPage = location.pathname === '/about' || location.pathname === '/about-us';
  const isSolutionPage = location.pathname.startsWith('/solutions/');
  const hideChrome = isSolutionPage || isAboutPage;

  if (isHome) {
    return (
      <>
        <ScrollToTop />
        <AnimatedRoutes />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f3d32] text-foreground font-sans selection:bg-[#0f3d32] selection:text-white transition-opacity duration-700 opacity-100 flex flex-col justify-between">
      <ScrollToTop />
      {/* Background Mesh Overlay */}
      <div className="fixed inset-0 bg-mesh pointer-events-none" />

      {!hideChrome && <Navbar />}
      <BackToTop />

      <div className="flex-1 bg-[#CFE8E5]">
        <AnimatedRoutes />
      </div>

      {!hideChrome && <Footer />}
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <AppShell />
    </Router>
  );
};

export default App;
