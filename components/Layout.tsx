import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LayoutProps {
    children: React.ReactNode;
}

import BackgroundSystem from './BackgroundSystem';
import { SignalProvider, useSignal } from './SignalContext';

const SignalToggle: React.FC = () => {
    const { showSignal, toggleSignal } = useSignal();
    const [showHint, setShowHint] = useState(false);
    const [hasInteracted, setHasInteracted] = useState(false);

    // Show hint after 3 seconds on first visit
    useEffect(() => {
        const visited = localStorage.getItem('signal-visited');
        if (!visited) {
            const timer = setTimeout(() => setShowHint(true), 3000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleToggle = () => {
        toggleSignal();
        setShowHint(false);
        if (!hasInteracted) {
            setHasInteracted(true);
            localStorage.setItem('signal-visited', 'true');
        }
    };

    // Keyboard handler
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleToggle();
        }
    };

    return (
        <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-2">
            {/* Hint text */}
            <AnimatePresence>
                {showHint && !showSignal && (
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        transition={{ duration: 0.4 }}
                        className="text-xs font-mono text-text/30 mr-2"
                    >
                        See inside the system ↓
                    </motion.span>
                )}
            </AnimatePresence>

            <button
                onClick={handleToggle}
                onKeyDown={handleKeyDown}
                role="switch"
                aria-checked={showSignal}
                aria-label={showSignal ? 'Hide system signal' : 'Show system signal'}
                style={{
                    backgroundColor: showSignal ? '#8a1c1c' : 'transparent',
                    borderColor: showSignal ? '#8a1c1c' : 'rgba(255,255,255,0.1)'
                }}
                className={`
                    flex items-center gap-3 text-xs font-mono transition-all duration-300 
                    px-4 py-2 rounded-full border outline-none
                    focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 focus:ring-offset-background
                    ${showSignal
                        ? 'text-white'
                        : 'text-text/40 hover:text-accent hover:border-accent/50'
                    }
                `}
            >
                <span className="relative">
                    {showSignal ? '◉' : '○'}
                    {/* Pulse effect when active */}
                    {showSignal && (
                        <motion.span
                            className="absolute inset-0 rounded-full bg-white/20"
                            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        />
                    )}
                </span>
                <span>{showSignal ? 'Signal Detected' : 'Enable Signal'}</span>
            </button>
        </div>
    );
};

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <SignalProvider>
            <div className="min-h-screen text-text selection:bg-accent selection:text-white font-sans relative">
                <BackgroundSystem />
                <SignalToggle />
                <div className="max-w-4xl mx-auto px-6 md:px-12 py-12 md:py-24 relative z-10">
                    {children}
                </div>
            </div>
        </SignalProvider>
    );
};

export default Layout;
