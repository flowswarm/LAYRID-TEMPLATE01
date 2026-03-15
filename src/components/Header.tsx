import React from 'react';
import { Link } from 'react-router-dom';
import { Menu as MenuIcon, X } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  isMenuOpen: boolean;
  toggleMenu: () => void;
  isDark?: boolean;
}

export const Header = ({ isMenuOpen, toggleMenu, isDark = false }: HeaderProps) => {
  return (
    <header className={`fixed top-0 left-0 w-full z-[100] px-6 py-8 flex justify-between items-center transition-colors duration-500 ${isMenuOpen ? 'text-white' : isDark ? 'text-white' : 'text-black'}`}>
      <Link to="/" className="text-xl font-sans font-medium tracking-tight" id="logo">
        Layrid
      </Link>
      
      <button 
        onClick={toggleMenu}
        className="relative z-[101] p-2 focus:outline-none group"
        aria-label="Toggle Menu"
        id="menu-toggle"
      >
        <div className="flex flex-col gap-1.5 items-end">
          <motion.span 
            animate={isMenuOpen ? { rotate: 45, y: 8, width: 24 } : { rotate: 0, y: 0, width: 24 }}
            className={`h-[1px] bg-current transition-all duration-300`}
          />
          <motion.span 
            animate={isMenuOpen ? { opacity: 0 } : { opacity: 1, width: 16 }}
            className={`h-[1px] bg-current transition-all duration-300`}
          />
          <motion.span 
            animate={isMenuOpen ? { rotate: -45, y: -8, width: 24 } : { rotate: 0, y: 0, width: 24 }}
            className={`h-[1px] bg-current transition-all duration-300`}
          />
        </div>
      </button>
    </header>
  );
};
