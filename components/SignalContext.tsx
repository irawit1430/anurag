import React, { createContext, useContext, useState, useEffect } from 'react';

interface SignalContextType {
    showSignal: boolean;
    signalIntensity: number; // 0-1 for smooth transitions
    toggleSignal: () => void;
}

const SignalContext = createContext<SignalContextType | undefined>(undefined);

export const SignalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [showSignal, setShowSignal] = useState(false);
    const [signalIntensity, setSignalIntensity] = useState(0);

    // Smooth intensity transition when signal toggles
    useEffect(() => {
        const targetIntensity = showSignal ? 1 : 0;
        const step = showSignal ? 0.05 : -0.05;

        const animate = () => {
            setSignalIntensity(prev => {
                const next = prev + step;
                if ((step > 0 && next >= targetIntensity) || (step < 0 && next <= targetIntensity)) {
                    return targetIntensity;
                }
                return next;
            });
        };

        const interval = setInterval(animate, 16); // ~60fps

        return () => clearInterval(interval);
    }, [showSignal]);

    const toggleSignal = () => setShowSignal(prev => !prev);

    return (
        <SignalContext.Provider value={{ showSignal, signalIntensity, toggleSignal }}>
            {children}
        </SignalContext.Provider>
    );
};

export const useSignal = () => {
    const context = useContext(SignalContext);
    if (context === undefined) {
        throw new Error('useSignal must be used within a SignalProvider');
    }
    return context;
};
