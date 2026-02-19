"use client";

import React from "react";
import { motion } from "framer-motion";

const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Expertise", href: "#expertise" },
    { name: "Projects", href: "#projects" },
    { name: "Vision", href: "#vision" },
];

const socials = [
    {
        name: "Instagram",
        href: "https://instagram.com/bharathkoppolu_",
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
            </svg>
        ),
    },
    {
        name: "LinkedIn",
        href: "https://linkedin.com/in/bharadwaj-koppolu-437989316",
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
            </svg>
        ),
    },
    {
        name: "Email",
        href: "mailto:bharadwajkoppolu@gmail.com",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
            </svg>
        ),
    },
];

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative border-t border-white/5">
            {/* CTA Banner */}
            <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-accent/[0.04] via-transparent to-accent/[0.04] pointer-events-none" />
                <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-24 text-center">
                    <motion.p
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ type: "spring", stiffness: 50, damping: 20 }}
                        className="text-sm font-medium tracking-[0.25em] uppercase text-accent mb-6"
                    >
                        Let&apos;s Work Together
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ type: "spring", stiffness: 50, damping: 20, delay: 0.1 }}
                        className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8"
                    >
                        Got a project in mind?{" "}
                        <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
                            Let&apos;s talk.
                        </span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ type: "spring", stiffness: 50, damping: 20, delay: 0.2 }}
                        className="text-gray-500 text-lg max-w-xl mx-auto mb-10 leading-relaxed"
                    >
                        Whether you need a premium website, AI-powered workflow automation, or a full-stack SaaS product &mdash; I&apos;m ready to build it.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ type: "spring", stiffness: 50, damping: 20, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <a
                            href="mailto:bharadwajkoppolu@gmail.com"
                            className="px-8 py-3.5 rounded-full bg-accent text-black text-[13px] font-bold tracking-[0.15em] uppercase hover:shadow-[0_0_30px_rgba(196,163,90,0.3)] transition-all duration-300 hover:scale-105 active:scale-95"
                        >
                            Start a Conversation
                        </a>
                        <a
                            href="#projects"
                            className="px-8 py-3.5 rounded-full border border-white/10 text-[13px] font-bold tracking-[0.15em] uppercase text-gray-400 hover:text-white hover:border-accent/30 transition-all duration-300 hover:scale-105 active:scale-95"
                        >
                            View My Work
                        </a>
                    </motion.div>
                </div>
            </div>

            {/* Footer Grid */}
            <div className="border-t border-white/5">
                <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">

                        {/* Brand */}
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-lg border border-accent/50 bg-accent/10 flex items-center justify-center text-accent text-sm font-semibold tracking-wider">
                                    BK
                                </div>
                                <div>
                                    <p className="font-heading font-bold text-sm tracking-wide">Bharadwaj Koppolu</p>
                                    <p className="text-[9px] text-gray-500 tracking-[0.3em] uppercase">Web Dev &middot; AI &middot; Automation</p>
                                </div>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                                Building premium websites and intelligent AI automation workflows that help businesses grow and work smarter.
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <p className="text-xs font-bold tracking-[0.2em] uppercase text-gray-500 mb-6">Navigation</p>
                            <ul className="space-y-4">
                                {quickLinks.map((link) => (
                                    <li key={link.name}>
                                        <a
                                            href={link.href}
                                            className="text-sm text-gray-400 hover:text-accent transition-colors"
                                        >
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Connect */}
                        <div>
                            <p className="text-xs font-bold tracking-[0.2em] uppercase text-gray-500 mb-6">Connect</p>
                            <div className="flex gap-4 mb-8">
                                {socials.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent/30 transition-all"
                                        aria-label={social.name}
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                            <a
                                href="mailto:bharadwajkoppolu@gmail.com"
                                className="text-sm text-gray-400 hover:text-accent transition-colors"
                            >
                                bharadwajkoppolu@gmail.com
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Copyright Bar */}
            <div className="border-t border-white/5">
                <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-[11px] text-gray-700 tracking-wide">
                        &copy; {currentYear} Bharadwaj Koppolu. All rights reserved.
                    </p>
                    <p className="text-[11px] text-gray-700 tracking-wide">
                        Designed &amp; Developed with passion
                    </p>
                </div>
            </div>
        </footer>
    );
}
