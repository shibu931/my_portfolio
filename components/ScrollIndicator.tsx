'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin reading-progress bar in the site's purple→blue gradient. */
const ScrollIndicator = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-purple-600 to-blue-500 dark:from-violet-400 dark:to-blue-400"
      style={{ scaleX }}
    />
  );
};

export default ScrollIndicator;
