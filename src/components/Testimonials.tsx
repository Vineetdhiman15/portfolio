'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { CheckCircleIcon, MessageIcon } from '@/components/Icons';

const testimonials = [
    {
        name: 'Heenal Sanghvi',
        role: 'Technical Product Manager',
        company: 'EY (ex-JMPC)',
        text: 'Vineet played a key role in shaping a system that was scalable, reliable, and genuinely enjoyable for developers to use. He is approachable, thoughtful, and always open to feedback. I highly recommend him to any team lucky enough to have him.',
    },
    {
        name: 'Fernanda Castillo Gómez',
        role: 'Lead Software Engineer',
        company: 'JP Morgan Chase & Co',
        text: 'I had the pleasure of working with Vineet as he contributed to the design system library I work on. He was always thoughtful in his approach, detail-oriented, and great to collaborate with. Vineet is a proactive and reliable frontend engineer.',
    },
    {
        name: 'Chaitanya Halbe',
        role: 'Frontend Software Engineer III',
        company: 'JP Morgan Chase & Co',
        text: 'His expertise was instrumental in delivering projects on time and achieving team goals. He is a confident, reliable developer and was a valuable asset to our team.',
    },
    {
        name: 'Aishwarya Mary',
        role: 'Software Engineer',
        company: 'Conga (ex-Publicis Sapient)',
        text: "I consider myself lucky to have worked under Vineet. His dedication to his craft is inspiring, and his ability to coach others is something I'll miss. He is multi-skilled, insightful, and has exceptional troubleshooting skills.",
    },
    {
        name: 'Vivek Malhan',
        role: 'Senior Software Engineer',
        company: 'GenAI Explorer',
        text: "A true 'Bug Killer' and React expert. Throughout Vineet's tenure, he consistently exhibited an impressive ability to identify and resolve complex software bugs, earning him a well-deserved reputation.",
    },
    {
        name: 'Siddharth Zinzuwadia',
        role: 'Senior Software Engineer',
        company: 'Publicis Sapient',
        text: 'Vineet Dhiman is a great professional to work with. He helped me a lot to get started and understand internal processes. His work ethics is immaculate and it is so easy to work together with him.',
    },
    {
        name: 'Mateen Shaikh',
        role: 'Co-Founder',
        company: 'Sitecore & Umbraco Partner',
        text: "Vineet is very sincere in his work and has immense dedication. He has a 'never let go' attitude. I had a great experience working with him on ReactJS projects; he has good understanding of technology.",
    },
    {
        name: 'Shubham Soni',
        role: 'Senior Software Engineer',
        company: 'Cognizant',
        text: 'If you are looking to work with someone who is not just a teammate but more of a friend and makes coding easy and fun, Vineet is that person. He manages everything amazingly.',
    },
    {
        name: 'Dhrumil Shah',
        role: 'Senior Software Engineer',
        company: 'Teammate',
        text: 'Vineet is one of the most valuable people I have ever met. Both smart and professional. Experienced, deadline oriented and intelligent person. Highly recommended.',
    },
    {
        name: 'Heena Begum',
        role: 'Front-end Developer',
        company: 'Northern Trust',
        text: 'He has a deep understanding of HTML5, CSS3, JavaScript, and front-end frameworks like React. He has an amazing ability to transform design concepts into visually appealing and responsive interfaces.',
    },
];

export default function Testimonials() {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scrollByCard = (direction: 'prev' | 'next') => {
        if (!scrollRef.current) return;
        const offset = direction === 'next' ? 420 : -420;
        scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    };

    return (
        <section
            id="testimonials"
            className="scroll-mt-24 relative z-20 w-full py-24 md:py-32 px-6 md:px-12 flex flex-col items-center bg-[#050508] overflow-hidden"
        >
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="w-full max-w-6xl z-10"
            >
                {/* Header + Controls */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
                    <div>
                        <span className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-[0.2em] mb-2.5">
                            <MessageIcon className="w-3.5 h-3.5" />
                            <span>05 / Endorsements</span>
                        </span>
                        <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
                            Trusted by Engineers & Leads
                        </h2>
                        <p className="text-sm md:text-base text-zinc-400 mt-3 max-w-xl">
                            Feedback from product managers, engineering leads, and teammates I’ve mentored and built systems alongside.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto">
                        <button
                            type="button"
                            onClick={() => scrollByCard('prev')}
                            aria-label="Previous testimonials"
                            className="w-10 h-10 rounded-full bg-[#0b0b10] border border-white/10 hover:border-white/25 text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
                        >
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="15 18 9 12 15 6" />
                            </svg>
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollByCard('next')}
                            aria-label="Next testimonials"
                            className="w-10 h-10 rounded-full bg-[#0b0b10] border border-white/10 hover:border-white/25 text-zinc-300 hover:text-white flex items-center justify-center transition-colors"
                        >
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="9 18 15 12 9 6" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Snap-scroll Carousel */}
                <div
                    ref={scrollRef}
                    className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {testimonials.map((t, i) => (
                        <article
                            key={i}
                            className="snap-start shrink-0 w-[85vw] sm:w-[390px] md:w-[420px] p-7 rounded-3xl bg-[#0b0b10]/90 border border-white/[0.08] hover:border-white/[0.18] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] flex flex-col justify-between gap-6 transition-colors"
                        >
                            <div>
                                <svg
                                    className="w-6 h-6 text-cyan-400/50 mb-4"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M11 7.05V11H7.5c0 2.04 1.15 3.41 3.12 4.11l-.88 1.84C6.9 15.86 5.5 13.76 5.5 10.7V7.05H11zm9 0V11h-3.5c0 2.04 1.15 3.41 3.12 4.11l-.88 1.84c-2.84-1.09-4.24-3.19-4.24-6.25V7.05H20z" />
                                </svg>
                                <p className="text-zinc-300 text-sm md:text-[15px] leading-relaxed">
                                    {t.text}
                                </p>
                            </div>

                            <div className="flex items-center justify-between gap-3 pt-5 border-t border-white/[0.06]">
                                <div className="flex items-center gap-3.5 min-w-0">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400/25 to-emerald-400/25 border border-white/15 flex items-center justify-center text-white font-display font-bold text-sm shrink-0">
                                        {t.name.charAt(0)}
                                    </div>
                                    <div className="min-w-0">
                                        <h4 className="font-display text-sm font-semibold text-white truncate">
                                            {t.name}
                                        </h4>
                                        <p className="text-xs font-mono text-cyan-300 truncate">{t.role}</p>
                                        <p className="text-[11px] text-zinc-500 truncate">{t.company}</p>
                                    </div>
                                </div>
                                <CheckCircleIcon className="w-4 h-4 text-emerald-400/70 shrink-0" />
                            </div>
                        </article>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
