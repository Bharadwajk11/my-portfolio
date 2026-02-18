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

import { Timer, TrendingDown, Activity, Zap, AlertTriangle, CheckCircle2 } from "lucide-react";

const benefits = [
    { icon: <Timer className="w-5 h-5 text-accent" />, text: "40% Faster Data Entry" },
    { icon: <TrendingDown className="w-5 h-5 text-emerald-400" />, text: "Reduced Material Waste" },
    { icon: <Activity className="w-5 h-5 text-blue-400" />, text: "Real-Time Dashboard" },
    { icon: <Zap className="w-5 h-5 text-yellow-400" />, text: "Zero Training Needed" },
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

    // Preload project images
    useEffect(() => {
        screens.forEach((screen) => {
            const img = new Image();
            img.src = screen.src;
        });
    }, []);

    return (
        <section id="projects" className="relative py-20 px-6 md:px-12 lg:px-20 border-t border-white/5 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-accent/[0.03] rounded-full blur-[120px] pointer-events-none" />

            <div className="relative max-w-7xl mx-auto">

                {/* ─── Header ─── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <p className="text-sm font-medium tracking-[0.25em] uppercase text-accent mb-3">Featured Case Study</p>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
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
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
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
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="lg:col-span-2 space-y-6"
                    >
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-400/20 bg-blue-400/5 text-[10px] tracking-widest uppercase text-blue-400 font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                            Enterprise SaaS
                        </span>

                        {/* Problem → Solution compact */}
                        <div className="space-y-3">
                            <div className="p-4 rounded-xl border border-red-500/10 bg-red-500/[0.02]">
                                <p className="text-xs text-gray-400 leading-relaxed flex gap-2">
                                    <span className="text-red-400 font-bold flex items-center gap-1.5"><AlertTriangle className="w-3.5 h-3.5" /> Problem:</span>
                                    <span>Factory data logged on paper. No real-time visibility. Quality issues detected too late &mdash; causing waste and downtime.</span>
                                </p>
                            </div>
                            <div className="p-4 rounded-xl border border-emerald-500/10 bg-emerald-500/[0.02]">
                                <p className="text-xs text-gray-400 leading-relaxed flex gap-2">
                                    <span className="text-emerald-400 font-bold flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" /> Solution:</span>
                                    <span>One elegant app replaces everything. Smart auto-fill, live calculations, real-time dashboard with instant quality alerts.</span>
                                </p>
                            </div>
                        </div>

                        {/* Benefits */}
                        <div className="grid grid-cols-2 gap-2">
                            {benefits.map((b, i) => (
                                <div key={i} className="flex items-center gap-2 p-3 rounded-xl bg-white/[0.015] border border-white/5 text-xs text-gray-400 card-glow hover:bg-white/[0.03] hover:border-accent/20 transition-all cursor-default">
                                    <span className="text-base flex-shrink-0">{b.icon}</span>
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
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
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
