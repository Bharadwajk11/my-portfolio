"use client";

import React from "react";
import { motion } from "framer-motion";
import { Laptop, Share2, Bot, Zap, Rocket, Lightbulb, Brain, Building2 } from "lucide-react";

const skills = {
    frontend: ["JavaScript (ES6+)", "React.js", "Angular (Basics)", "Tailwind CSS", "HTML5/CSS3"],
    backend: ["Python", "Django", "Django REST Framework", "SQL"],
    database: ["MySQL", "PostgreSQL"],
    ai_automation: ["ChatGPT & Claude API", "Prompt Engineering", "n8n Workflows", "AI Code Assistants", "ERP Integration"],
    tools: ["Git & GitHub", "VS Code", "Postman", "Figma (UI Design)"],
};

const services = [
    {
        title: "Full Stack Development",
        desc: "Building complete web applications with React, Django, and SQL databases. Scalable, secure, and responsive.",
        icon: <Laptop className="w-6 h-6 text-accent" />,
    },
    {
        title: "API Design & Integration",
        desc: "Creating robust REST APIs using DRF and integrating them with modern frontend frameworks.",
        icon: <Share2 className="w-6 h-6 text-accent" />,
    },
    {
        title: "AI & Automation",
        desc: "Leveraging AI tools and n8n to automate business workflows and increase efficiency.",
        icon: <Bot className="w-6 h-6 text-accent" />,
    },
    {
        title: "Vibecoding & Rapid MVP",
        desc: "Fast, trendy, and effective development for startups and client requirements.",
        icon: <Zap className="w-6 h-6 text-accent" />,
    },
];

