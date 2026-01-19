import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSignal } from './SignalContext';

const Hero: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const { showSignal } = useSignal();

  return (
    <section className="min-h-[60vh] flex flex-col justify-center items-start space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative"
      >
        <h1 className="text-4xl md:text-6xl font-medium tracking-tight leading-tight">
          I build systems that{' '}
          <span
            className="text-accent inline-block relative cursor-default"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <AnimatePresence>
              {isHovered ? (
                <motion.span
                  key="adapt"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 top-0"
                >
                  adapt
                </motion.span>
              ) : (
                <motion.span
                  key="learn"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 top-0"
                >
                  learn
                </motion.span>
              )}
            </AnimatePresence>
            <span className="invisible">{isHovered ? 'adapt' : 'learn'}</span>
          </span>.
        </h1>

        {/* Signal annotation for headline */}
        <AnimatePresence>
          {showSignal && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="absolute -bottom-8 left-0 text-xs font-mono text-text/40"
            >
              <span className="text-accent mr-2">◉</span>
              This statement summarizes my design philosophy.
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="max-w-lg relative"
      >
        <p className="text-lg md:text-xl text-text/80 leading-relaxed">
          Designing for thinking, not scrolling.
          <br />
          Still learning. Still building.
        </p>

        {/* Signal annotation for subtext */}
        <AnimatePresence>
          {showSignal && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mt-4 text-xs font-mono text-text/30 flex items-center gap-4"
            >
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-500/60 rounded-full"></span>
                Last commit: 2026.01.19
              </span>
              <span className="text-text/20">•</span>
              <span className="text-text/20">This page is self-documenting.</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Hero;