import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { categories } from '../data';

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Menu = ({ isOpen, onClose }: MenuProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[90] bg-[#080808] text-white flex items-center justify-center"
        >
          <nav className="w-full max-w-4xl px-6">
            <ul className="flex flex-col gap-8 md:gap-12">
              {categories.map((cat, i) => (
                <motion.li
                  key={cat.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link 
                    to={`/${cat.id}`} 
                    onClick={onClose}
                    className="group flex items-center gap-6 md:gap-12"
                  >
                    <span className="text-xs font-sans font-bold text-white/20 tracking-[0.5em]">
                      0{i + 1}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-4xl md:text-6xl font-sans font-medium uppercase tracking-[0.1em] group-hover:translate-x-4 transition-transform duration-500">
                        {cat.title}
                      </span>
                      <span className="text-xs font-sans text-white/40 uppercase tracking-[0.2em] mt-2">
                        {cat.jpTitle}
                      </span>
                    </div>
                    <div className="hidden md:block overflow-hidden w-0 group-hover:w-48 transition-all duration-700 ease-in-out">
                      <img 
                        src={cat.thumbnail} 
                        alt={cat.title} 
                        className="w-48 h-24 object-cover grayscale brightness-75"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>
          
          <div className="absolute bottom-12 left-12 hidden md:block">
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/30">
              © 2025 Layrid / Tomoya Okada
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
