'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface SkillCategory {
    title: string;
    skills: string[];
    featured?: boolean;
}

const skillCategories: SkillCategory[] = [
    {
        title: 'AI & Agents',
        featured: true,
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
        skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase (Firestore real-time listeners)', 'Redis'],
    },
    {
        title: 'Cloud & DevOps',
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
        skills: ['Jest', 'Cypress', 'React Testing Library', 'TDD', 'WCAG 2.1 Accessibility', 'A/B Testing', 'Agile'],
    },
];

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
        period: 'August 2013 – May 2017',
    },
    {
        degree: 'High Schooling',
        institution: 'Kendriya Vidyalaya',
        period: '2003 – 2013',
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
                        <span className="text-xs font-mono text-cyan-400 uppercase tracking-[0.2em] block mb-2.5">
                            04 / Technical Foundations
                        </span>
                        <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
                            Skills & Background
                        </h2>
                    </div>
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap gap-2 mb-8">
                    {['All', ...skillCategories.map((c) => c.title)].map((tab) => {
                        const isSelected = activeFilter === tab;
                        return (
                            <button
                                key={tab}
                                type="button"
                                onClick={() => setActiveFilter(tab)}
                                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all border ${
                                    isSelected
                                        ? 'bg-white text-zinc-950 border-white font-semibold'
                                        : 'bg-[#0b0b10] text-zinc-400 border-white/[0.08] hover:text-white hover:border-white/20'
                                }`}
                            >
                                {tab}
                            </button>
                        );
                    })}
                </div>

                {/* Skills Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
                    {visibleCategories.map((category) => (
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
                                        {category.featured && (
                                            <span className="w-2 h-2 rounded-full bg-cyan-400" />
                                        )}
                                        {category.title}
                                    </h3>
                                    <span className="text-[11px] font-mono text-zinc-500">
                                        {category.skills.length} skills
                                    </span>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className={`text-xs font-mono px-3 py-1.5 rounded-lg border transition-colors ${
                                                category.featured
                                                    ? 'text-cyan-100 bg-cyan-500/10 border-cyan-400/20 hover:border-cyan-400/40'
                                                    : 'text-zinc-300 bg-white/[0.03] border-white/[0.08] hover:border-white/20'
                                            }`}
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Education, Certifications & Languages */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                    {/* Education */}
                    <div className="p-7 rounded-3xl border border-white/[0.08] bg-[#0b0b10]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] flex flex-col">
                        <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-400 mb-1">
                            Academic
                        </span>
                        <h3 className="font-display text-xl font-bold text-white mb-6">Education</h3>
                        <div className="space-y-5">
                            {education.map((edu, idx) => (
                                <div key={idx} className="border-l border-cyan-400/40 pl-4 py-0.5">
                                    <h4 className="font-display text-base font-semibold text-white">
                                        {edu.degree}
                                    </h4>
                                    <p className="text-sm text-zinc-400 mt-0.5">{edu.institution}</p>
                                    <span className="text-xs font-mono text-zinc-500 mt-1.5 block">
                                        {edu.period}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Certifications */}
                    <div className="p-7 rounded-3xl border border-white/[0.08] bg-[#0b0b10]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] flex flex-col">
                        <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 mb-1">
                            Credentials
                        </span>
                        <h3 className="font-display text-xl font-bold text-white mb-6">Certifications</h3>
                        <ul className="space-y-3">
                            {certifications.map((cert) => (
                                <li
                                    key={cert}
                                    className="text-sm text-zinc-300 flex items-start gap-2.5 leading-snug"
                                >
                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                                    <span>{cert}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Languages */}
                    <div className="p-7 rounded-3xl border border-white/[0.08] bg-[#0b0b10]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] flex flex-col">
                        <span className="text-[11px] font-mono uppercase tracking-widest text-sky-400 mb-1">
                            Communication
                        </span>
                        <h3 className="font-display text-xl font-bold text-white mb-6">Languages</h3>
                        <div className="grid grid-cols-1 gap-2.5">
                            {languages.map((item) => (
                                <div
                                    key={item.lang}
                                    className="flex justify-between items-center px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                                >
                                    <span className="text-sm font-medium text-white">{item.lang}</span>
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
