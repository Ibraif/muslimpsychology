import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * ParallaxSection
 * - Works both inside snap containers and normal pages
 * - Layers:
 *    background (moves slow), mid (optional), content (normal)
 * - Props:
 *    className: extra classes for outer section
 *    minH: override min height (default full-screen)
 *    bgColor: background color (respects theme if using hsl vars)
 *    bgImage: optional image URL
 *    speed: number (0.1 - 0.6) parallax intensity for bg (default 0.25)
 *    children: content
 */
const ParallaxSection = ({
  className = '',
  minH = 'min-h-screen',
  bgColor = 'bg-background',
  bgImage,
  speed = 0.25,
  children,
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  // Move background slower than scroll
  const yBg = useTransform(scrollYProgress, [0, 1], [0, -speed * 200]); // px shift

  return (
    <section
      ref={ref}
      className={[
        'relative w-full snap-start flex items-center',
        minH,
        bgColor,
        className,
      ].join(' ')}
    >
      {/* Background Layer */}
      {(bgImage || speed) && (
        <motion.div
          aria-hidden
          style={{ y: yBg }}
          className="pointer-events-none absolute inset-0 -z-10"
        >
          {bgImage ? (
            <div
              className="w-full h-full bg-cover bg-center opacity-90"
              style={{ backgroundImage: `url(${bgImage})` }}
            />
          ) : null}
        </motion.div>
      )}

      {/* Content */}
      <div className="w-full">
        {children}
      </div>
    </section>
  );
};

export default ParallaxSection;
