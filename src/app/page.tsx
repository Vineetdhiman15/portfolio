'use client';

import { useState } from 'react';
import Navbar, { RESUME_DOWNLOAD_URL } from '@/components/Navbar';
import ScrollyCanvas from '@/components/ScrollyCanvas';
import Overlay from '@/components/Overlay';
import About from '@/components/About';
import Experience from '@/components/Projects';
import Philosophy from '@/components/Philosophy';
import SkillsAndEducation from '@/components/SkillsAndEducation';
import Testimonials from '@/components/Testimonials';
import {
    CalendarIcon,
    CheckIcon,
    CopyIcon,
    DownloadIcon,
    ExternalLinkIcon,
    LinkedInIcon,
    MailIcon,
    MapPinIcon,
    MessageIcon,
    PhoneIcon,
    SparklesIcon,
} from '@/components/Icons';

const EMAIL = 'vineetdhiman15@gmail.com';

const socialLinks = [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/vineetdhiman0', external: true, icon: LinkedInIcon },
    { label: 'Topmate', href: 'https://topmate.io/vineetdhiman', external: true, icon: SparklesIcon },
    { label: 'Calendly', href: 'https://calendly.com/vineetdhiman15/30min', external: true, icon: CalendarIcon },
    { label: 'WhatsApp', href: 'https://wa.me/919780634425', external: true, icon: MessageIcon },
    { label: '+91-9780634425', href: 'tel:+919780634425', external: false, icon: PhoneIcon },
];

export default function Home() {
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${EMAIL}`;
        }
    };

    return (
        <main className="w-full bg-[#050508] flex flex-col items-center">
            <Navbar />

            {/* Hero Scroll Sequence */}
            <ScrollyCanvas frameCount={120}>
                {({ scrollYProgress }) => <Overlay scrollYProgress={scrollYProgress} />}
            </ScrollyCanvas>

            {/* About Section */}
            <About />

            {/* Experience Section */}
            <Experience />

            {/* Engineering Philosophy */}
            <Philosophy />

            {/* Skills & Education */}
            <SkillsAndEducation />

            {/* Testimonials */}
            <Testimonials />

            {/* Modern Contact / Footer CTA */}
            <footer
                id="contact"
                className="scroll-mt-24 relative w-full py-24 px-6 md:px-12 bg-[#050508] border-t border-white/[0.07] flex flex-col items-center overflow-hidden"
            >
                <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

                <div className="relative z-10 w-full max-w-5xl rounded-3xl p-8 sm:p-12 md:p-14 bg-gradient-to-b from-[#0e1118] to-[#090a0f] border border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] text-center flex flex-col items-center">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-mono mb-6">
                        <MapPinIcon className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Bengaluru, India • Available for Leadership & AI Engineering</span>
                    </div>

                    <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight max-w-2xl mb-4">
                        Let’s build intelligent systems together.
                    </h2>
                    <p className="text-zinc-400 text-sm sm:text-base max-w-xl mb-8 leading-relaxed">
                        Open to Lead Full Stack AI Engineer, Engineering Manager, and high-impact advisory opportunities.
                    </p>

                    {/* Primary Actions */}
                    <div className="flex flex-wrap items-center justify-center gap-3.5 mb-10">
                        <a
                            href={`mailto:${EMAIL}`}
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-zinc-950 text-sm font-semibold hover:bg-cyan-300 transition-colors"
                        >
                            <MailIcon className="w-4 h-4" />
                            <span>Email Me</span>
                        </a>

                        <button
                            type="button"
                            onClick={handleCopyEmail}
                            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/[0.05] border border-white/15 text-zinc-200 text-sm font-mono hover:bg-white/10 transition-colors"
                        >
                            {copied ? (
                                <CheckIcon className="w-4 h-4 text-emerald-400" />
                            ) : (
                                <CopyIcon className="w-4 h-4 text-zinc-400" />
                            )}
                            <span>{copied ? 'Copied!' : EMAIL}</span>
                        </button>

                        <a
                            href={RESUME_DOWNLOAD_URL}
                            download
                            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-200 text-sm font-semibold hover:bg-cyan-400/20 transition-colors"
                        >
                            <span>Download Resume</span>
                            <DownloadIcon className="w-4 h-4" />
                        </a>
                    </div>

                    {/* Social Pills */}
                    <div className="flex flex-wrap justify-center gap-2.5 pt-8 border-t border-white/[0.07] w-full">
                        {socialLinks.map((link) => {
                            const Icon = link.icon;
                            return (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    target={link.external ? '_blank' : undefined}
                                    rel={link.external ? 'noopener noreferrer' : undefined}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-zinc-300 hover:text-white hover:border-white/25 transition-colors"
                                >
                                    <Icon className="w-3.5 h-3.5 text-cyan-400" />
                                    <span>{link.label}</span>
                                    {link.external && <ExternalLinkIcon className="w-3 h-3 text-zinc-500" />}
                                </a>
                            );
                        })}
                    </div>
                </div>

                <p className="relative z-10 mt-10 text-xs font-mono text-zinc-600">
                    &copy; {new Date().getFullYear()} Vineet Dhiman • Built with Next.js & Tailwind CSS
                </p>
            </footer>
        </main>
    );
}
