'use client';

import { useState, type ComponentType } from 'react';
import { motion } from 'framer-motion';
import {
    AwardIcon,
    BotIcon,
    CalendarIcon,
    CheckCircleIcon,
    CloudIcon,
    CodeIcon,
    ContainerIcon,
    CpuIcon,
    DatabaseIcon,
    GitBranchIcon,
    GlobeIcon,
    GraduationCapIcon,
    LayersIcon,
    LayoutIcon,
    ServerIcon,
    ShieldCheckIcon,
    SparklesIcon,
    TerminalIcon,
    ZapIcon,
} from '@/components/Icons';

type IconComponent = ComponentType<{ className?: string }>;

interface SkillCategory {
    title: string;
    skills: string[];
    featured?: boolean;
    icon: IconComponent;
    iconColor: string;
}

const skillCategories: SkillCategory[] = [
    {
        title: 'AI & Agents',
        featured: true,
        icon: BotIcon,
        iconColor: 'text-cyan-400',
        skills: [
            'AI Agents',
            'Agent Orchestration',
            'Model Context Protocol (MCP)',
            'Tool Calling',
            'Generative AI',
            'LLMs',
            'OpenAI API',
            'Anthropic API',
            'Prompt Engineering',
            'RAG Pipelines',
            'LangChain',
        ],
    },
    {
        title: 'Backend & APIs',
        icon: ServerIcon,
        iconColor: 'text-emerald-400',
        skills: [
            'Python',
            'Node.js',
            'TypeScript',
            'JavaScript (ES6+)',
            'Express.js',
            'RESTful APIs',
            'GraphQL',
            'Apollo Server',
            'BFF Middleware',
            'Microservices',
            'API Contract Design',
            'User Authentication',
        ],
    },
    {
        title: 'Frontend',
        icon: LayoutIcon,
        iconColor: 'text-sky-400',
        skills: [
            'React',
            'Next.js',
            'Gatsby',
            'Redux Toolkit',
            'Redux-Saga',
            'D3.js',
            'HTML5',
            'CSS3/SCSS',
            'Styled Components',
            'Tailwind CSS',
        ],
    },
    {
        title: 'Architecture',
        icon: LayersIcon,
        iconColor: 'text-violet-400',
        skills: [
            'Distributed/Microservice Architecture',
            'Micro Frontends',
            'Module Federation',
            'Design Systems',
            'SSR',
            'SSG',
            'Performance Optimization',
            'i18n',
        ],
    },
    {
        title: 'Databases',
        icon: DatabaseIcon,
        iconColor: 'text-amber-400',
        skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase (Firestore real-time listeners)', 'Redis'],
    },
    {
        title: 'Cloud & DevOps',
        icon: CloudIcon,
        iconColor: 'text-orange-400',
        skills: [
            'AWS (S3, Lambda, CloudFront, EC2, IAM)',
            'Docker',
            'Kubernetes',
            'CI/CD',
            'GitHub Actions',
            'Jenkins',
            'Turborepo',
            'Nx Monorepo',
            'Webpack',
            'Vite',
            'Git',
        ],
    },
    {
        title: 'Testing & Quality',
        icon: ShieldCheckIcon,
        iconColor: 'text-rose-400',
        skills: ['Jest', 'Cypress', 'React Testing Library', 'TDD', 'WCAG 2.1 Accessibility', 'A/B Testing', 'Agile'],
    },
];

