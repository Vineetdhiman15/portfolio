'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
    AwardIcon,
    BriefcaseIcon,
    CalendarIcon,
    ListIcon,
    MapPinIcon,
    PanelLeftIcon,
    TerminalIcon,
    TrendingUpIcon,
} from '@/components/Icons';

interface ExperienceItem {
    company: string;
    role: string;
    period: string;
    location: string;
    logo?: string;
    highlights: string[];
    tech: string[];
    bullets: string[];
}

const experiences: ExperienceItem[] = [
    {
        company: 'Sberbank',
        role: 'Lead Software Engineer',
        period: 'Jan 2025 - Present',
        location: 'Bengaluru, India',
        logo: '/logos/sberbank.svg',
        highlights: ['+32% Conversion', '-40% Deploy Time', '<200ms APIs', '+28% GenAI Engagement', '+20% Velocity'],
        tech: ['Python', 'AI Agents', 'MCP', 'GenAI / LLMs', 'React', 'TypeScript', 'Micro Frontends (Module Federation)', 'Node.js', 'Express.js', 'PostgreSQL', 'AWS (S3, CloudFront, Lambda)', 'GitHub Actions'],
        bullets: [
            'Led the architecture of a full-stack digital banking platform, connecting backend microservices to React, TypeScript, and Micro Frontends (Module Federation); improved conversion rates by 32%.',
            'Spearheaded CI/CD pipelines using GitHub Actions and AWS (S3, CloudFront, Lambda), slashing deployment time by 40% and enabling zero-downtime releases.',
            'Engineered Node.js/Express.js microservice APIs backed by PostgreSQL for core banking operations, user authentication, and real-time financial data pipelines, achieving sub-200ms response times at scale.',
            'Shipped Python-based GenAI/LLM features to production, including intelligent chat and personalized financial recommendations, boosting engagement by 28%.',
            'Built AI agents in Python, orchestrating multi-step workflows and connecting LLMs to internal tools and data through MCP servers.',
            'Managed and developed 2 junior engineers, setting day-to-day priorities and giving regular feedback through TypeScript code reviews, pairing, and design sessions; lifted team velocity 20%.',
            'Set and tracked individual KPIs, using one-to-one reviews to guide each engineer’s growth.',
            'Partnered with product managers to prioritize the backlog, plan sprints, and track delivery against product goals.',
        ],
    },
    {
        company: 'JPMorgan Chase & Co.',
        role: 'Software Engineer III',
        period: 'Aug 2023 - Jan 2025',
        location: 'Bengaluru, India',
        logo: '/logos/jpmorgan.svg',
        highlights: ['+24% Deal Conversion', '20+ Salt Components', '-35% API Round-Trips', '+30% Page Load'],
        tech: ['React', 'TypeScript', 'Micro Frontends', 'Node.js', 'Express.js', 'BFF Middleware', 'Python', 'LLM Tooling', 'Salt Design System', 'REST APIs'],
        bullets: [
            'Drove delivery of a full-stack Commercial Real Estate platform with React, TypeScript, Micro Frontends, and Node.js services, lifting deal conversion by 24%; published 20+ components to the Salt Design System.',
            'Architected a Node.js/Express.js BFF middleware layer decoupling the frontend from 8+ upstream services, cutting API round-trips by 35% and improving page load by 30%.',
            'Automated backend data processing and service integration tasks with Python, streamlining engineering workflows.',
            'Pioneered LLM-assisted Python tooling to accelerate API documentation and developer workflows.',
            'Led cross-team collaboration with product managers and backend architects to drive REST API contract and data schema design.',
            'Worked with product managers to define requirements, prioritize the roadmap, and plan sprint deliverables.',
            'Guided engineers in day-to-day work through task planning, blocker removal, and regular feedback.',
            'Tracked delivery KPIs and shared progress, risks, and dependencies with stakeholders.',
        ],
    },
    {
        company: 'Cimpress',
        role: 'Senior Software Engineer',
        period: 'Nov 2022 - Aug 2023',
        location: 'Bengaluru, India',
        logo: '/logos/cimpress.svg',
        highlights: ['+10% Conversion', '-40% Duplicate UI', '85%+ E2E Coverage', '-30% Hotfixes'],
        tech: ['React', 'Gatsby', 'Python', 'OpenAI API', 'REST APIs', 'CDN Caching', 'Cypress E2E', 'AI Pair-Programming'],
        bullets: [
            'Integrated third-party REST APIs for product catalog, dynamic pricing, and multi-step checkout, ensuring graceful error handling and fallback states for high-traffic scenarios.',
            'Wrote Python scripts to validate and transform product catalog and pricing data, strengthening data reliability.',
            'Led full-stack delivery of Drukwerkdeal, the Netherlands’ largest print e-commerce platform, pairing React/Gatsby storefronts with REST API integrations; drove a 10% conversion uplift.',
            'Prototyped LLM-powered features with Python and the OpenAI API to enrich product catalog data.',
            'Architected a shared React component library used across 3 regional storefronts, reducing duplicated UI code by 40% and standardizing brand consistency.',
            'Authored comprehensive Cypress E2E suites covering 85%+ of critical user journeys, improving CI reliability and reducing regression-related hotfixes by 30%.',
            'Guided engineers through design reviews and pairing sessions, enforcing code quality and Git standards across cross-functional teams.',
            'Introduced CDN-level caching for static assets and shared component bundles across 3 storefronts, improving load-time consistency.',
            'Adopted AI pair-programming tools to speed up refactors and development on the component library.',
        ],
    },
    {
        company: 'Publicis Sapient',
        role: 'Senior Associate',
        period: 'Jan 2021 - Nov 2022',
        location: 'Gurugram, India',
        logo: '/logos/publicis.svg',
        highlights: ['+30% Organic Traffic', '+18% Checkout Completion', '-25% Support Time', '95% WCAG 2.1'],
        tech: ['Next.js', 'Node.js', 'MySQL', 'Firebase / Firestore', 'Redis', 'React Testing Library', 'WCAG 2.1 / ARIA'],
        bullets: [
            'Developed Node.js API integrations with shipping providers, payment gateways, and MySQL-backed order management systems, enabling real-time order tracking and status updates for end users.',
            'Launched a Firebase-backed Customer Service Help Module with real-time Firestore listeners, reducing average support resolution time by 25% through instant order visibility for service agents.',
            'Revamped checkout and cart journeys across Next.js UI and Node.js APIs, growing organic traffic 30% and checkout completion 18%.',
            'Achieved 95% WCAG 2.1/ARIA compliance through semantic HTML and React Testing Library test coverage, meeting enterprise accessibility requirements.',
            'Upskilled 4 junior developers through structured onboarding plans and bi-weekly 1:1 technical coaching.',
            'Implemented Redis-backed session caching for checkout, reducing repeated database reads during high-traffic sale periods.',
            'Optimized order-management API queries and cached shipment-status data, reducing backend load at peak traffic.',
            'Refactored complex modules to reduce technical debt and improve maintainability.',
        ],
    },
    {
        company: 'Globant',
        role: 'Software Engineer',
        period: 'Sep 2020 - Dec 2020',
        location: 'Pune, India',
        logo: '/logos/globant.svg',
        highlights: ['+40% Faster Load', '-20% Bounce Rate', '+25% Session Duration'],
        tech: ['React', 'Redux', 'Node.js', 'D3.js', 'REST APIs', 'ESLint', 'Figma'],
        bullets: [
            'Re-architected healthcare applications with React, Redux, and Node.js, achieving 40% faster page loads and a 20% lower bounce rate.',
            'Built patient analytics dashboards with D3.js and Node.js REST APIs, increasing average session duration by 25%.',
            'Partnered with UX designers to translate Figma prototypes into pixel-perfect, accessible React components across screen sizes.',
            'Built linting and pre-commit checks with ESLint that flagged issues before review, cutting manual review time.',
        ],
    },
    {
        company: 'Cognizant',
        role: 'Software Engineer',
        period: 'Feb 2018 - Aug 2020',
        location: 'Pune, India',
        logo: '/logos/cognizant.svg',
        highlights: ['-30% Bundle Size', '+22% TTI', '+30% Decision Speed', '-20% Prod Bugs'],
        tech: ['React', 'Node.js', 'Webpack', 'Vite', 'D3.js', 'Jest', 'TDD', 'ESLint / Prettier'],
        bullets: [
            'Delivered a mobile-first platform with React and Node.js services, increasing mobile traffic by 15% and engagement 25%.',
            'Modernized a legacy multi-page codebase with Webpack and Vite, cutting bundle size by 30% and Time to Interactive by 22%.',
            'Launched self-serve KPI reporting with Node.js APIs and D3.js, improving decision efficiency by 30%.',
            'Instituted TDD practices with Jest and enforced ESLint/Prettier standards, reducing production bugs by 20% over two release cycles.',
        ],
    },
    {
        company: 'Kansal Group',
        role: 'Design Engineer',
        period: 'Jul 2017 - Feb 2018',
        location: 'Mohali, Punjab, India',
        highlights: ['CAD Modeling', 'Prototyping', 'Material Optimization'],
        tech: ['CAD Modeling', 'Product Prototyping', 'Physical Testing', 'Technical Drawings'],
        bullets: [
            'Engineered detailed product models and technical drawings using specialized CAD software to ensure manufacturing precision.',
            'Researched advanced materials and optimized design methodologies to improve structural efficiency and durability.',
            'Developed and validated prototypes in collaboration with cross-functional design and procurement teams.',
        ],
    },
];

