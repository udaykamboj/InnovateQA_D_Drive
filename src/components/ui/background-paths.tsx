"use client";

import { motion } from "framer-motion";

function FloatingPaths({ position }: { position: number }) {
    const paths = Array.from({ length: 36 }, (_, i) => ({
        id: i,
        d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
            380 - i * 5 * position
        } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
            152 - i * 5 * position
        } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
            684 - i * 5 * position
        } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
        color: `rgba(255,255,255,${0.1 + i * 0.03})`,
        width: 0.5 + i * 0.03,
    }));

    return (
        <div className="absolute inset-0 pointer-events-none">
            <svg
                className="w-full h-full text-white"
                viewBox="0 0 696 316"
                fill="none"
            >
                <title>Background Paths</title>
                {paths.map((path) => (
                    <motion.path
                        key={path.id}
                        d={path.d}
                        stroke="currentColor"
                        strokeWidth={path.width}
                        strokeOpacity={0.1 + path.id * 0.03}
                        initial={{ pathLength: 0.3, opacity: 0.6 }}
                        animate={{
                            pathLength: 1,
                            opacity: [0.3, 0.6, 0.3],
                            pathOffset: [0, 1, 0],
                        }}
                        transition={{
                            duration: 20 + Math.random() * 10,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    />
                ))}
            </svg>
        </div>
    );
}

interface BackgroundPathsProps {
    children?: React.ReactNode;
}

export function BackgroundPaths({ children }: BackgroundPathsProps) {
    return (
        <div className="relative min-h-[120vh] w-full flex items-center justify-center overflow-hidden" style={{ background: 'hsl(270 70% 12%)' }}>
            {/* Purple gradient overlay matching theme */}
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, hsl(270 80% 15%) 0%, hsl(280 70% 20%) 50%, hsl(270 60% 18%) 100%)' }} />
            
            <div className="absolute inset-0">
                <FloatingPaths position={1} />
                <FloatingPaths position={-1} />
            </div>

            <div className="relative z-10 w-full pt-20">
                {children}
            </div>

            {/* Cloud transition at bottom - dark to light */}
            <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none">
                <svg
                    className="absolute bottom-0 w-full h-32"
                    viewBox="0 0 1440 120"
                    preserveAspectRatio="none"
                    fill="none"
                >
                    <path
                        d="M0,120 L0,80 Q180,40 360,60 T720,50 T1080,70 T1440,60 L1440,120 Z"
                        fill="hsl(var(--background))"
                    />
                    <path
                        d="M0,120 L0,90 Q240,50 480,70 T960,55 T1440,75 L1440,120 Z"
                        fill="hsl(var(--background))"
                        fillOpacity="0.8"
                    />
                    <path
                        d="M0,120 L0,100 Q300,70 600,85 T1200,75 T1440,90 L1440,120 Z"
                        fill="hsl(var(--background))"
                        fillOpacity="0.6"
                    />
                </svg>
            </div>
        </div>
    );
}

interface AnimatedTitleProps {
    words: string[];
}

export function AnimatedTitle({ words }: AnimatedTitleProps) {
    return (
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold font-display tracking-tighter">
            {words.map((word, wordIndex) => (
                <span key={wordIndex} className="inline-block mr-4 last:mr-0">
                    {word.split("").map((letter, letterIndex) => (
                        <motion.span
                            key={letterIndex}
                            initial={{ y: 100, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{
                                delay: wordIndex * 0.1 + letterIndex * 0.03,
                                type: "spring",
                                stiffness: 150,
                                damping: 25,
                            }}
                            className="inline-block text-transparent bg-clip-text 
                                bg-gradient-to-b from-white to-white/80"
                        >
                            {letter}
                        </motion.span>
                    ))}
                </span>
            ))}
        </h1>
    );
}
