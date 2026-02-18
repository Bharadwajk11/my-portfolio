"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface SectionProps {
    children: React.ReactNode;
    align?: "center" | "left" | "right";
    scrollRange: [number, number];
    containerRef: React.RefObject<HTMLDivElement>;
}

function OverlaySection({ children, align = "center", scrollRange, containerRef }: SectionProps) {
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const [start, end] = scrollRange;
    const mid = (start + end) / 2;

    const opacity = useTransform(
        scrollYProgress,
        [start, start + 0.04, mid, end - 0.04, end],
        [0, 1, 1, 1, 0]
    );

    const y = useTransform(
        scrollYProgress,
        [start, end],
        [60, -60]
    );

    const alignClass =
        align === "left"
            ? "items-start text-left pl-8 md:pl-20 lg:pl-32"
            : align === "right"
                ? "items-end text-right pr-8 md:pr-20 lg:pr-32"
                : "items-center text-center";

    return (
        <motion.div
            style={{ opacity, y }}
            className={`fixed inset-0 z-10 flex flex-col justify-center pointer-events-none ${alignClass}`}
        >
            {children}
        </motion.div>
    );
}

export default function Overlay() {
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <div
            ref={containerRef}
            className="absolute inset-0 z-10"
            style={{ height: "500vh" }}
        >
            {/* Section 1: Hero — 0% to 25% */}
            <OverlaySection
                scrollRange={[0, 0.25]}
                align="center"
                containerRef={containerRef as React.RefObject<HTMLDivElement>}
            >
                <div className="px-6">
                    <motion.div
                        initial={{ scale: 0.95 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                    >
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4">
                            <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                                Bharadwaj Koppolu
                            </span>
                        </h1>
                        <div className="flex items-center justify-center gap-3 mt-4">
                            <span className="h-px w-8 bg-accent/60" />
                            <p className="text-lg md:text-xl text-accent font-light tracking-[0.3em] uppercase">
                                Full Stack Developer & AI Specialist
                            </p>
                            <span className="h-px w-8 bg-accent/60" />
                        </div>
                    </motion.div>
                </div>
            </OverlaySection>

            {/* Section 2: Statement — 30% to 55% */}
            <OverlaySection
                scrollRange={[0.3, 0.55]}
                align="left"
                containerRef={containerRef as React.RefObject<HTMLDivElement>}
            >
                <div className="max-w-3xl">
                    <p className="text-sm font-medium tracking-[0.25em] uppercase text-accent mb-4">
                        My Approach
                    </p>
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                        I bridge business{" "}
                        <span className="bg-gradient-to-r from-accent-light to-accent bg-clip-text text-transparent">
                            workflows
                        </span>
                        <br />
                        with intelligent tech.
                    </h2>
                    <p className="mt-6 text-base md:text-lg text-gray-400 max-w-lg leading-relaxed">
                        From complex ERP systems to streamlined automation. I build full-stack
                        solutions that solve real-world problems.
                    </p>
                </div>
            </OverlaySection>

            {/* Section 3: Philosophy — 60% to 85% */}
            <OverlaySection
                scrollRange={[0.6, 0.85]}
                align="right"
                containerRef={containerRef as React.RefObject<HTMLDivElement>}
            >
                <div className="max-w-2xl">
                    <p className="text-sm font-medium tracking-[0.25em] uppercase text-accent mb-4">
                        Vibecoding
                    </p>
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                        Fast.{" "}
                        <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
                            Effective.
                        </span>
                        <br />
                        Trendy.
                    </h2>
                    <p className="mt-6 text-base md:text-lg text-gray-400 max-w-md leading-relaxed ml-auto">
                        Combining the power of AI tools with robust engineering to deliver
                        high-impact results at speed.
                    </p>
                </div>
            </OverlaySection>

            {/* Scroll indicator at the very bottom start */}
            <motion.div
                className="fixed bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 pointer-events-none"
                style={{
                    opacity: useTransform(
                        useScroll({ target: containerRef, offset: ["start start", "end end"] }).scrollYProgress,
                        [0, 0.08],
                        [1, 0]
                    ),
                }}
            >
                <span className="text-xs tracking-[0.3em] uppercase text-gray-500">
                    Scroll
                </span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-5 h-8 rounded-full border border-gray-600 flex items-start justify-center p-1"
                >
                    <motion.div className="w-1 h-2 rounded-full bg-accent" />
                </motion.div>
            </motion.div>
        </div>
    );
}
