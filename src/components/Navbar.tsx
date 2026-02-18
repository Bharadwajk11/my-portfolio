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
    const [activeSection, setActiveSection] = useState("");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            // Active Scroll Spy
            const sections = navLinks.map(link => link.name.toLowerCase());
            for (const section of sections) {
                const el = document.getElementById(section === "expertise" ? "expertise" : section === "vision" ? "vision" : section);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= 200 && rect.bottom >= 200) {
                        setActiveSection(section === "expertise" ? "Expertise" : section === "vision" ? "Vision" : section.charAt(0).toUpperCase() + section.slice(1));
                    }
                }
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                ? "py-3 bg-black/60 backdrop-blur-xl shadow-lg shadow-black/20"
                : "py-8"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
                {/* Logo */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2 group cursor-pointer"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/10 flex items-center justify-center font-bold text-accent shadow-lg shadow-black/20 backdrop-blur-md group-hover:shadow-accent/20 group-hover:border-accent/40 transition-all">
                        BK
                    </div>
                    <span className="hidden md:block text-sm font-bold tracking-[0.2em] uppercase transition-colors text-white/90 group-hover:text-accent">
                        Bharadwaj
                    </span>
                </motion.div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl">
                    {navLinks.map((link) => {
                        const isActive = activeSection === link.name || (activeSection === "" && link.name === "About" && !isScrolled); // Default to About
                        return (
                            <a
                                key={link.name}
                                href={link.href}
                                className={`px-6 py-2 rounded-full text-xs font-medium tracking-widest uppercase transition-all ${isActive
                                    ? "bg-white/10 text-white shadow-sm"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                                    }`}
                            >
                                {link.name}
                            </a>
                        );
                    })}
                </div>

                {/* Action Button */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="hidden md:block"
                >
                    <a
                        href="mailto:bharadwajkoppolu@gmail.com"
                        className="px-6 py-3 rounded-full bg-accent text-black text-xs font-bold tracking-widest uppercase hover:bg-white transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-accent/20"
                    >
                        Hire Me
                    </a>
                </motion.div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    <motion.div
                        animate={mobileMenuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                        className="w-6 h-0.5 bg-white"
                    />
                    <motion.div
                        animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                        className="w-6 h-0.5 bg-white"
                    />
                    <motion.div
                        animate={mobileMenuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                        className="w-6 h-0.5 bg-white"
                    />
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 right-0 bg-dark-100 border-b border-white/10 p-6 md:hidden flex flex-col gap-4 items-center backdrop-blur-3xl"
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-sm font-bold tracking-widest uppercase text-gray-400 hover:text-accent transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="mailto:bharadwajkoppolu@gmail.com"
                            className="mt-4 px-8 py-4 w-full text-center rounded-full bg-accent text-black text-sm font-bold tracking-widest uppercase shadow-lg shadow-accent/20"
                        >
                            Hire Me
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
