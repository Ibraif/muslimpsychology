import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * Inner snap scroller (works like the version that was working before),
 * but its scrollbar is hidden via CSS. We also lock the body to prevent
 * a second scrollbar.
 */
const PageWrapper = ({ children }) => {
  useEffect(() => {
    // Lock body scrolling so only this inner scroller moves
    document.body.classList.add('snap-active');
    return () => {
      document.body.classList.remove('snap-active');
    };
  }, []);

  return (
    <div
      className="snap-container min-h-screen h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth"
      style={{ scrollBehavior: 'smooth' }}
    >
      {/* Content still fades in/out nicely */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.45 }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default PageWrapper;
