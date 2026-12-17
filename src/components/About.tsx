'use client';

import { motion } from 'framer-motion';
import {
    BotIcon,
    BriefcaseIcon,
    DatabaseIcon,
    LayoutIcon,
    ServerIcon,
    ShieldCheckIcon,
    SparklesIcon,
    TerminalIcon,
    TrendingUpIcon,
    UserIcon,
    UsersIcon,
    ZapIcon,
} from '@/components/Icons';

const highlights = [
    {
        title: 'AI Agents & GenAI',
        desc: 'AI Agents, Agent Orchestration, Model Context Protocol (MCP), RAG pipelines, LangChain, OpenAI & Anthropic APIs',
        icon: BotIcon,
        accent: 'text-cyan-400',
    },
    {
        title: 'Backend & APIs',
        desc: 'Python, Node.js, TypeScript, Express.js, RESTful APIs, GraphQL/Apollo, BFF Middleware, Microservices',
        icon: ServerIcon,
        accent: 'text-emerald-400',
    },
    {
        title: 'Frontend Architecture',
        desc: 'React, Next.js, Gatsby, Redux Toolkit/Saga, Micro Frontends (Module Federation), Design Systems',
        icon: LayoutIcon,
        accent: 'text-sky-400',
    },
    {
        title: 'Databases & Cloud',
        desc: 'PostgreSQL, MySQL, MongoDB, Firestore, Redis, AWS (S3, Lambda, CloudFront, EC2, IAM), Docker, Kubernetes',
        icon: DatabaseIcon,
        accent: 'text-amber-400',
    },
    {
        title: 'Engineering Leadership',
        desc: 'Clear priorities, individual KPIs, 1:1 reviews, code & design reviews, and roadmap/sprint planning with PMs',
        icon: UsersIcon,
        accent: 'text-violet-400',
    },
    {
        title: 'Quality & DevOps',
        desc: 'CI/CD (GitHub Actions, Jenkins), Turborepo, Nx Monorepo, Jest, Cypress, TDD, WCAG 2.1 Accessibility',
        icon: ShieldCheckIcon,
        accent: 'text-rose-400',
    },
];

const keyMetrics = [
    {
        stat: '8+ Yrs',
        label: 'Full-Stack & AI Experience',
        detail: 'Banking, Real Estate, E-Commerce & Health',
        icon: BriefcaseIcon,
        accent: 'text-cyan-400',
    },
    {
        stat: '+32%',
        label: 'Conversion Uplift',
        detail: 'Micro Frontends + Microservices @ Sberbank',
        icon: TrendingUpIcon,
        accent: 'text-emerald-400',
    },
    {
        stat: '+28%',
        label: 'GenAI Engagement',
        detail: 'Production LLM chat & recommendations',
        icon: SparklesIcon,
        accent: 'text-sky-400',
    },
    {
        stat: '-35%',
        label: 'API Round-Trips',
        detail: 'Node.js BFF decoupling 8+ services @ JPMC',
        icon: ZapIcon,
        accent: 'text-amber-400',
    },
];

export default function About() {
    return (
        <section
            id="about"
            className="scroll-mt-24 relative z-20 w-full py-24 md:py-32 px-6 md:px-12 flex flex-col items-center overflow-hidden bg-[#050508]"
        >
            <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="relative w-full max-w-6xl z-10"
            >
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <span className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-[0.2em] mb-2.5">
                            <UserIcon className="w-3.5 h-3.5" />
                            <span>01 / Executive Summary</span>
                        </span>
                        <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
                            About Me
                        </h2>
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs font-mono">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            Open to Full-Time
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300">
                            <UsersIcon className="w-3.5 h-3.5" />
                            Lead / EM
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-zinc-300">
                            <BriefcaseIcon className="w-3.5 h-3.5 text-zinc-400" />
                            Contract & Consulting
                        </span>
                    </div>
                </div>

                {/* Top Bento Row */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
                    {/* Narrative Bento Card */}
                    <div className="lg:col-span-7 p-7 md:p-9 rounded-3xl bg-[#0b0b10]/90 border border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] flex flex-col justify-between gap-6">
                        <div className="space-y-4 text-base md:text-[17px] text-zinc-300 leading-relaxed">
                            <p>
                                I’m <span className="text-white font-semibold">Vineet Dhiman</span>, a{' '}
                                <span className="text-cyan-300 font-medium">Lead Full Stack AI Engineer</span> with{' '}
                                <span className="text-white font-medium">8+ years</span> building secure, scalable web
                                platforms end to end - with{' '}
                                <span className="text-white font-medium">Python, Node.js/TypeScript, React, and AWS</span>{' '}
                                - across banking, commercial real estate, e-commerce, and healthcare (
                                <span className="text-white font-medium">
                                    Sberbank, JPMorgan Chase, Cimpress, Publicis Sapient
                                </span>
                                ).
                            </p>
                            <p>
                                I specialize in{' '}
                                <span className="text-emerald-300 font-medium">
                                    AI agent development, LLM orchestration, and MCP integrations
                                </span>{' '}
                                - building multi-step Python agents connected to internal tools and data via MCP
                                servers, and shipping GenAI/LLM features to production in banking.
                            </p>
                            <p className="text-zinc-400">
                                Alongside hands-on engineering, I lead engineers through clear priorities, individual
                                KPIs, one-to-one reviews, and pairing/design sessions, and partner with product managers
                                on roadmap, sprint planning, and delivery.
                            </p>
                        </div>

                        <div className="pt-4 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-400 shrink-0">
                                <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
                                <span>Core Stack</span>
                            </span>
                            <p className="text-xs font-mono text-zinc-300">
                                Python • Node.js • TypeScript • React • Next.js • AWS • AI Agents & MCP • PostgreSQL • Docker • K8s
                            </p>
                        </div>
                    </div>

                    {/* Metrics 2x2 Bento Grid */}
                    <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                        {keyMetrics.map((m, i) => {
                            const Icon = m.icon;
                            return (
                                <div
                                    key={i}
                                    className="p-6 rounded-3xl bg-[#0b0b10]/90 border border-white/[0.08] hover:border-white/[0.18] transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] flex flex-col justify-between"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                                            Impact 0{i + 1}
                                        </span>
                                        <div className="w-7 h-7 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center">
                                            <Icon className={`w-3.5 h-3.5 ${m.accent}`} />
                                        </div>
                                    </div>
                                    <div className="my-3">
                                        <div className="font-display text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-br from-white to-zinc-400 bg-clip-text text-transparent">
                                            {m.stat}
                                        </div>
                                        <div className="text-sm font-medium text-cyan-300 mt-1">{m.label}</div>
                                    </div>
                                    <p className="text-xs text-zinc-500 leading-snug">{m.detail}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Bottom Capabilities Bento Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {highlights.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={index}
                                className="group p-6 rounded-2xl bg-[#0b0b10]/75 border border-white/[0.07] hover:border-cyan-400/30 hover:bg-[#0e1017] transition-all duration-300"
                            >
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center group-hover:border-white/20 transition-colors">
                                        <Icon className={`w-4 h-4 ${item.accent}`} />
                                    </div>
                                    <h3 className="font-display text-white font-semibold text-base">{item.title}</h3>
                                </div>
                                <p className="text-xs md:text-[13px] text-zinc-400 leading-relaxed">{item.desc}</p>
                            </div>
                        );
                    })}
                </div>
            </motion.div>
        </section>
    );
}
