import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './components/Home/Home';
import About from './components/About/About';
import Academics from './components/Academics/Academics';
import Admissions from './components/Admissions/Admissions';
import Contact from './components/Contact/Contact';
import EnhancedGallery from './components/EnhancedGallery/EnhancedGallery';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import AdmissionModal from './components/AdmissionModal/AdmissionModal';
import { PAGE_TITLES } from './data/pageMeta';
import './App.css';

const AnimatedRoutes = () => {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname.replace(/(.)\/$/, '$1');
    document.title = PAGE_TITLES[path] || PAGE_TITLES['/'];
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.35, ease: [0.21, 0.55, 0.3, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/gallery" element={<EnhancedGallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AdmissionModal />
      <div className="App">
        <Header />
        <AnimatedRoutes />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