export default function ProfileDetails() {
    return (
        <section className="relative py-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto space-y-32">

            {/* About Me */}
            <motion.div
                id="about"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            >
                <div>
                    <p className="text-sm font-medium tracking-[0.25em] uppercase text-accent mb-4">
                        About Me
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                        Not just a coder. <br />
                        <span className="text-gray-500">A problem solver.</span>
                    </h2>
                </div>
                <div>
                    <p className="text-gray-400 text-lg leading-relaxed mb-6">
                        I am a Junior Full Stack Developer with a passion that goes beyond syntax.
                        I focus on <strong className="text-gray-200">solving real-world business problems</strong> using technology.
                        Whether it&apos;s building a robust ERP system, automating a tedious workflow with AI,
                        or crafting a modern Vibecoding-style website, I bring a <strong className="text-gray-200">growth mindset</strong> and <strong className="text-gray-200">practical execution</strong> to every project.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <span className="px-4 py-2 rounded-full border border-accent/30 bg-accent/5 text-accent text-sm flex items-center gap-2">
                            <Rocket className="w-4 h-4" /> Growth Mindset
                        </span>
                        <span className="px-4 py-2 rounded-full border border-accent/30 bg-accent/5 text-accent text-sm flex items-center gap-2">
                            <Lightbulb className="w-4 h-4" /> Business Logic
                        </span>
                        <span className="px-4 py-2 rounded-full border border-accent/30 bg-accent/5 text-accent text-sm flex items-center gap-2">
                            <Brain className="w-4 h-4" /> AI Integration
                        </span>
                    </div>
                </div>
            </motion.div>

            {/* Professional Experience */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <div className="mb-12">
                    <p className="text-sm font-medium tracking-[0.25em] uppercase text-accent mb-4">
                        Experience
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold">Professional Journey</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* ERP Role */}
                    <div className="relative p-8 rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-600/[0.08] via-purple-600/[0.05] to-transparent hover:from-blue-600/[0.14] hover:via-purple-600/[0.08] hover:border-blue-400/30 transition-all duration-500 group overflow-hidden">
                        <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/[0.06] rounded-full blur-3xl pointer-events-none" />
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/10 flex items-center justify-center shadow-lg shadow-black/20 backdrop-blur-md">
                                <Building2 className="w-6 h-6 text-blue-400" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold group-hover:text-accent transition-colors">Full Stack Developer</h3>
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
                    </div>

                    {/* Freelance / MouldingPro */}
                    <div className="relative p-8 rounded-2xl border border-orange-500/20 bg-gradient-to-br from-orange-500/[0.08] via-pink-600/[0.05] to-transparent hover:from-orange-500/[0.14] hover:via-pink-600/[0.08] hover:border-orange-400/30 transition-all duration-500 group overflow-hidden">
                        <div className="absolute -top-20 -right-20 w-40 h-40 bg-orange-500/[0.06] rounded-full blur-3xl pointer-events-none" />
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/10 flex items-center justify-center shadow-lg shadow-black/20 backdrop-blur-md">
                                <Rocket className="w-6 h-6 text-orange-400" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold group-hover:text-accent transition-colors">Freelance Developer</h3>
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
                            Built MouldingPro Enterprise — a production monitoring SaaS for injection moulding factories. Also building AI-powered automation workflows and modern web experiences for clients.
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                            {["React", "Vite", "Node.js", "Firebase", "n8n", "AI APIs"].map((t) => (
                                <span key={t} className="text-[9px] text-gray-500 font-mono bg-white/[0.03] px-2.5 py-1.5 rounded-lg uppercase border border-white/5">
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Technical Skills */}
            <motion.div
                id="expertise"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <div className="text-center mb-16">
                    <p className="text-sm font-medium tracking-[0.25em] uppercase text-accent mb-4">
                        Expertise
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold">Technical Arsenal</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Frontend */}
                    <div className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                        <h3 className="text-xl font-bold mb-4 text-accent-light">Frontend</h3>
                        <ul className="space-y-2">
                            {skills.frontend.map(s => <li key={s} className="text-gray-400 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent"></span>{s}</li>)}
                        </ul>
                    </div>
                    {/* Backend */}
                    <div className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                        <h3 className="text-xl font-bold mb-4 text-accent-light">Backend & DB</h3>
                        <ul className="space-y-2">
                            {skills.backend.map(s => <li key={s} className="text-gray-400 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent"></span>{s}</li>)}
                            {skills.database.map(s => <li key={s} className="text-gray-400 flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent"></span>{s}</li>)}
                        </ul>
                    </div>
                    {/* AI & Automation */}
                    <div className="p-8 rounded-2xl border border-accent/20 bg-accent/[0.02] hover:bg-accent/[0.05] transition-colors relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" /><path d="M12 6a6 6 0 1 0 6 6 6 6 0 0 0-6-6zm0 10a4 4 0 1 1 4-4 4 4 0 0 1-4 4z" /></svg>
                        </div>
                        <h3 className="text-xl font-bold mb-4 text-accent">AI & Automation</h3>
                        <ul className="space-y-2">
                            {skills.ai_automation.map(s => (
                                <li key={s} className="text-gray-300 flex items-center gap-2 group/item cursor-default hover:text-accent transition-colors">
                                    <span className="w-1.5 h-1.5 rounded-full bg-accent group-hover/item:scale-125 transition-transform"></span>
                                    {s}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </motion.div>

            {/* Services */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center">What I Offer</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {services.map((service, i) => (
                        <div key={i} className="flex gap-6 p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-accent/30 transition-all group card-glow">
                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/10 flex items-center justify-center shadow-lg shadow-black/20 backdrop-blur-md group-hover:shadow-accent/10 group-hover:border-accent/20 group-hover:bg-accent/5 transition-all">
                                {service.icon}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">{service.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{service.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* Vision & CTA */}
            <motion.div
                id="vision"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="rounded-3xl bg-gradient-to-br from-accent/15 via-accent/5 to-transparent border border-accent/25 p-12 text-center"
            >
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Build the Future?</h2>
                <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
                    My vision is to integrate powerful AI with seamless business workflows.
                    I am ambitious, reliable, and always learning. Let&apos;s create something extraordinary.
                </p>
                <a
                    href="mailto:bharadwajkoppolu@gmail.com"
                    className="inline-block px-8 py-4 bg-accent text-black font-bold rounded-full hover:bg-white transition-colors duration-300"
                >
                    Hire Me
                </a>
            </motion.div>

        </section>
    );
}
