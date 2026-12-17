'use client';

import { motion } from 'framer-motion';
import {
    CheckCircleIcon,
    CompassIcon,
    CpuIcon,
    LayersIcon,
    UsersIcon,
} from '@/components/Icons';

const pillars = [
    {
        num: '01',
        title: 'Scalable Architecture',
        desc: 'I design systems, not just features. From Micro Frontends and Module Federation to BFF middleware and microservices, I build maintainable, decoupled architectures that scale cleanly.',
        accent: 'from-cyan-400/50',
        icon: LayersIcon,
        iconColor: 'text-cyan-400',
    },
    {
        num: '02',
        title: 'AI Agents & Automation',
        desc: 'I build Python AI agents, LLM orchestration, and MCP server integrations for production, while leveraging LLM-assisted workflows to accelerate documentation, testing, and refactoring.',
        accent: 'from-emerald-400/50',
        icon: CpuIcon,
        iconColor: 'text-emerald-400',
    },
    {
        num: '03',
        title: 'Product-Minded Leadership',
        desc: 'I lead engineers through clear priorities, individual KPIs, and regular feedback, partnering with product managers on roadmap, sprint planning, accessibility, and measurable user impact.',
        accent: 'from-sky-400/50',
        icon: UsersIcon,
        iconColor: 'text-sky-400',
    },
];

const principles = ['Clean Code', 'TDD', 'CI/CD', 'Accessibility (a11y)', 'Performance First', 'KPI-Driven Mentorship'];

export default function Philosophy() {
    return (
        <section
            id="philosophy"
            className="scroll-mt-24 relative z-20 w-full py-24 px-6 md:px-12 flex flex-col items-center bg-[#050508]"
        >
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="w-full max-w-6xl"
            >
                <div className="mb-12">
                    <span className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-[0.2em] mb-2.5">
                        <CompassIcon className="w-3.5 h-3.5" />
                        <span>03 / Engineering Principles</span>
                    </span>
                    <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
                        How I Lead & Build
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {pillars.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.num}
                                className="group relative p-7 rounded-3xl bg-[#0b0b10]/90 border border-white/[0.08] hover:border-white/[0.18] transition-all duration-300 overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                            >
                                <div className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${item.accent} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                                <div className="flex items-center justify-between mb-5">
                                    <span className="text-xs font-mono text-zinc-500">{item.num}</span>
                                    <div className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center group-hover:border-white/20 transition-colors">
                                        <Icon className={`w-4 h-4 ${item.iconColor}`} />
                                    </div>
                                </div>
                                <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-sm md:text-[15px] text-zinc-400 leading-relaxed">{item.desc}</p>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-10 pt-8 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Core Standards</p>
                    <div className="flex flex-wrap justify-center gap-2">
                        {principles.map((tag) => (
                            <span
                                key={tag}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/[0.08] text-zinc-300 text-xs font-mono bg-white/[0.03] hover:border-white/20 hover:text-white transition-colors"
                            >
                                <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-400/80" />
                                <span>{tag}</span>
                            </span>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
