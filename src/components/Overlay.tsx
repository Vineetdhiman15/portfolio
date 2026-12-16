'use client';

import { motion, useTransform, MotionValue } from 'framer-motion';

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {

    // Section 1: Intro (My Name)
    // Visible from 0 to 0.2
    const y1 = useTransform(scrollYProgress, [0, 0.25], [0, -100]);
    const opacity1 = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

    // Section 2: "I build digital experiences."
    // Visible from 0.2 to 0.4
    const y2 = useTransform(scrollYProgress, [0.3, 0.5], [100, -100]);
    const opacity2 = useTransform(scrollYProgress, [0.3, 0.4, 0.5], [0, 1, 0]);

    // Section 3: "Bridging design and engineering."
    // Visible from 0.5 to 0.7
    const y3 = useTransform(scrollYProgress, [0.55, 0.75], [100, -100]);
    const opacity3 = useTransform(scrollYProgress, [0.55, 0.65, 0.75], [0, 1, 0]);

    // Section 4: Final Hint
    // Visible from 0.8 to 1.0
    const opacity4 = useTransform(scrollYProgress, [0.75, 0.85], [0, 1]);
    const y4 = useTransform(scrollYProgress, [0.75, 1.0], [50, 0]);

    // Initial scroll hint (pulsating arrow/text)
    const hintOpacity = useTransform(scrollYProgress, [0, 0.02], [1, 0]);

    // Progress percentage
    const progressText = useTransform(scrollYProgress, [0, 1], [0, 100]);
    const progressFormatted = useTransform(progressText, (v) => `${Math.round(v)}%`);

    return (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none text-white mix-blend-difference">

            {/* Scroll Progress & Hint */}
            <motion.div
                style={{ opacity: useTransform(scrollYProgress, [0, 0.95], [1, 0]) }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <motion.span className="text-[10px] font-mono opacity-50 mb-1">
                    {progressFormatted}
                </motion.span>
                <div className="w-[120px] h-[2px] bg-white/10 rounded-full overflow-hidden mb-4">
                    <motion.div
                        className="h-full bg-white"
                        style={{ width: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
                    />
                </div>
                <motion.div style={{ opacity: hintOpacity }} className="flex flex-col items-center gap-2">
                    <span className="text-xs uppercase tracking-[0.3em] font-light">Scroll to Explore</span>
                    <div className="w-[1px] h-8 bg-gradient-to-b from-white to-transparent" />
                </motion.div>
            </motion.div>

            {/* Container for centering items */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl px-8">

                {/* Section 1 */}
                <motion.div style={{ y: y1, opacity: opacity1 }} className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-2">
                        Vineet Dhiman
                    </h1>
                    <h2 className="text-xl md:text-3xl font-semibold tracking-tight text-cyan-400 mb-4 uppercase">
                        Lead Full Stack AI Engineer (8+ yrs)
                    </h2>
                    <p className="text-base md:text-lg font-light text-gray-300 mb-8 max-w-2xl">
                        Python • Node.js • TypeScript • React • AWS • AI Agents & MCP • GenAI / LLM & RAG
                    </p>
                    <a
                        href="https://drive.google.com/uc?export=download&id=1vZxShxwY7lO6y8IAnZkiWdgSuLIMuyEY"
                        className="pointer-events-auto px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-cyan-400 transition-colors shadow-lg shadow-cyan-500/10"
                        download
                    >
                        Download Resume
                    </a>
                </motion.div>

                {/* Section 2 */}
                <motion.div style={{ y: y2, opacity: opacity2 }} className="absolute inset-0 flex flex-col items-start justify-center left-10 md:left-20">
                    <h2 className="text-4xl md:text-6xl font-semibold leading-tight max-w-lg">
                        Building & scaling end-to-end production systems.
                    </h2>
                </motion.div>

                {/* Section 3 */}
                <motion.div style={{ y: y3, opacity: opacity3 }} className="absolute inset-0 flex flex-col items-end justify-center right-10 md:right-20 text-right">
                    <h2 className="text-4xl md:text-6xl font-semibold leading-tight max-w-lg">
                        Architecting AI Agents, Microservices & Cloud solutions.
                    </h2>
                </motion.div>

                {/* Section 4: Transition to content */}
                <motion.div style={{ y: y4, opacity: opacity4 }} className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
                        Technical Leadership & Innovation.
                    </h2>
                    <p className="text-lg md:text-xl text-gray-400">
                        Scroll down to explore my experience and impact.
                    </p>
                </motion.div>

            </div>
        </div>
    );
}
