"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { name: "About", href: "#about" },
    { name: "Expertise", href: "#expertise" },
    { name: "Projects", href: "#projects" },
    { name: "Vision", href: "#vision" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("");

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Track active section
    useEffect(() => {
        const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
        );

        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                ? "py-2.5 bg-black/60 backdrop-blur-xl shadow-lg shadow-black/20"
                : "py-3 md:py-5 bg-gradient-to-b from-black/70 to-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
                {/* Logo */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-3 group cursor-pointer"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                >
                    <div className="w-10 h-10 rounded-lg border border-accent/50 bg-accent/10 flex items-center justify-center text-accent text-sm font-semibold tracking-wider transition-all duration-300 group-hover:border-accent group-hover:shadow-[0_0_16px_rgba(196,163,90,0.2)]">
                        BK
                    </div>
                    <div className="hidden md:flex flex-col">
                        <span className="text-[13px] font-semibold tracking-[0.15em] uppercase text-gray-200 transition-colors group-hover:text-accent">
                            Bharadwaj
                        </span>
                        <span className="text-[9px] tracking-[0.3em] uppercase text-gray-600">
                            Portfolio
                        </span>
                    </div>
                </motion.div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-white/[0.03] border border-white/[0.06]">
                    {navLinks.map((link) => {
                        const isActive = activeSection === link.href.replace("#", "");
                        return (
                            <a
                                key={link.name}
                                href={link.href}
                                className={`relative px-5 py-2 rounded-full text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-300 ${isActive
                                    ? "text-accent"
                                    : "text-gray-500 hover:text-gray-200"
                                    }`}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="activeNav"
                                        className="absolute inset-0 rounded-full bg-accent/[0.08] border border-accent/20"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}
                                <span className="relative z-10">{link.name}</span>
                            </a>
                        );
                    })}
                </div>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="hidden md:block"
                >
                    <a
                        href="mailto:bharadwajkoppolu@gmail.com"
                        className="relative overflow-hidden px-6 py-2.5 rounded-full bg-accent text-black text-[11px] font-bold tracking-[0.15em] uppercase hover:shadow-[0_0_30px_rgba(196,163,90,0.3)] transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                        <span className="relative z-10">Hire Me</span>
                    </a>
                </motion.div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    <motion.div
                        animate={mobileMenuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                        className="w-5 h-0.5 bg-gray-300 rounded-full"
                    />
                    <motion.div
                        animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                        className="w-5 h-0.5 bg-gray-300 rounded-full"
                    />
                    <motion.div
                        animate={mobileMenuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                        className="w-5 h-0.5 bg-gray-300 rounded-full"
                    />
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-full left-4 right-4 mt-2 bg-black/80 backdrop-blur-2xl border border-white/[0.06] rounded-2xl p-6 md:hidden flex flex-col gap-4 items-center"
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-sm font-medium tracking-[0.2em] uppercase text-gray-400 hover:text-accent transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="mailto:bharadwajkoppolu@gmail.com"
                            className="mt-2 px-8 py-3 w-full text-center rounded-full bg-accent text-black text-sm font-bold tracking-widest uppercase"
                        >
                            Hire Me
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}

