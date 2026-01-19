import React, { useEffect, useRef, useCallback } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useSignal } from './SignalContext';

interface Node {
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
}

const BackgroundSystem: React.FC = () => {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
    const y2 = useTransform(scrollY, [0, 1000], [0, -150]);

    const smoothY1 = useSpring(y1, { stiffness: 50, damping: 20 });
    const smoothY2 = useSpring(y2, { stiffness: 50, damping: 20 });

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const nodesRef = useRef<Node[]>([]);
    const animationRef = useRef<number | null>(null);

    // Get signal state for reactive background
    const { signalIntensity } = useSignal();
    const signalRef = useRef(signalIntensity);

    // Update ref when signal changes (to avoid recreating animate callback)
    useEffect(() => {
        signalRef.current = signalIntensity;
    }, [signalIntensity]);

    const initNodes = useCallback((width: number, height: number): Node[] => {
        const nodeCount = Math.floor((width * height) / 25000);
        const nodes: Node[] = [];

        for (let i = 0; i < nodeCount; i++) {
            nodes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                radius: 1.5 + Math.random() * 1
            });
        }

        return nodes;
    }, []);

    const animate = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const width = canvas.width;
        const height = canvas.height;
        const nodes = nodesRef.current;
        const signal = signalRef.current;

        // Connection distance increases with signal
        const baseConnectionDistance = 150;
        const connectionDistance = baseConnectionDistance + signal * 50;

        // Opacity increases with signal (from 3-4% to 6-8%)
        const baseOpacity = 0.035;
        const opacityMultiplier = 1 + signal * 1.2;

        ctx.clearRect(0, 0, width, height);

        nodes.forEach(node => {
            node.x += node.vx;
            node.y += node.vy;

            if (node.x < -50) node.x = width + 50;
            if (node.x > width + 50) node.x = -50;
            if (node.y < -50) node.y = height + 50;
            if (node.y > height + 50) node.y = -50;
        });

        // Connecting lines with signal-reactive opacity and color
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectionDistance) {
                    const distanceOpacity = (1 - distance / connectionDistance) * 0.04 * opacityMultiplier;

                    // Subtle accent tint when signal is active
                    const r = Math.round(255 - signal * 117); // 255 -> 138
                    const g = Math.round(255 - signal * 227); // 255 -> 28
                    const b = Math.round(255 - signal * 227); // 255 -> 28

                    ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${distanceOpacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                    ctx.stroke();
                }
            }
        }

        // Nodes with signal-reactive opacity
        nodes.forEach(node => {
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${baseOpacity * opacityMultiplier})`;
            ctx.fill();
        });

        animationRef.current = requestAnimationFrame(animate);
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            nodesRef.current = initNodes(canvas.width, canvas.height);
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        animationRef.current = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('resize', handleResize);
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [initNodes, animate]);

    // Grid and dots opacity based on signal
    const gridOpacity = 0.025 + signalIntensity * 0.025;
    const dotsOpacity1 = 0.03 + signalIntensity * 0.03;
    const dotsOpacity2 = 0.02 + signalIntensity * 0.02;

    return (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none bg-background">
            {/* Canvas network */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
                style={{ zIndex: 1 }}
            />

            {/* Slow-moving grid */}
            <motion.div
                animate={{
                    backgroundPosition: ['0px 0px', '40px 40px']
                }}
                transition={{
                    duration: 60,
                    repeat: Infinity,
                    ease: 'linear'
                }}
                className="absolute inset-0"
                style={{
                    backgroundImage: `linear-gradient(to right, rgba(136, 136, 136, ${gridOpacity}) 1px, transparent 1px), linear-gradient(to bottom, rgba(136, 136, 136, ${gridOpacity}) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                    zIndex: 0
                }}
            />

            {/* Drifting dots layer 1 */}
            <motion.div
                style={{ y: smoothY1 }}
                className="absolute inset-0"
            >
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `radial-gradient(circle, rgba(255, 255, 255, ${dotsOpacity1}) 1px, transparent 1px)`,
                        backgroundSize: '60px 60px',
                        zIndex: 2
                    }}
                />
            </motion.div>

            {/* Drifting dots layer 2 */}
            <motion.div
                style={{ y: smoothY2 }}
                className="absolute inset-0"
            >
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `radial-gradient(circle, rgba(255, 255, 255, ${dotsOpacity2}) 1px, transparent 1px)`,
                        backgroundSize: '90px 90px',
                        backgroundPosition: '20px 20px',
                        zIndex: 2
                    }}
                />
            </motion.div>

            {/* Breathing gradient - more intense when signal active */}
            <motion.div
                animate={{
                    opacity: [0.02 + signalIntensity * 0.02, 0.03 + signalIntensity * 0.03, 0.02 + signalIntensity * 0.02],
                    scale: [1, 1.05, 1],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: 'easeInOut'
                }}
                className="absolute top-[-20%] left-[-20%] w-[140%] h-[140%] blur-3xl"
                style={{
                    background: 'radial-gradient(circle at center, #8a1c1c 0%, transparent 60%)',
                    zIndex: 3
                }}
            />
        </div>
    );
};

export default BackgroundSystem;
