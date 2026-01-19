import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSignal } from './SignalContext';

interface ThinkingTextProps {
    children: React.ReactNode;
    annotation: string;
}

const ThinkingText: React.FC<ThinkingTextProps> = ({ children, annotation }) => {
    const { showSignal } = useSignal();

    return (
        <span className="relative inline-block group cursor-help">
            <span className={`transition-colors duration-300 ${showSignal ? 'text-accent' : 'border-b border-white/20'}`}>
                {children}
            </span>

            <AnimatePresence>
                {showSignal && (
                    <motion.span
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 5, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 top-full mt-3 w-64 p-3 text-xs font-mono text-white bg-[#111] border border-white/20 shadow-xl rounded-md z-[100] pointer-events-none"
                    >
                        <span className="text-[#8a1c1c] mr-2">◉</span>
                        {annotation}
                    </motion.span>
                )}
            </AnimatePresence>

            {/* Hover fallback for non-signal mode */}
            {!showSignal && (
                <span className="absolute left-0 top-full mt-3 w-64 p-3 text-xs font-mono text-white bg-[#111] border border-white/20 shadow-xl rounded-md z-[100] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <span className="text-[#8a1c1c] mr-2">◉</span>
                    {annotation}
                </span>
            )}
        </span>
    );
};

export default ThinkingText;
