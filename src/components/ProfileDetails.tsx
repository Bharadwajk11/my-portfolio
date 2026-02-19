"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/* Stagger animation variants */
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            type: "spring",
            stiffness: 50,
            damping: 20,
            mass: 1
        }
    },
};

/* Animated counter hook */
function useCountUp(end: number, duration: number = 2000, suffix: string = "") {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLDivElement>(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated.current) {
                    hasAnimated.current = true;
                    const startTime = Date.now();
                    const animate = () => {
                        const elapsed = Date.now() - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        // Ease-out cubic
                        const eased = 1 - Math.pow(1 - progress, 3);
                        setCount(Math.round(eased * end));
                        if (progress < 1) requestAnimationFrame(animate);
                    };
                    requestAnimationFrame(animate);
                }
            },
            { threshold: 0.5 }
        );

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [end, duration]);

    return { ref, display: `${count}${suffix}` };
}

const skills = {
    frontend: ["JavaScript (ES6+)", "React.js", "Angular (Basics)", "Tailwind CSS", "HTML5/CSS3"],
    backend: ["Python", "Django", "Django REST Framework", "SQL"],
    database: ["MySQL", "PostgreSQL"],
    ai_automation: ["ChatGPT & Claude API", "Prompt Engineering", "n8n Workflows", "AI Code Assistants", "ERP Integration"],
    tools: ["Git & GitHub", "VS Code", "Postman", "Figma (UI Design)"],
};

/* All tech for the marquee */
const allTech = [
    "JavaScript", "React.js", "Next.js", "Angular", "Tailwind CSS", "HTML5", "CSS3",
    "Python", "Django", "Django REST Framework", "SQL", "MySQL", "PostgreSQL",
    "ChatGPT API", "Claude API", "Claude Code", "Prompt Engineering", "n8n Workflows",
    "Git", "GitHub", "VS Code", "Postman", "Figma", "Firebase", "Vite",
];

const ServiceIconFullStack = () => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={1.5}>
        <rect x="2" y="3" width="20" height="14" rx="2" className="fill-accent/20 stroke-accent" />
        <path d="M8 21h8M12 17v4" strokeLinecap="round" />
        <path d="M7 8l3 3-3 3M13 14h4" strokeLinecap="round" strokeLinejoin="round" className="stroke-accent-light" />
    </svg>
);

const ServiceIconAPI = () => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={1.5}>
        <path d="M13.828 10.172a4 4 0 0 0-5.656 0l-4 4a4 4 0 1 0 5.656 5.656l1.102-1.101" strokeLinecap="round" className="stroke-accent" />
        <path d="M10.172 13.828a4 4 0 0 0 5.656 0l4-4a4 4 0 0 0-5.656-5.656l-1.1 1.1" strokeLinecap="round" className="stroke-accent-light" />
    </svg>
);

const ServiceIconAI = () => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={1.5}>
        <path d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 1-6.23-.693L5 14.5m14.8.8 1.402 1.402c1 1 .03 2.798-1.414 2.798H4.213c-1.444 0-2.414-1.798-1.414-2.798L4.2 15.3" strokeLinecap="round" strokeLinejoin="round" className="stroke-accent" />
    </svg>
);

const ServiceIconVibe = () => (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={1.5}>
        <path d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" strokeLinecap="round" strokeLinejoin="round" className="fill-accent/20 stroke-accent" />
    </svg>
);

const services = [
    {
        title: "Premium Website Development",
        desc: "Modern, responsive websites & web apps built with React, Next.js, and Tailwind CSS. Designed to impress and convert visitors into clients.",
        icon: <ServiceIconFullStack />,
    },
    {
        title: "AI Workflow Automation",
        desc: "Custom AI agent workflows using n8n and Claude Code that automate repetitive tasks, saving your team hours every week.",
        icon: <ServiceIconAI />,
    },
    {
        title: "API & System Integration",
        desc: "Connecting your tools, databases, and services with robust REST APIs. Seamless data flow between platforms.",
        icon: <ServiceIconAPI />,
    },
    {
        title: "Rapid MVP & Prototyping",
        desc: "From idea to working product in days, not months. Fast, iterative development for startups and businesses ready to launch.",
        icon: <ServiceIconVibe />,
    },
];

