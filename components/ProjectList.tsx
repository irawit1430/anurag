import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSignal } from './SignalContext';

interface Project {
    id: string;
    title: string;
    description: string;
    status: 'Building' | 'Shipped' | 'Iterating';
    link: string;
    personalNote: string;
    signalNote: string; // Brief system logic preview
    details: {
        why: string;
        logic: string;
        learned: string;
        failure: string;
    };
}

const projects: Project[] = [
    {
        id: '01',
        title: 'Voltava',
        description: 'Premium EV charging network interface for India\'s luxury electric market.',
        status: 'Building',
        link: 'https://voltava.in/',
        personalNote: 'This started as an interface experiment, became a system problem.',
        signalNote: 'Lounge-first architecture → human experience before hardware.',
        details: {
            why: 'Luxury EV owners experience "charging anxiety" not due to range, but due to experience quality.',
            logic: 'Prioritize lounge availability > charging speed. The system reserves the human experience first.',
            learned: 'Real-time hardware integration is messy. Optimistic UI updates are essential for perceived speed.',
            failure: 'Initial prototype assumed 100% reliable network. It failed. Added offline-first architecture.'
        }
    },
    {
        id: '02',
        title: 'Irawit',
        description: 'Social quiz platform powered by generative AI.',
        status: 'Shipped',
        link: 'https://irawit.netlify.app/',
        personalNote: 'Built while learning generative AI integration.',
        signalNote: 'Adaptive difficulty curve based on user performance history.',
        details: {
            why: 'Quizzes are static. Knowledge is dynamic. AI can bridge this gap.',
            logic: 'Generate questions based on user performance history. Adaptive difficulty curve.',
            learned: 'Prompt engineering is a form of logic design. Deterministic outputs are hard to guarantee.',
            failure: 'First version was too slow. Moved generation to edge functions to reduce latency.'
        }
    },
    {
        id: '03',
        title: 'Heleenski Foundation',
        description: 'Digital identity for a forward-thinking philanthropic initiative.',
        status: 'Shipped',
        link: 'https://heleenskifoundation.com/',
        personalNote: 'Designed to be quiet but impactful.',
        signalNote: 'Immutable content architecture → history is preserved.',
        details: {
            why: 'Philanthropy often feels loud. This needed to feel like a quiet, steady force.',
            logic: 'Minimalist CMS structure. Content is immutable once published to preserve history.',
            learned: 'Typography carries the weight of images when images are removed.',
            failure: 'Over-engineered the animation initially. Stripped it back to almost zero.'
        }
    }
];

