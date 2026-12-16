'use client';

import { motion, useTransform, MotionValue } from 'framer-motion';
import { RESUME_DOWNLOAD_URL } from '@/components/Navbar';

const heroStack = ['Python', 'AI Agents & MCP', 'Node.js / TypeScript', 'React & Next.js', 'AWS'];

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    // Beat 1: Hero identity (0 -> 0.25)
    const y1 = useTransform(scrollYProgress, [0, 0.24], [0, -70]);
    const opacity1 = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

    // Beat 2: End-to-end systems (0.25 -> 0.50)
    const y2 = useTransform(scrollYProgress, [0.22, 0.50], [60, -60]);
    const opacity2 = useTransform(scrollYProgress, [0.22, 0.32, 0.44, 0.52], [0, 1, 1, 0]);

    // Beat 3: AI Agents & Cloud (0.52 -> 0.78)
    const y3 = useTransform(scrollYProgress, [0.50, 0.78], [60, -60]);
    const opacity3 = useTransform(scrollYProgress, [0.50, 0.60, 0.72, 0.80], [0, 1, 1, 0]);

    // Beat 4: Transition to portfolio content (0.78 -> 1.0)
    const opacity4 = useTransform(scrollYProgress, [0.76, 0.88], [0, 1]);
    const y4 = useTransform(scrollYProgress, [0.76, 1.0], [40, 0]);

    // Scroll indicator fade out
    const hintOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0]);
    const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

    return (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none text-white">
            {/* Subtle architectural grid */}
            <div className="absolute inset-0 bg-grid-pattern opacity-35 pointer-events-none" />

            {/* Centered Story Container */}
            <div className="relative w-full max-w-5xl px-6 md:px-10 h-full flex items-center justify-center">
                {/* Beat 1: Hero */}
                <motion.div
                    style={{ y: y1, opacity: opacity1 }}
                    className="absolute inset-x-6 flex flex-col items-center justify-center text-center"
                >
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.12] backdrop-blur-md text-xs font-mono text-zinc-300 mb-6">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        <span>Lead Full Stack AI Engineer • 8+ Years • Bengaluru</span>
                    </div>

                    <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight leading-[0.95] bg-gradient-to-b from-white via-white to-zinc-400 bg-clip-text text-transparent mb-5">
                        Vineet Dhiman
                    </h1>

                    <p className="text-base sm:text-lg md:text-xl text-zinc-300 max-w-2xl leading-relaxed mb-7">
                        Architecting secure, scalable web platforms and production{' '}
                        <span className="text-cyan-300 font-medium">AI Agents, LLM workflows & MCP integrations</span>.
                    </p>

                    <div className="flex flex-wrap justify-center gap-2 mb-9">
                        {heroStack.map((item) => (
                            <span
                                key={item}
                                className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.09] text-xs font-mono text-zinc-300"
                            >
                                {item}
                            </span>
                        ))}
                    </div>

                    <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3.5">
                        <a
                            href="#experience"
                            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-zinc-950 text-sm font-semibold hover:bg-cyan-300 transition-all shadow-[0_0_30px_rgba(34,211,238,0.2)]"
                        >
                            <span>Explore Experience</span>
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="12" y1="5" x2="12" y2="19" />
                                <polyline points="19 12 12 19 5 12" />
                            </svg>
                        </a>
                        <a
                            href={RESUME_DOWNLOAD_URL}
                            download
                            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.06] border border-white/15 text-white text-sm font-semibold hover:bg-white/10 hover:border-white/30 backdrop-blur-md transition-all"
                        >
                            <span>Download Resume</span>
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="7 10 12 15 17 10" />
                                <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                        </a>
                    </div>
                </motion.div>

                {/* Beat 2 */}
                <motion.div
                    style={{ y: y2, opacity: opacity2 }}
                    className="absolute inset-x-6 md:inset-x-12 flex flex-col items-start justify-center"
                >
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-400 mb-3">
                        01 / Full-Stack Scale
                    </span>
                    <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold leading-tight max-w-2xl text-white">
                        Building & scaling end-to-end production systems.
                    </h2>
                    <p className="text-zinc-400 mt-4 max-w-lg text-base sm:text-lg">
                        From React Micro Frontends & Design Systems to Node.js BFF middleware and sub-200ms PostgreSQL microservices.
                    </p>
                </motion.div>

                {/* Beat 3 */}
                <motion.div
                    style={{ y: y3, opacity: opacity3 }}
                    className="absolute inset-x-6 md:inset-x-12 flex flex-col items-end justify-center text-right"
                >
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-400 mb-3">
                        02 / AI-Native Architecture
                    </span>
                    <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold leading-tight max-w-2xl text-white">
                        Architecting AI Agents, MCP & Cloud platforms.
                    </h2>
                    <p className="text-zinc-400 mt-4 max-w-lg text-base sm:text-lg">
                        Orchestrating multi-step Python agents, tool calling, and production GenAI features shipped in banking.
                    </p>
                </motion.div>

                {/* Beat 4 */}
                <motion.div
                    style={{ y: y4, opacity: opacity4 }}
                    className="absolute inset-x-6 flex flex-col items-center justify-center text-center"
                >
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-400 mb-3">
                        03 / Engineering Leadership
                    </span>
                    <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4 text-white">
                        Technical Leadership & Measurable Impact.
                    </h2>
                    <p className="text-base sm:text-lg text-zinc-400 max-w-xl">
                        KPI-driven mentorship, roadmap partnership, and high-velocity delivery across fintech, e-commerce, and healthcare.
                    </p>
                </motion.div>
            </div>

            {/* Bottom Progress Pill */}
            <motion.div
                style={{ opacity: useTransform(scrollYProgress, [0, 0.94], [1, 0]) }}
                className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5"
            >
                <motion.span
                    style={{ opacity: hintOpacity }}
                    className="text-[11px] font-mono uppercase tracking-[0.25em] text-zinc-400"
                >
                    Scroll to explore
                </motion.span>
                <div className="w-28 h-[2px] bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400"
                        style={{ width: progressWidth }}
                    />
                </div>
            </motion.div>
        </div>
    );
}
