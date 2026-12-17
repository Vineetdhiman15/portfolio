'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import {
    UserIcon,
    BriefcaseIcon,
    CompassIcon,
    CpuIcon,
    MessageIcon,
    MailIcon,
    DownloadIcon,
} from '@/components/Icons';

const navLinks = [
    { label: 'About', href: '#about', id: 'about', icon: UserIcon },
    { label: 'Experience', href: '#experience', id: 'experience', icon: BriefcaseIcon },
    { label: 'Philosophy', href: '#philosophy', id: 'philosophy', icon: CompassIcon },
    { label: 'Skills', href: '#skills', id: 'skills', icon: CpuIcon },
    { label: 'Recommendations', href: '#testimonials', id: 'testimonials', icon: MessageIcon },
];

export const RESUME_DOWNLOAD_URL =
    'https://drive.google.com/uc?export=download&id=1vZxShxwY7lO6y8IAnZkiWdgSuLIMuyEY';

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);
    const [activeId, setActiveId] = useState<string>('');
    const [mobileOpen, setMobileOpen] = useState(false);

    useMotionValueEvent(scrollY, 'change', (latest) => {
        setScrolled(latest > 80);
    });

    useEffect(() => {
        const sections = navLinks
            .map((link) => document.getElementById(link.id))
            .filter((el): el is HTMLElement => el !== null);

        if (sections.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                if (visible.length > 0) {
                    setActiveId(visible[0].target.id);
                }
            },
            { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
        );

        sections.forEach((sec) => observer.observe(sec));
        return () => observer.disconnect();
    }, []);

    return (
        <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
            <motion.nav
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className={`pointer-events-auto w-full max-w-5xl rounded-full border transition-all duration-300 px-3 sm:px-5 py-2.5 flex items-center justify-between gap-4 ${
                    scrolled
                        ? 'bg-[#0b0b10]/85 backdrop-blur-xl border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)]'
                        : 'bg-[#0b0b10]/50 backdrop-blur-md border-white/10'
                }`}
            >
                {/* Brand */}
                <a href="#top" className="flex items-center gap-2.5 pl-1 group">
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                    </span>
                    <span className="font-display font-bold text-sm tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                        VD<span className="text-zinc-500 font-normal hidden sm:inline"> • Vineet Dhiman</span>
                    </span>
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-1">
                    {navLinks.map((link) => {
                        const isActive = activeId === link.id;
                        const Icon = link.icon;
                        return (
                            <a
                                key={link.id}
                                href={link.href}
                                className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                                    isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                                }`}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="nav-active-pill"
                                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                        className="absolute inset-0 rounded-full bg-white/10 border border-white/10"
                                    />
                                )}
                                <Icon className={`w-3.5 h-3.5 relative z-10 ${isActive ? 'text-cyan-300' : 'text-zinc-500'}`} />
                                <span className="relative z-10">{link.label}</span>
                            </a>
                        );
                    })}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    <a
                        href="#contact"
                        className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
                    >
                        <MailIcon className="w-3.5 h-3.5 text-zinc-400" />
                        <span>Contact</span>
                    </a>
                    <a
                        href={RESUME_DOWNLOAD_URL}
                        download
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-zinc-950 text-xs font-semibold hover:bg-cyan-300 transition-colors shadow-sm"
                    >
                        <span>Resume</span>
                        <DownloadIcon className="w-3.5 h-3.5" />
                    </a>

                    {/* Mobile menu button */}
                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        aria-label="Toggle navigation menu"
                        className="md:hidden p-1.5 rounded-full text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            {mobileOpen ? (
                                <>
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </>
                            ) : (
                                <>
                                    <line x1="4" y1="7" x2="20" y2="7" />
                                    <line x1="4" y1="12" x2="20" y2="12" />
                                    <line x1="4" y1="17" x2="20" y2="17" />
                                </>
                            )}
                        </svg>
                    </button>
                </div>
            </motion.nav>

            {/* Mobile dropdown */}
            {mobileOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="pointer-events-auto md:hidden fixed top-20 inset-x-4 rounded-2xl bg-[#0b0b10]/95 backdrop-blur-xl border border-white/15 p-3 shadow-2xl flex flex-col gap-1"
                >
                    {[...navLinks, { label: 'Contact', href: '#contact', id: 'contact', icon: MailIcon }].map((link) => {
                        const Icon = link.icon;
                        return (
                            <a
                                key={link.id}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
                            >
                                <Icon className="w-4 h-4 text-cyan-400" />
                                <span>{link.label}</span>
                            </a>
                        );
                    })}
                </motion.div>
            )}
        </header>
    );
}
