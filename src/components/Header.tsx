import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCamera, FaUser, FaCog, FaQuestion } from 'react-icons/fa';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  return (
    <motion.header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#007BFF]/90 backdrop-blur-md shadow-lg' : 'bg-[#007BFF]'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
    >
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <motion.div 
          className="flex items-center"
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        >
          <FaCamera className="text-white text-3xl mr-2" />
          <h1 className="text-white font-bold text-xl md:text-2xl">PhotoBooth Pro</h1>
        </motion.div>

        <nav className="hidden md:flex items-center space-x-6">
          {['Dashboard', 'Galerie', 'Configuration', 'Support'].map((item, index) => (
            <motion.a 
              key={item} 
              href="#"
              className="text-white hover:text-blue-100 font-medium relative"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>{item}</span>
              <motion.span 
                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.2 }}
              />
            </motion.a>
          ))}
        </nav>

        <div className="md:hidden flex items-center">
          <motion.button
            className="text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