function getSkillIcon(skill: string, fallbackIcon: IconComponent): IconComponent {
    const s = skill.toLowerCase();
    if (s.includes('git') && !s.includes('github')) return GitBranchIcon;
    if (s.includes('github')) return GitBranchIcon;
    if (s.includes('docker') || s.includes('kubernetes')) return ContainerIcon;
    if (s.includes('aws') || s.includes('cloud')) return CloudIcon;
    if (s.includes('postgres') || s.includes('mysql') || s.includes('mongo') || s.includes('firebase') || s.includes('redis'))
        return DatabaseIcon;
    if (s.includes('agent') || s.includes('mcp') || s.includes('llm') || s.includes('openai') || s.includes('anthropic'))
        return BotIcon;
    if (s.includes('ai') || s.includes('prompt') || s.includes('rag') || s.includes('langchain')) return SparklesIcon;
    if (s.includes('performance') || s.includes('vite') || s.includes('webpack')) return ZapIcon;
    if (s.includes('python') || s.includes('typescript') || s.includes('javascript') || s.includes('html') || s.includes('css'))
        return CodeIcon;
    if (s.includes('ci/cd') || s.includes('terminal') || s.includes('node')) return TerminalIcon;
    if (s.includes('i18n')) return GlobeIcon;
    return fallbackIcon;
}

const certifications = [
    'Programming in HTML5 with JavaScript and CSS3',
    'Styled-Components',
    'CutShort Certified Javascript - Advanced',
    'Redux-Saga',
    'AI Tools Workshop',
];

const languages = [
    { lang: 'Hindi', proficiency: 'Native or Bilingual' },
    { lang: 'English', proficiency: 'Full Professional' },
    { lang: 'Punjabi', proficiency: 'Native or Bilingual' },
    { lang: 'French', proficiency: 'Professional Working' },
];

const education = [
    {
        degree: 'Bachelor of Technology',
        institution: 'Chandigarh Group of Colleges • Chandigarh, India',
        period: 'August 2013 - May 2017',
    },
    {
        degree: 'High Schooling',
        institution: 'Kendriya Vidyalaya',
        period: '2003 - 2013',
    },
];

