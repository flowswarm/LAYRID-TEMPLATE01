import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Header } from './components/Header';
import { Menu } from './components/Menu';
import { SmoothScroll } from './components/SmoothScroll';
import { Home } from './pages/Home';
import { Category } from './pages/Category';

const AppContent = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const [isDarkHeader, setIsDarkHeader] = useState(true);
  const [isOpening, setIsOpening] = useState(true);

  // Opening animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpening(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Determine header color based on route
  useEffect(() => {
    if (location.pathname === '/') {
      setIsDarkHeader(true);
    } else {
      setIsDarkHeader(true); 
    }
  }, [location]);

  return (
    <SmoothScroll>
      <AnimatePresence>
        {isOpening && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -100 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[200] bg-[#080808] flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-6xl font-sans font-medium uppercase tracking-[0.5em] text-white">
                Layrid
              </h1>
              <p className="text-[10px] uppercase tracking-[0.5em] text-white/40 mt-4">100th Projects</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Header 
        isMenuOpen={isMenuOpen} 
        toggleMenu={() => setIsMenuOpen(!isMenuOpen)} 
        isDark={isDarkHeader}
      />
      <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:id" element={<Category />} />
      </Routes>
      
      <footer className="bg-[#080808] text-white/20 py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-md">
            <h3 className="text-2xl font-sans font-medium mb-6 uppercase tracking-tight text-white">Layrid</h3>
            <p className="text-white/40 font-light leading-relaxed text-sm">
              Celebrating 100 projects across five years of exploration, growth, and creative expression.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-12 md:gap-24">
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 mb-6">Navigation</h4>
              <ul className="space-y-4 text-[10px] uppercase tracking-[0.2em]">
                <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link to="/creative" className="hover:text-white transition-colors">Creative</Link></li>
                <li><Link to="/exploration" className="hover:text-white transition-colors">Exploration</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 mb-6">Social</h4>
              <ul className="space-y-4 text-[10px] uppercase tracking-[0.2em]">
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors">X (Twitter)</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Awwwards</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex justify-between items-center">
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/20">© 2025 Layrid / Tomoya Okada</span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/20">Commemorative Portfolio</span>
        </div>
      </footer>
    </SmoothScroll>
  );
};

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