export default function ProfileDetails() {
    return (
        <section className="relative py-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto space-y-32">

            {/* About Me */}
            <motion.div
                id="about"
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 50, damping: 20 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            >
                <div>
                    <p className="text-sm font-medium tracking-[0.25em] uppercase text-accent mb-4">
                        About Me
                    </p>
                    <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6 leading-tight">
                        Not just a coder. <br />
                        <span className="text-gray-500">A problem solver.</span>
                    </h2>
                </div>
                <div>
                    <p className="text-gray-400 text-lg leading-relaxed mb-6">
                        I help businesses grow by building <strong className="text-gray-200">stunning, high-converting websites</strong> and
                        <strong className="text-gray-200"> intelligent AI automation workflows</strong> using tools like n8n and Claude Code.
                        Whether you need a modern web presence, an automated pipeline, or a full SaaS product &mdash;
                        I deliver <strong className="text-gray-200">fast, reliable, and pixel-perfect</strong> results.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <span className="flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/5 text-accent text-sm">
                            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 shrink-0" stroke="currentColor" strokeWidth={1.8}><path d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.448 14.9 14.9 0 0 1 .06-.312m-2.24 2.39a4.493 4.493 0 0 0-1.757 4.306 4.493 4.493 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            Growth Mindset
                        </span>
                        <span className="flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/5 text-accent text-sm">
                            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 shrink-0" stroke="currentColor" strokeWidth={1.8}><path d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            Business Logic
                        </span>
                        <span className="flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/5 text-accent text-sm">
                            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 shrink-0" stroke="currentColor" strokeWidth={1.8}><path d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 1-6.23-.693L5 14.5m14.8.8 1.402 1.402c1 1 .03 2.798-1.414 2.798H4.213c-1.444 0-2.414-1.798-1.414-2.798L4.2 15.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            AI Integration
                        </span>
                    </div>
                </div>
            </motion.div>

            {/* Professional Experience */}
            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 50, damping: 20 }}
            >
                <div className="mb-12">
                    <p className="text-sm font-medium tracking-[0.25em] uppercase text-accent mb-4">
                        Experience
                    </p>
                    <h2 className="font-heading text-3xl md:text-5xl font-bold">Professional Journey</h2>
                </div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {/* ERP Role */}
                    <motion.div variants={itemVariants} className="relative p-8 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-600/[0.08] via-purple-600/[0.05] to-transparent hover:from-blue-600/[0.14] hover:via-purple-600/[0.08] hover:border-blue-400/30 transition-all duration-500 group overflow-hidden card-tilt gradient-border">
                        <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/[0.06] rounded-full blur-3xl pointer-events-none" />
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="#60a5fa" strokeWidth={1.5}>
                                    <path d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-heading text-lg font-bold group-hover:text-accent transition-colors">Full Stack Developer</h3>
                                <p className="text-xs text-gray-500">Enterprise ERP Development</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 mb-5">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-400 font-bold tracking-widest uppercase">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                1+ Year
                            </span>
                            <span className="text-[10px] text-gray-600 tracking-wider uppercase">Current Role</span>
                        </div>

                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Contributing to a full-scale Enterprise Resource Planning system handling inventory, accounting, and operations. Building REST APIs, designing database schemas, and developing frontend modules.
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                            {["Django REST Framework", "SQL", "Angular", "Python", "PostgreSQL"].map((t) => (
                                <span key={t} className="text-[9px] text-gray-500 font-mono bg-white/[0.03] px-2.5 py-1.5 rounded-lg uppercase border border-white/5">
                                    {t}
                                </span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Freelance / MouldingPro */}
                    <motion.div variants={itemVariants} className="relative p-8 rounded-2xl border border-orange-500/20 bg-gradient-to-br from-orange-500/[0.08] via-pink-600/[0.05] to-transparent hover:from-orange-500/[0.14] hover:via-pink-600/[0.08] hover:border-orange-400/30 transition-all duration-500 group overflow-hidden card-tilt gradient-border">
                        <div className="absolute -top-20 -right-20 w-40 h-40 bg-orange-500/[0.06] rounded-full blur-3xl pointer-events-none" />
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="currentColor" strokeWidth={1.5}>
                                    <path d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.448 14.9 14.9 0 0 1 .06-.312m-2.24 2.39a4.493 4.493 0 0 0-1.757 4.306 4.493 4.493 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" strokeLinecap="round" strokeLinejoin="round" className="stroke-accent" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-heading text-lg font-bold group-hover:text-accent transition-colors">Freelance Developer</h3>
                                <p className="text-xs text-gray-500">Independent Projects & Client Work</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 mb-5">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-[10px] text-accent font-bold tracking-widest uppercase">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                                Active
                            </span>
                            <span className="text-[10px] text-gray-600 tracking-wider uppercase">Ongoing</span>
                        </div>

                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Built MouldingPro Enterprise — a production monitoring SaaS for injection moulding factories. Building premium websites and AI-powered automation workflows with n8n &amp; Claude Code for clients worldwide.
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                            {["React", "Next.js", "Vite", "Node.js", "Firebase", "n8n", "Claude Code"].map((t) => (
                                <span key={t} className="text-[9px] text-gray-500 font-mono bg-white/[0.03] px-2.5 py-1.5 rounded-lg uppercase border border-white/5">
                                    {t}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* Technical Skills — Marquee */}
            <motion.div
                id="expertise"
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 50, damping: 20 }}
            >
                <div className="text-center mb-16">
                    <p className="text-sm font-medium tracking-[0.25em] uppercase text-accent mb-4">
                        Expertise
                    </p>
                    <h2 className="font-heading text-3xl md:text-5xl font-bold">Technical Arsenal</h2>
                </div>

                {/* Infinite scrolling marquee */}
                <div className="relative overflow-hidden py-4 mb-12">
                    <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10" />
                    <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10" />
                    <div className="marquee-track">
                        {[...allTech, ...allTech].map((tech, i) => (
                            <span
                                key={`${tech}-${i}`}
                                className="inline-flex items-center gap-2 px-5 py-2.5 mx-2 rounded-full border border-white/10 bg-white/[0.03] text-sm text-gray-300 hover:border-accent/40 hover:text-accent transition-all whitespace-nowrap"
                            >
                                <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Skill category cards with stagger + tilt */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {/* Frontend */}
                    <motion.div variants={itemVariants} className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors card-tilt card-glow">
                        <h3 className="font-heading text-xl font-bold mb-4 text-accent-light">Frontend</h3>
                        <ul className="space-y-2">
                            {skills.frontend.map(s => <li key={s} className="text-gray-400 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent"></span>{s}</li>)}
                        </ul>
                    </motion.div>
                    {/* Backend */}
                    <motion.div variants={itemVariants} className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors card-tilt card-glow">
                        <h3 className="font-heading text-xl font-bold mb-4 text-accent-light">Backend & DB</h3>
                        <ul className="space-y-2">
                            {skills.backend.map(s => <li key={s} className="text-gray-400 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent"></span>{s}</li>)}
                            {skills.database.map(s => <li key={s} className="text-gray-400 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent"></span>{s}</li>)}
                        </ul>
                    </motion.div>
                    {/* AI & Automation */}
                    <motion.div variants={itemVariants} className="p-8 rounded-2xl border border-accent/20 bg-accent/[0.02] hover:bg-accent/[0.05] transition-colors relative overflow-hidden card-tilt card-glow">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" /><path d="M12 6a6 6 0 1 0 6 6 6 6 0 0 0-6-6zm0 10a4 4 0 1 1 4-4 4 4 0 0 1-4 4z" /></svg>
                        </div>
                        <h3 className="font-heading text-xl font-bold mb-4 text-accent">AI & Automation</h3>
                        <ul className="space-y-2">
                            {skills.ai_automation.map(s => (
                                <li key={s} className="text-gray-300 flex items-center gap-2 group/item cursor-default hover:text-accent transition-colors">
                                    <span className="w-1.5 h-1.5 rounded-full bg-accent group-hover/item:scale-125 transition-transform"></span>
                                    {s}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* Services — Staggered + Tilt */}
            <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 50, damping: 20 }}
            >
                <h2 className="font-heading text-3xl md:text-5xl font-bold mb-12 text-center">What I Offer</h2>
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {services.map((service, i) => (
                        <motion.div key={i} variants={itemVariants} className="flex gap-5 p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-accent/30 transition-all group card-glow card-tilt gradient-border">
                            <div className="shrink-0 w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center group-hover:bg-accent/15 transition-colors">
                                {service.icon}
                            </div>
                            <div>
                                <h3 className="font-heading text-xl font-semibold mb-2 group-hover:text-accent transition-colors">{service.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{service.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>

            {/* Vision & CTA */}
            <motion.div
                id="vision"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="rounded-3xl bg-gradient-to-br from-accent/15 via-accent/5 to-transparent border border-accent/25 p-12 text-center"
            >
                <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Ready to Build the Future?</h2>
                <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
                    My vision is to integrate powerful AI with seamless business workflows.
                    I am ambitious, reliable, and always learning. Let&apos;s create something extraordinary.
                </p>
                <a
                    href="mailto:bharadwajkoppolu@gmail.com"
                    className="inline-block px-8 py-3.5 bg-accent text-black text-[13px] font-bold tracking-[0.15em] uppercase rounded-full hover:shadow-[0_0_30px_rgba(196,163,90,0.3)] transition-all duration-300 hover:scale-105 active:scale-95"
                >
                    Hire Me
                </a>
            </motion.div>

        </section>
    );
}

/* Animated counter stats section */
function StatsSection() {
    const projects = useCountUp(10, 2000, "+");
    const experience = useCountUp(1, 1500, "+");
    const techStack = useCountUp(20, 2500, "+");
    const satisfaction = useCountUp(100, 2000, "%");

    const stats = [
        { ref: projects.ref, display: projects.display, label: "Projects Completed" },
        { ref: experience.ref, display: experience.display, label: "Years Experience" },
        { ref: techStack.ref, display: techStack.display, label: "Technologies" },
        { ref: satisfaction.ref, display: satisfaction.display, label: "Client Satisfaction" },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
            {stats.map((stat, i) => (
                <div
                    key={i}
                    ref={stat.ref}
                    className="text-center p-8 rounded-2xl border border-white/5 bg-white/[0.02] card-glow"
                >
                    <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                        {stat.display}
                    </div>
                    <p className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</p>
                </div>
            ))}
        </motion.div>
    );
}
