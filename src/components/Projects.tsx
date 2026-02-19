"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ─── MouldingPro Screenshots ─── */
const screens = [
    { src: "/projects/mouldingpro/dashboard.jpg", label: "Dashboard" },
    { src: "/projects/mouldingpro/production.jpg", label: "Production" },
    { src: "/projects/mouldingpro/reports.jpg", label: "Reports" },
    { src: "/projects/mouldingpro/moulds.jpg", label: "Moulds" },
];

const BenefitIconSpeed = () => (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 shrink-0" stroke="currentColor" strokeWidth={1.5}>
        <path d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" strokeLinecap="round" strokeLinejoin="round" className="stroke-accent" />
    </svg>
);

const BenefitIconWaste = () => (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 shrink-0" stroke="currentColor" strokeWidth={1.5}>
        <path d="M2.25 6 9 12.75l4.286-4.286a11.948 11.948 0 0 1 4.306 6.43l.776 2.898m0 0 3.182-5.511m-3.182 5.51-5.511-3.181" strokeLinecap="round" strokeLinejoin="round" className="stroke-emerald-400" />
    </svg>
);

const BenefitIconDashboard = () => (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 shrink-0" stroke="currentColor" strokeWidth={1.5}>
        <path d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" strokeLinecap="round" strokeLinejoin="round" className="stroke-blue-400" />
    </svg>
);

const BenefitIconEasy = () => (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 shrink-0" stroke="currentColor" strokeWidth={1.5}>
        <path d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" strokeLinecap="round" strokeLinejoin="round" className="stroke-amber-400" />
    </svg>
);

const benefits = [
    { icon: <BenefitIconSpeed />, text: "40% Faster Data Entry" },
    { icon: <BenefitIconWaste />, text: "Reduced Material Waste" },
    { icon: <BenefitIconDashboard />, text: "Real-Time Dashboard" },
    { icon: <BenefitIconEasy />, text: "Zero Training Needed" },
];

const techStack = ["React", "Vite", "Tailwind CSS", "Node.js", "Firebase", "Chart.js"];

