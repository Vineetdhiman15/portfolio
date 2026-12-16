import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Experience() {
    const experiences = [
        {
            company: "Sberbank",
            role: "Lead Software Engineer",
            period: "Jan 2025 – Present",
            location: "Bengaluru, India",
            logo: "/logos/sberbank.svg",
            tech: ["Python", "AI Agents", "MCP", "GenAI / LLMs", "React", "TypeScript", "Micro Frontends (Module Federation)", "Node.js", "Express.js", "PostgreSQL", "AWS (S3, CloudFront, Lambda)", "GitHub Actions"],
            bullets: [
                "Led the architecture of a full-stack digital banking platform, connecting backend microservices to React, TypeScript, and Micro Frontends (Module Federation); improved conversion rates by 32%.",
                "Spearheaded CI/CD pipelines using GitHub Actions and AWS (S3, CloudFront, Lambda), slashing deployment time by 40% and enabling zero-downtime releases.",
                "Engineered Node.js/Express.js microservice APIs backed by PostgreSQL for core banking operations, user authentication, and real-time financial data pipelines, achieving sub-200ms response times at scale.",
                "Shipped Python-based GenAI/LLM features to production, including intelligent chat and personalized financial recommendations, boosting engagement by 28%.",
                "Built AI agents in Python, orchestrating multi-step workflows and connecting LLMs to internal tools and data through MCP servers.",
                "Managed and developed 2 junior engineers, setting day-to-day priorities and giving regular feedback through TypeScript code reviews, pairing, and design sessions; lifted team velocity 20%.",
                "Set and tracked individual KPIs, using one-to-one reviews to guide each engineer’s growth.",
                "Partnered with product managers to prioritize the backlog, plan sprints, and track delivery against product goals."
            ]
        },
        {
            company: "JPMorgan Chase & Co.",
            role: "Software Engineer III",
            period: "Aug 2023 – Jan 2025",
            location: "Bengaluru, India",
            logo: "/logos/jpmorgan.svg",
            tech: ["React", "TypeScript", "Micro Frontends", "Node.js", "Express.js", "BFF Middleware", "Python", "LLM Tooling", "Salt Design System", "REST APIs"],
            bullets: [
                "Drove delivery of a full-stack Commercial Real Estate platform with React, TypeScript, Micro Frontends, and Node.js services, lifting deal conversion by 24%; published 20+ components to the Salt Design System.",
                "Architected a Node.js/Express.js BFF middleware layer decoupling the frontend from 8+ upstream services, cutting API round-trips by 35% and improving page load by 30%.",
                "Automated backend data processing and service integration tasks with Python, streamlining engineering workflows.",
                "Pioneered LLM-assisted Python tooling to accelerate API documentation and developer workflows.",
                "Led cross-team collaboration with product managers and backend architects to drive REST API contract and data schema design.",
                "Worked with product managers to define requirements, prioritize the roadmap, and plan sprint deliverables.",
                "Guided engineers in day-to-day work through task planning, blocker removal, and regular feedback.",
                "Tracked delivery KPIs and shared progress, risks, and dependencies with stakeholders."
            ]
        },
        {
            company: "Cimpress",
            role: "Senior Software Engineer",
            period: "Nov 2022 – Aug 2023",
            location: "Bengaluru, India",
            logo: "/logos/cimpress.svg",
            tech: ["React", "Gatsby", "Python", "OpenAI API", "REST APIs", "CDN Caching", "Cypress E2E", "AI Pair-Programming"],
            bullets: [
                "Integrated third-party REST APIs for product catalog, dynamic pricing, and multi-step checkout, ensuring graceful error handling and fallback states for high-traffic scenarios.",
                "Wrote Python scripts to validate and transform product catalog and pricing data, strengthening data reliability.",
                "Led full-stack delivery of Drukwerkdeal, the Netherlands’ largest print e-commerce platform, pairing React/Gatsby storefronts with REST API integrations; drove a 10% conversion uplift.",
                "Prototyped LLM-powered features with Python and the OpenAI API to enrich product catalog data.",
                "Architected a shared React component library used across 3 regional storefronts, reducing duplicated UI code by 40% and standardizing brand consistency.",
                "Authored comprehensive Cypress E2E suites covering 85%+ of critical user journeys, improving CI reliability and reducing regression-related hotfixes by 30%.",
                "Guided engineers through design reviews and pairing sessions, enforcing code quality and Git standards across cross-functional teams.",
                "Introduced CDN-level caching for static assets and shared component bundles across 3 storefronts, improving load-time consistency.",
                "Adopted AI pair-programming tools to speed up refactors and development on the component library."
            ]
        },
        {
            company: "Publicis Sapient",
            role: "Senior Associate",
            period: "Jan 2021 – Nov 2022",
            location: "Gurugram, India",
            logo: "/logos/publicis.svg",
            tech: ["Next.js", "Node.js", "MySQL", "Firebase / Firestore", "Redis", "React Testing Library", "WCAG 2.1 / ARIA"],
            bullets: [
                "Developed Node.js API integrations with shipping providers, payment gateways, and MySQL-backed order management systems, enabling real-time order tracking and status updates for end users.",
                "Launched a Firebase-backed Customer Service Help Module with real-time Firestore listeners, reducing average support resolution time by 25% through instant order visibility for service agents.",
                "Revamped checkout and cart journeys across Next.js UI and Node.js APIs, growing organic traffic 30% and checkout completion 18%.",
                "Achieved 95% WCAG 2.1/ARIA compliance through semantic HTML and React Testing Library test coverage, meeting enterprise accessibility requirements.",
                "Upskilled 4 junior developers through structured onboarding plans and bi-weekly 1:1 technical coaching.",
                "Implemented Redis-backed session caching for checkout, reducing repeated database reads during high-traffic sale periods.",
                "Optimized order-management API queries and cached shipment-status data, reducing backend load at peak traffic.",
                "Refactored complex modules to reduce technical debt and improve maintainability."
            ]
        },
        {
            company: "Globant",
            role: "Software Engineer",
            period: "Sep 2020 – Dec 2020",
            location: "Pune, India",
            logo: "/logos/globant.svg",
            tech: ["React", "Redux", "Node.js", "D3.js", "REST APIs", "ESLint", "Figma"],
            bullets: [
                "Re-architected healthcare applications with React, Redux, and Node.js, achieving 40% faster page loads and a 20% lower bounce rate.",
                "Built patient analytics dashboards with D3.js and Node.js REST APIs, increasing average session duration by 25%.",
                "Partnered with UX designers to translate Figma prototypes into pixel-perfect, accessible React components across screen sizes.",
                "Built linting and pre-commit checks with ESLint that flagged issues before review, cutting manual review time."
            ]
        },
        {
            company: "Cognizant",
            role: "Software Engineer",
            period: "Feb 2018 – Aug 2020",
            location: "Pune, India",
            logo: "/logos/cognizant.svg",
            tech: ["React", "Node.js", "Webpack", "Vite", "D3.js", "Jest", "TDD", "ESLint / Prettier"],
            bullets: [
                "Delivered a mobile-first platform with React and Node.js services, increasing mobile traffic by 15% and engagement 25%.",
                "Modernized a legacy multi-page codebase with Webpack and Vite, cutting bundle size by 30% and Time to Interactive by 22%.",
                "Launched self-serve KPI reporting with Node.js APIs and D3.js, improving decision efficiency by 30%.",
                "Instituted TDD practices with Jest and enforced ESLint/Prettier standards, reducing production bugs by 20% over two release cycles."
            ]
        },
        {
            company: "Kansal Group",
            role: "Design Engineer",
            period: "Jul 2017 – Feb 2018",
            location: "Mohali, Punjab, India",
            tech: ["CAD Modeling", "Product Prototyping", "Physical Testing", "Technical Drawings"],
            bullets: [
                "Engineered detailed product models and technical drawings using specialized CAD software to ensure manufacturing precision.",
                "Researched advanced materials and optimized design methodologies to improve structural efficiency and durability.",
                "Developed and validated prototypes in collaboration with cross-functional design and procurement teams."
            ]
        }
    ];

    const internships = [
        { title: "Philips Lighting", role: "Intern", period: "Jan 2017 – Jun 2017", location: "Mohali, Punjab" },
        { title: "Indian Air Force", role: "Intern", period: "Jan 2016 – Feb 2016", location: "Chandigarh, India" },
        { title: "Mahindra Group", role: "Intern", period: "May 2015 – Jun 2015", location: "Mohali, Punjab" }
    ];

    return (
        <section className="relative z-20 w-full min-h-screen py-32 px-6 md:px-12 flex flex-col items-center overflow-hidden bg-[#0a0a0a]">
            {/* Background Glows */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[20%] right-[-10%] w-[800px] h-[800px] rounded-full bg-cyan-900/10 blur-[150px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-purple-900/10 blur-[120px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative w-full max-w-7xl z-10"
            >
                <div className="mb-16">
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block mb-2">Career Journey</span>
                    <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">Professional Experience</h2>
                </div>

                <div className="grid grid-cols-1 gap-10 w-full">
                    {experiences.map((exp, index) => (
                        <div
                            key={index}
                            className="group relative flex flex-col md:flex-row justify-between p-8 md:p-10 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg transition-all duration-500 hover:border-cyan-500/40 hover:bg-white/10"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />

                            <div className="z-10 md:w-1/3 mb-6 md:mb-0 flex flex-row gap-5 items-start pr-4">
                                {exp.logo && (
                                    <div className="w-16 h-16 bg-white rounded-2xl p-2.5 flex items-center justify-center shrink-0 shadow-lg shadow-cyan-900/20 relative overflow-hidden">
                                        <Image
                                            src={exp.logo}
                                            alt={`${exp.company} logo`}
                                            fill
                                            className="object-contain p-2.5"
                                        />
                                    </div>
                                )}
                                <div className="flex flex-col">
                                    <span className="text-xs font-mono text-cyan-400 mb-1.5 block uppercase tracking-wider">{exp.period}</span>
                                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-cyan-200 transition-colors">{exp.company}</h3>
                                    <p className="text-base text-gray-300 font-semibold">{exp.role}</p>
                                    <p className="text-xs text-gray-500 mt-1">{exp.location}</p>
                                </div>
                            </div>

                            <div className="z-10 md:w-2/3 md:pl-8 md:border-l border-white/10 flex flex-col justify-between">
                                <ul className="space-y-3 mb-6">
                                    {exp.bullets.map((bullet, bIdx) => (
                                        <li key={bIdx} className="text-gray-300 text-sm md:text-base leading-relaxed flex items-start gap-3">
                                            <span className="text-cyan-400 font-bold text-lg leading-none mt-1">•</span>
                                            <span>{bullet}</span>
                                        </li>
                                    ))}
                                </ul>

                                {exp.tech && (
                                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                                        {exp.tech.map((t, tIdx) => (
                                            <span key={tIdx} className="text-xs font-mono px-2.5 py-1 rounded-md bg-black/40 text-cyan-300 border border-cyan-500/20">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Early Career Internships */}
                <div className="mt-20 pt-12 border-t border-white/10">
                    <h3 className="text-2xl font-bold text-white mb-6">Early Career Internships</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {internships.map((intern, idx) => (
                            <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all">
                                <h4 className="text-lg font-semibold text-white mb-1">{intern.title}</h4>
                                <p className="text-sm text-cyan-400 font-medium mb-2">{intern.role}</p>
                                <div className="flex justify-between items-center text-xs font-mono text-gray-400">
                                    <span>{intern.period}</span>
                                    <span>{intern.location}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </motion.div>
        </section>
    );
}