const internships = [
    { title: 'Philips Lighting', role: 'Intern', period: 'Jan 2017 - Jun 2017', location: 'Mohali, Punjab' },
    { title: 'Indian Air Force', role: 'Intern', period: 'Jan 2016 - Feb 2016', location: 'Chandigarh, India' },
    { title: 'Mahindra Group', role: 'Intern', period: 'May 2015 - Jun 2015', location: 'Mohali, Punjab' },
];

function ExperienceDetailCard({ exp }: { exp: ExperienceItem }) {
    return (
        <div className="p-7 md:p-9 rounded-3xl bg-[#0b0b10]/95 border border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] flex flex-col gap-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.07]">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    {exp.logo ? (
                        <div className="w-40 sm:w-44 h-16 bg-white rounded-2xl px-4 py-3 flex items-center justify-center shrink-0 shadow-md overflow-hidden">
                            <Image
                                src={exp.logo}
                                alt={`${exp.company} logo`}
                                width={160}
                                height={48}
                                className="w-full h-full object-contain"
                            />
                        </div>
                    ) : (
                        <div className="w-40 sm:w-44 h-16 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0 font-display font-bold text-sm tracking-wide text-zinc-200 px-3">
                            {exp.company}
                        </div>
                    )}
                    <div>
                        <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                            {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-cyan-300 mt-0.5">{exp.company}</p>
                    </div>
                </div>

                <div className="sm:text-right flex flex-row sm:flex-col items-center sm:items-end gap-3 sm:gap-1.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-zinc-200">
                        <CalendarIcon className="w-3 h-3 text-cyan-400" />
                        <span>{exp.period}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-zinc-500">
                        <MapPinIcon className="w-3 h-3 text-zinc-500" />
                        <span>{exp.location}</span>
                    </span>
                </div>
            </div>

            {/* Quantified Impact Strip */}
            {exp.highlights.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {exp.highlights.map((metric) => (
                        <span
                            key={metric}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono font-medium"
                        >
                            <TrendingUpIcon className="w-3 h-3 text-emerald-400" />
                            <span>{metric}</span>
                        </span>
                    ))}
                </div>
            )}

            {/* Bullets */}
            <ul className="space-y-3">
                {exp.bullets.map((bullet, idx) => (
                    <li
                        key={idx}
                        className="text-zinc-300 text-sm md:text-[15px] leading-relaxed flex items-start gap-3"
                    >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                        <span>{bullet}</span>
                    </li>
                ))}
            </ul>

            {/* Tech Tags */}
            <div className="pt-5 border-t border-white/[0.07] flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-zinc-500 mr-1">
                    <TerminalIcon className="w-3 h-3 text-cyan-400/80" />
                    <span>Stack:</span>
                </span>
                {exp.tech.map((t) => (
                    <span
                        key={t}
                        className="text-xs font-mono px-2.5 py-1 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.08]"
                    >
                        {t}
                    </span>
                ))}
            </div>
        </div>
    );
}