export default function SkillsAndEducation() {
    const [activeFilter, setActiveFilter] = useState<string>('All');

    const visibleCategories =
        activeFilter === 'All'
            ? skillCategories
            : skillCategories.filter((cat) => cat.title === activeFilter);

    return (
        <section
            id="skills"
            className="scroll-mt-24 relative z-20 w-full py-24 md:py-32 px-6 md:px-12 flex flex-col items-center overflow-hidden bg-[#050508]"
        >
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="relative w-full max-w-6xl z-10"
            >
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <span className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-[0.2em] mb-2.5">
                            <CpuIcon className="w-3.5 h-3.5" />
                            <span>04 / Technical Foundations</span>
                        </span>
                        <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
                            Skills & Background
                        </h2>
                    </div>
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap gap-2 mb-8">
                    <button
                        type="button"
                        onClick={() => setActiveFilter('All')}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono transition-all border ${
                            activeFilter === 'All'
                                ? 'bg-white text-zinc-950 border-white font-semibold'
                                : 'bg-[#0b0b10] text-zinc-400 border-white/[0.08] hover:text-white hover:border-white/20'
                        }`}
                    >
                        <SparklesIcon className={`w-3.5 h-3.5 ${activeFilter === 'All' ? 'text-zinc-950' : 'text-cyan-400'}`} />
                        <span>All</span>
                    </button>

                    {skillCategories.map((cat) => {
                        const isSelected = activeFilter === cat.title;
                        const Icon = cat.icon;
                        return (
                            <button
                                key={cat.title}
                                type="button"
                                onClick={() => setActiveFilter(cat.title)}
                                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono transition-all border ${
                                    isSelected
                                        ? 'bg-white text-zinc-950 border-white font-semibold'
                                        : 'bg-[#0b0b10] text-zinc-400 border-white/[0.08] hover:text-white hover:border-white/20'
                                }`}
                            >
                                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-zinc-950' : cat.iconColor}`} />
                                <span>{cat.title}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Skills Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
                    {visibleCategories.map((category) => {
                        const CatIcon = category.icon;
                        return (
                            <div
                                key={category.title}
                                className={`p-6 rounded-3xl border transition-all duration-300 flex flex-col justify-between ${
                                    category.featured && activeFilter === 'All'
                                        ? 'md:col-span-2 lg:col-span-3 bg-gradient-to-br from-cyan-950/30 via-[#0b0b10] to-emerald-950/20 border-cyan-400/25 shadow-[inset_0_1px_0_rgba(34,211,238,0.15)]'
                                        : activeFilter !== 'All'
                                        ? 'md:col-span-2 lg:col-span-3 bg-[#0b0b10]/90 border-white/15'
                                        : 'bg-[#0b0b10]/90 border-white/[0.08] hover:border-white/[0.18] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]'
                                }`}
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2 mb-4">
                                        <h3 className="font-display text-lg font-bold text-white flex items-center gap-2.5">
                                            <span className="w-8 h-8 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center">
                                                <CatIcon className={`w-4 h-4 ${category.iconColor}`} />
                                            </span>
                                            <span>{category.title}</span>
                                        </h3>
                                        <span className="text-[11px] font-mono text-zinc-500">
                                            {category.skills.length} skills
                                        </span>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {category.skills.map((skill) => {
                                            const SkillIcon = getSkillIcon(skill, CatIcon);
                                            return (
                                                <span
                                                    key={skill}
                                                    className={`inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg border transition-colors ${
                                                        category.featured
                                                            ? 'text-cyan-100 bg-cyan-500/10 border-cyan-400/20 hover:border-cyan-400/40'
                                                            : 'text-zinc-300 bg-white/[0.03] border-white/[0.08] hover:border-white/20'
                                                    }`}
                                                >
                                                    <SkillIcon className={`w-3.5 h-3.5 ${category.iconColor} opacity-80`} />
                                                    <span>{skill}</span>
                                                </span>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Education, Certifications & Languages */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                    {/* Education */}
                    <div className="p-7 rounded-3xl border border-white/[0.08] bg-[#0b0b10]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] flex flex-col">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-400 block mb-1">
                                    Academic
                                </span>
                                <h3 className="font-display text-xl font-bold text-white">Education</h3>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center">
                                <GraduationCapIcon className="w-5 h-5 text-cyan-400" />
                            </div>
                        </div>
                        <div className="space-y-5">
                            {education.map((edu, idx) => (
                                <div key={idx} className="border-l border-cyan-400/40 pl-4 py-0.5">
                                    <h4 className="font-display text-base font-semibold text-white">
                                        {edu.degree}
                                    </h4>
                                    <p className="text-sm text-zinc-400 mt-0.5">{edu.institution}</p>
                                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 mt-1.5">
                                        <CalendarIcon className="w-3 h-3 text-cyan-400/70" />
                                        <span>{edu.period}</span>
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Certifications */}
                    <div className="p-7 rounded-3xl border border-white/[0.08] bg-[#0b0b10]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] flex flex-col">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 block mb-1">
                                    Credentials
                                </span>
                                <h3 className="font-display text-xl font-bold text-white">Certifications</h3>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-400/20 flex items-center justify-center">
                                <AwardIcon className="w-5 h-5 text-emerald-400" />
                            </div>
                        </div>
                        <ul className="space-y-3">
                            {certifications.map((cert) => (
                                <li
                                    key={cert}
                                    className="text-sm text-zinc-300 flex items-start gap-2.5 leading-snug"
                                >
                                    <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                    <span>{cert}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Languages */}
                    <div className="p-7 rounded-3xl border border-white/[0.08] bg-[#0b0b10]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] flex flex-col">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <span className="text-[11px] font-mono uppercase tracking-widest text-sky-400 block mb-1">
                                    Communication
                                </span>
                                <h3 className="font-display text-xl font-bold text-white">Languages</h3>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center">
                                <GlobeIcon className="w-5 h-5 text-sky-400" />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 gap-2.5">
                            {languages.map((item) => (
                                <div
                                    key={item.lang}
                                    className="flex justify-between items-center px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                                >
                                    <span className="inline-flex items-center gap-2 text-sm font-medium text-white">
                                        <GlobeIcon className="w-3.5 h-3.5 text-sky-400/80" />
                                        <span>{item.lang}</span>
                                    </span>
                                    <span className="text-xs font-mono text-zinc-400">{item.proficiency}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