export default function Projects() {
    const [active, setActive] = useState(0);
    const [progress, setProgress] = useState(0);

    const next = useCallback(() => {
        setActive((prev) => (prev + 1) % screens.length);
        setProgress(0);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((p) => {
                if (p >= 100) { next(); return 0; }
                return p + 2;
            });
        }, 100);
        return () => clearInterval(interval);
    }, [next]);

    return (
        <section id="projects" className="relative py-20 px-6 md:px-12 lg:px-20 border-t border-white/5 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-accent/[0.03] rounded-full blur-[120px] pointer-events-none" />

            <div className="relative max-w-7xl mx-auto">

                {/* ─── Header ─── */}
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 50, damping: 20 }}
                    className="mb-12"
                >
                    <p className="text-sm font-medium tracking-[0.25em] uppercase text-accent mb-3">Featured Case Study</p>
                    <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                        MouldingPro{" "}
                        <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">Enterprise</span>
                    </h2>
                    <p className="text-gray-500 text-base mt-3 max-w-2xl">
                        A premium production monitoring system for the injection moulding industry &mdash; replacing paper logs with real-time digital intelligence.
                    </p>
                </motion.div>

                {/* ─── Main Layout: Gallery Left + Details Right ─── */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-12">

                    {/* Left: Screenshot Gallery (3 cols) */}
                    <motion.div
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ type: "spring", stiffness: 50, damping: 20 }}
                        className="lg:col-span-3"
                    >
                        <div className="rounded-2xl overflow-hidden border border-white/[0.06]">
                            {/* Browser Chrome */}
                            <div className="bg-[#1a1a1a] px-4 py-2.5 flex items-center gap-2.5 border-b border-white/5">
                                <div className="flex gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                                </div>
                                <div className="flex-1 flex justify-center">
                                    <div className="bg-white/5 rounded px-4 py-1 text-[10px] text-gray-600 font-mono">
                                        mouldingpro.app
                                    </div>
                                </div>
                            </div>

                            {/* Image */}
                            <div className="relative w-full aspect-[16/10]" style={{ background: "radial-gradient(ellipse at center, #1e1e1e 0%, #0a0a0a 100%)" }}>
                                <AnimatePresence mode="wait">
                                    <motion.img
                                        key={active}
                                        src={screens[active].src}
                                        alt={screens[active].label}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="absolute inset-0 w-full h-full object-contain"
                                        loading="eager"
                                    />
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Screen Tabs */}
                        <div className="flex gap-2 mt-3">
                            {screens.map((screen, i) => (
                                <button
                                    key={i}
                                    onClick={() => { setActive(i); setProgress(0); }}
                                    className={`relative flex-1 text-left px-4 py-3 rounded-xl border transition-all text-xs overflow-hidden ${active === i
                                        ? "bg-white/[0.03] border-accent/20 text-accent font-bold"
                                        : "border-white/5 text-gray-600 hover:border-white/10"
                                        }`}
                                >
                                    {active === i && (
                                        <div className="absolute bottom-0 left-0 h-[2px] bg-accent" style={{ width: `${progress}%` }} />
                                    )}
                                    {screen.label}
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right: Project Info (2 cols) */}
                    <motion.div
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ type: "spring", stiffness: 50, damping: 20, delay: 0.1 }}
                        className="lg:col-span-2 space-y-6"
                    >
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-400/20 bg-blue-400/5 text-[10px] tracking-widest uppercase text-blue-400 font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                            Enterprise SaaS
                        </span>

                        {/* Problem → Solution Editorial Style */}
                        <div className="my-8 space-y-6">
                            {/* Challenge */}
                            <div className="relative pl-6 border-l w-full border-white/10">
                                <h4 className="text-[10px] font-bold tracking-[0.2em] text-gray-500 uppercase mb-2">The Challenge</h4>
                                <p className="text-sm text-gray-400 leading-relaxed">
                                    Factory data logged on paper. No real-time visibility. Quality issues detected too late &mdash; causing waste and downtime.
                                </p>
                            </div>

                            {/* Solution */}
                            <div className="relative pl-6 border-l w-full border-accent">
                                <h4 className="text-[10px] font-bold tracking-[0.2em] text-accent uppercase mb-2">The Solution</h4>
                                <p className="text-sm text-gray-200 leading-relaxed">
                                    One elegant app replaces everything. Smart auto-fill, live calculations, real-time dashboard with instant quality alerts.
                                </p>
                            </div>
                        </div>

                        {/* Benefits */}
                        <div className="grid grid-cols-2 gap-2">
                            {benefits.map((b, i) => (
                                <div key={i} className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.015] border border-white/5 text-xs text-gray-400">
                                    {b.icon}
                                    <span>{b.text}</span>
                                </div>
                            ))}
                        </div>

                        {/* Impact Stats */}
                        <div className="grid grid-cols-3 gap-2">
                            {[
                                { value: "40%", label: "Faster" },
                                { value: "91.3%", label: "Efficiency" },
                                { value: "Live", label: "QC Alerts" },
                            ].map((stat, i) => (
                                <div key={i} className="p-3 rounded-xl bg-accent/[0.03] border border-accent/10 text-center">
                                    <p className="text-lg font-bold text-accent">{stat.value}</p>
                                    <p className="text-[9px] text-gray-500 uppercase tracking-widest">{stat.label}</p>
                                </div>
                            ))}
                        </div>

                        {/* Tech Stack */}
                        <div>
                            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-600 mb-3">Built With</p>
                            <div className="flex flex-wrap gap-1.5">
                                {techStack.map((t) => (
                                    <span key={t} className="text-[9px] text-gray-500 font-mono bg-white/[0.03] px-2.5 py-1.5 rounded-lg uppercase border border-white/5">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* ─── More Coming Soon ─── */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 50, damping: 20 }}
                    className="text-center py-10 rounded-2xl border border-dashed border-white/[0.06]"
                >
                    <p className="text-gray-600 text-xs tracking-[0.2em] uppercase font-medium">
                        More Projects Coming Soon
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