const ProjectList: React.FC = () => {
    const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
    const [activeProject, setActiveProject] = useState<string | null>(null);
    const [expandedProject, setExpandedProject] = useState<string | null>(null);
    const mouseRef = useRef({ x: 0, y: 0 });
    const { showSignal, signalIntensity } = useSignal();

    useEffect(() => {
        const updateHoverState = (x: number, y: number) => {
            const element = document.elementFromPoint(x, y);
            if (!element) return;

            const projectRow = element.closest('[data-project-id]');
            if (projectRow) {
                const id = projectRow.getAttribute('data-project-id');
                setActiveProject(id);
            } else {
                setActiveProject(null);
            }
        };

        const moveCursor = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
            setCursorPos({ x: e.clientX, y: e.clientY });
            updateHoverState(e.clientX, e.clientY);
        };

        const handleScroll = () => {
            updateHoverState(mouseRef.current.x, mouseRef.current.y);
        };

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const toggleExpand = (id: string, e: React.MouseEvent) => {
        e.preventDefault();
        if (expandedProject === id) {
            setExpandedProject(null);
        } else {
            setExpandedProject(id);
        }
    };

    return (
        <section className="py-24 space-y-12 relative">
            <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
                <h2 className="text-sm font-medium text-text/60 uppercase tracking-widest">Systems I've Built</h2>
                <div className="flex items-center gap-4">
                    {/* Signal mode indicator */}
                    <AnimatePresence>
                        {showSignal && (
                            <motion.span
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                                className="text-xs font-mono text-accent/60"
                            >
                                Viewing system logic
                            </motion.span>
                        )}
                    </AnimatePresence>
                    <span className="text-xs text-text/40">03 / 12</span>
                </div>
            </div>

            <div className="space-y-0">
                {projects.map((project, index) => (
                    <div key={project.id} className="relative">
                        <motion.div
                            data-project-id={project.id}
                            onClick={(e) => toggleExpand(project.id, e)}
                            className={`group block py-8 border-b border-white/5 hover:border-accent/50 transition-colors duration-500 relative cursor-none ${expandedProject === project.id ? 'border-accent/50' : ''}`}
                            initial="initial"
                            whileHover="hover"
                        >
                            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                                <div className="flex items-baseline gap-6">
                                    {/* Signal indicator with pulse */}
                                    <span className="text-xs text-text/30 font-mono group-hover:text-accent transition-colors duration-300 relative">
                                        {showSignal ? (
                                            <motion.span
                                                animate={{ opacity: [1, 0.5, 1] }}
                                                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                                            >
                                                ◉
                                            </motion.span>
                                        ) : project.id}
                                    </span>
                                    <div className="relative">
                                        <h3 className="text-2xl md:text-3xl font-light group-hover:pl-4 transition-all duration-500 ease-out">
                                            {project.title}
                                        </h3>
                                        <span className="absolute bottom-0 left-0 w-full h-[1px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-8 opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="text-right">
                                        <p className="text-sm md:text-base font-light max-w-md text-right md:text-left">
                                            {project.description}
                                        </p>

                                        {/* Signal annotation - system logic preview */}
                                        <AnimatePresence>
                                            {showSignal ? (
                                                <motion.p
                                                    initial={{ opacity: 0, y: 5 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 5 }}
                                                    transition={{ duration: 0.3, delay: index * 0.1 }}
                                                    className="text-xs text-accent/70 mt-2 font-mono"
                                                >
                                                    <span className="text-accent/50 mr-1">↳</span>
                                                    {project.signalNote}
                                                </motion.p>
                                            ) : (
                                                <p className="text-xs text-accent/80 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 hidden md:block">
                                                    {project.personalNote}
                                                </p>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                    <span className="text-xs font-mono px-2 py-1 border border-white/10 rounded-full group-hover:border-accent/30 group-hover:text-accent group-hover:translate-x-1 transition-all duration-500">
                                        {project.status}
                                    </span>
                                </div>
                            </div>
                        </motion.div>

                        <AnimatePresence>
                            {expandedProject === project.id && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                    className="overflow-hidden"
                                >
                                    {/* Layered depth effect when signal is active */}
                                    <div
                                        className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm border-b border-white/5 relative"
                                        style={{
                                            backgroundColor: `rgba(255, 255, 255, ${0.02 + signalIntensity * 0.02})`,
                                            boxShadow: showSignal ? 'inset 0 1px 0 rgba(138, 28, 28, 0.1)' : 'none'
                                        }}
                                    >
                                        {/* Subtle left border when signal active */}
                                        {showSignal && (
                                            <motion.div
                                                initial={{ scaleY: 0 }}
                                                animate={{ scaleY: 1 }}
                                                className="absolute left-0 top-0 bottom-0 w-[2px] bg-accent/30 origin-top"
                                            />
                                        )}

                                        <div className="space-y-2">
                                            <h4 className="text-text/40 text-xs uppercase tracking-widest font-mono">Why</h4>
                                            <p className="text-text/80 leading-relaxed">{project.details.why}</p>
                                        </div>
                                        <div className="space-y-2">
                                            <h4 className="text-text/40 text-xs uppercase tracking-widest font-mono">System Logic</h4>
                                            <p className="text-text/80 leading-relaxed">{project.details.logic}</p>
                                        </div>
                                        <div className="space-y-2">
                                            <h4 className="text-text/40 text-xs uppercase tracking-widest font-mono">Learned</h4>
                                            <p className="text-text/80 leading-relaxed">{project.details.learned}</p>
                                        </div>
                                        <div className="space-y-6">
                                            <div className="space-y-2">
                                                <h4 className="text-accent/60 text-xs uppercase tracking-widest font-mono">Failure</h4>
                                                <p className="text-text/60 italic leading-relaxed">{project.details.failure}</p>
                                            </div>
                                            <a
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-accent hover:text-white transition-colors text-xs uppercase tracking-widest font-mono mt-4"
                                            >
                                                View System ↗
                                            </a>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>

            {/* Thinking Cursor */}
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-50 hidden md:block mix-blend-difference"
                animate={{
                    x: cursorPos.x + 20,
                    y: cursorPos.y + 20,
                    opacity: activeProject && !expandedProject ? 1 : 0
                }}
                transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
            >
                <span className="text-xs font-mono text-white tracking-widest uppercase">
                    {activeProject === expandedProject ? '' : 'Expand System'}
                </span>
            </motion.div>
        </section>
    );
};

export default ProjectList;
