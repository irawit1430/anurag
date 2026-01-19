import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSignal } from './SignalContext';

const Footer: React.FC = () => {
    const { showSignal } = useSignal();

    return (
        <footer className="mt-24 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 text-sm text-text/60">
            <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-widest text-text/40 mb-4">System Status</h4>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="font-mono text-xs">Learning</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    <span className="font-mono text-xs">Building</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-white/20 rounded-full"></span>
                    <span className="font-mono text-xs">Iterating</span>
                </div>

                {/* Signal-revealed system info */}
                <AnimatePresence>
                    {showSignal && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.4 }}
                            className="pt-4 space-y-2 overflow-hidden"
                        >
                            <div className="h-px bg-white/5 mb-3"></div>
                            <p className="text-xs font-mono text-accent/60">
                                This site is a living system.
                            </p>
                            <p className="text-xs font-mono text-text/30">
                                React 18 • Vite 6 • Framer Motion • Lenis
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="flex flex-col items-end gap-2">
                <AnimatePresence mode="wait">
                    {showSignal ? (
                        <motion.p
                            key="signal"
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            transition={{ duration: 0.3 }}
                            className="font-mono text-xs text-accent/50"
                        >
                            ◉ Signal mode active
                        </motion.p>
                    ) : (
                        <motion.p
                            key="default"
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            transition={{ duration: 0.3 }}
                            className="font-mono text-xs opacity-50"
                        >
                            Last updated: 2026.01
                        </motion.p>
                    )}
                </AnimatePresence>
                <div className="flex gap-6 mt-2">
                    <a href="mailto:anuirawit@gmail.com" className="hover:text-accent transition-colors">Email</a>
                    <a href="https://github.com/irawit1430" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">GitHub</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
