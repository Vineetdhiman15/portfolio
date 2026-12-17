'use client';

import { motion, useTransform, MotionValue } from 'framer-motion';
import { RESUME_DOWNLOAD_URL } from '@/components/Navbar';
import {
    BotIcon,
    CloudIcon,
    CodeIcon,
    DownloadIcon,
    LayoutIcon,
    ServerIcon,
    SparklesIcon,
} from '@/components/Icons';

const heroStack = [
    { label: 'Python', icon: CodeIcon, color: 'text-amber-300' },
    { label: 'AI Agents & MCP', icon: BotIcon, color: 'text-cyan-300' },
    { label: 'Node.js / TypeScript', icon: ServerIcon, color: 'text-emerald-300' },
    { label: 'React & Next.js', icon: LayoutIcon, color: 'text-sky-300' },
    { label: 'AWS', icon: CloudIcon, color: 'text-orange-300' },
];

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    const yHero = useTransform(scrollYProgress, [0, 0.75], [0, -45]);
    const opacityHero = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
    const hintOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

    return (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none text-white">
            {/* Subtle architectural grid */}
            <div className="absolute inset-0 bg-grid-pattern opacity-35 pointer-events-none" />

            {/* Centered Hero */}
            <div className="relative w-full max-w-5xl px-6 md:px-10 h-full flex items-center justify-center">
                <motion.div
                    style={{ y: yHero, opacity: opacityHero }}
                    className="flex flex-col items-center justify-center text-center"
                >
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.12] backdrop-blur-md text-xs font-mono text-zinc-300 mb-6">
                        <SparklesIcon className="w-3.5 h-3.5 text-cyan-400" />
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
                        {heroStack.map((item) => {
                            const Icon = item.icon;
                            return (
                                <span
                                    key={item.label}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-xs font-mono text-zinc-200"
                                >
                                    <Icon className={`w-3.5 h-3.5 ${item.color}`} />
                                    <span>{item.label}</span>
                                </span>
                            );
                        })}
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
                            <DownloadIcon className="w-4 h-4" />
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Bottom Scroll Cue */}
            <motion.a
                href="#about"
                style={{ opacity: hintOpacity }}
                className="pointer-events-auto absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-400 hover:text-white transition-colors"
            >
                <span className="text-[11px] font-mono uppercase tracking-[0.25em]">
                    Scroll to explore
                </span>
                <div className="w-px h-6 bg-gradient-to-b from-cyan-400 to-transparent" />
            </motion.a>
        </div>
    );
}