export default function Experience() {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [viewAll, setViewAll] = useState(true);

    const activeExp = experiences[selectedIndex];

    return (
        <section
            id="experience"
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
                {/* Section Header + View Switcher */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
                    <div>
                        <span className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-[0.2em] mb-2.5">
                            <BriefcaseIcon className="w-3.5 h-3.5" />
                            <span>02 / Career Journey</span>
                        </span>
                        <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
                            Professional Experience
                        </h2>
                    </div>

                    <div className="inline-flex p-1 rounded-full bg-[#0b0b10] border border-white/10 self-start sm:self-auto">
                        <button
                            type="button"
                            onClick={() => setViewAll(true)}
                            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono transition-colors ${viewAll
                                ? 'bg-white text-zinc-950 font-semibold'
                                : 'text-zinc-400 hover:text-white'
                                }`}
                        >
                            <ListIcon className="w-3.5 h-3.5" />
                            <span>All Roles ({experiences.length})</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setViewAll(false)}
                            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono transition-colors ${!viewAll
                                ? 'bg-white text-zinc-950 font-semibold'
                                : 'text-zinc-400 hover:text-white'
                                }`}
                        >
                            <PanelLeftIcon className="w-3.5 h-3.5" />
                            <span>Interactive View</span>
                        </button>
                    </div>
                </div>

                {/* Experience Body */}
                {viewAll ? (
                    <div className="grid grid-cols-1 gap-6">
                        {experiences.map((exp) => (
                            <ExperienceDetailCard key={exp.company} exp={exp} />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        {/* Left Selector Rail */}
                        <div className="lg:col-span-4 flex lg:flex-col gap-2.5 overflow-x-auto pb-2 lg:pb-0 lg:sticky lg:top-24">
                            {experiences.map((exp, index) => {
                                const isActive = index === selectedIndex;
                                return (
                                    <button
                                        key={exp.company}
                                        type="button"
                                        onClick={() => setSelectedIndex(index)}
                                        className={`relative shrink-0 lg:shrink text-left p-4 rounded-2xl border transition-all duration-200 flex items-center gap-3.5 min-w-[270px] lg:min-w-0 ${isActive
                                            ? 'bg-[#10121a] border-cyan-400/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                                            : 'bg-[#0b0b10]/60 border-white/[0.06] hover:border-white/15 hover:bg-[#0e1017]'
                                            }`}
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="exp-active-bar"
                                                className="hidden lg:block absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-cyan-400"
                                            />
                                        )}

                                        {exp.logo ? (
                                            <div className="w-28 h-12 bg-white rounded-xl px-3 py-2 flex items-center justify-center shrink-0 overflow-hidden">
                                                <Image
                                                    src={exp.logo}
                                                    alt={`${exp.company} logo`}
                                                    width={112}
                                                    height={40}
                                                    className="w-full h-full object-contain"
                                                />
                                            </div>
                                        ) : (
                                            <div className="w-28 h-12 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0 font-display font-bold text-xs text-zinc-300">
                                                {exp.company.split(' ')[0]}
                                            </div>
                                        )}

                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center justify-between gap-2">
                                                <span className={`font-display font-semibold text-sm truncate ${isActive ? 'text-white' : 'text-zinc-300'}`}>
                                                    {exp.company}
                                                </span>
                                            </div>
                                            <p className="text-xs text-zinc-400 truncate mt-0.5">{exp.role}</p>
                                            <p className="text-[11px] font-mono text-zinc-500 mt-1">{exp.period}</p>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Right Detail Panel */}
                        <div className="lg:col-span-8">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeExp.company}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <ExperienceDetailCard exp={activeExp} />
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                )}

                {/* Early Career Internships */}
                <div className="mt-16 pt-10 border-t border-white/[0.07]">
                    <div className="flex items-center justify-between mb-5">
                        <h3 className="font-display text-lg font-semibold text-zinc-200 inline-flex items-center gap-2">
                            <AwardIcon className="w-4 h-4 text-cyan-400" />
                            <span>Early Career Internships</span>
                        </h3>
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500">
                            <CalendarIcon className="w-3.5 h-3.5" />
                            <span>2015 - 2017</span>
                        </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {internships.map((intern) => (
                            <div
                                key={intern.title}
                                className="p-5 rounded-2xl bg-[#0b0b10]/70 border border-white/[0.07] hover:border-white/15 transition-colors flex flex-col justify-between gap-3"
                            >
                                <div>
                                    <h4 className="font-display text-base font-semibold text-white">
                                        {intern.title}
                                    </h4>
                                    <p className="text-xs font-mono text-cyan-400 mt-0.5">{intern.role}</p>
                                </div>
                                <div className="flex justify-between items-center text-[11px] font-mono text-zinc-500 pt-2 border-t border-white/[0.05]">
                                    <span className="inline-flex items-center gap-1">
                                        <CalendarIcon className="w-3 h-3" />
                                        <span>{intern.period}</span>
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                        <MapPinIcon className="w-3 h-3" />
                                        <span>{intern.location}</span>
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
