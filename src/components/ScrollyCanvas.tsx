"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const TOTAL_FRAMES = 192;

// Build filenames matching the actual naming convention
// Pattern repeats: 0.042s, 0.041s, 0.042s (groups of 3)
function getFramePath(index: number): string {
    const padded = String(index).padStart(3, "0");
    const mod3 = index % 3;
    const delay = mod3 === 1 ? "0.041s" : "0.042s";
    return `/frames/frame_${padded}_delay-${delay}.webp`;
}

export default function ScrollyCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const currentFrameRef = useRef<number>(0);
    const rafRef = useRef<number | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [loadProgress, setLoadProgress] = useState(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const frameIndex = useTransform(
        scrollYProgress,
        [0, 1],
        [0, TOTAL_FRAMES - 1]
    );

    const drawFrame = useCallback((index: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = imagesRef.current[index];
        if (!img || !img.complete || img.naturalWidth === 0) return;

        const cw = canvas.width;
        const ch = canvas.height;
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;

        // object-fit: cover logic
        const scale = Math.max(cw / iw, ch / ih);
        const sw = cw / scale;
        const sh = ch / scale;
        const sx = (iw - sw) / 2;
        const sy = (ih - sh) / 2;

        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
    }, []);

    // Resize canvas to fill viewport
    const resizeCanvas = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        drawFrame(currentFrameRef.current);
    }, [drawFrame]);

    // Preload all images
    useEffect(() => {
        const images: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 0; i < TOTAL_FRAMES; i++) {
            const img = new Image();
            img.src = getFramePath(i);
            img.onload = () => {
                loadedCount++;
                setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
                if (loadedCount === TOTAL_FRAMES) {
                    setIsLoading(false);
                }
                // Draw first frame as soon as it's ready
                if (i === 0 && canvasRef.current) {
                    resizeCanvas();
                    drawFrame(0);
                }
            };
            images.push(img);
        }

        imagesRef.current = images;
    }, [drawFrame, resizeCanvas]);

    // Handle resize
    useEffect(() => {
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);
        return () => window.removeEventListener("resize", resizeCanvas);
    }, [resizeCanvas]);

    // Update frame on scroll
    useMotionValueEvent(frameIndex, "change", (latest) => {
        const index = Math.min(Math.round(latest), TOTAL_FRAMES - 1);
        if (index !== currentFrameRef.current) {
            currentFrameRef.current = index;
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            rafRef.current = requestAnimationFrame(() => drawFrame(index));
        }
    });

    return (
        <div ref={containerRef} className="relative" style={{ height: "800vh" }}>
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full"
                    style={{ background: "#121212" }}
                />

                {/* Netflix-style dark vignette overlays */}
                {/* Radial vignette — darkens edges, keeps center brighter */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: "radial-gradient(ellipse 80% 80% at 50% 40%, transparent 30%, rgba(0,0,0,0.55) 100%)",
                    }}
                />
                {/* Bottom gradient — strong fade for text readability + section transition */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: "linear-gradient(to top, #0a0a0a 0%, rgba(10,10,10,0.85) 15%, rgba(10,10,10,0.3) 40%, transparent 60%)",
                    }}
                />
                {/* Top gradient — very subtle for navbar readability */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, transparent 12%)",
                    }}
                />
                {/* Loading overlay */}
                {isLoading && (
                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#121212]">
                        <div className="relative w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
                            <div
                                className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent to-accent-light rounded-full transition-all duration-300 ease-out"
                                style={{ width: `${loadProgress}%` }}
                            />
                        </div>
                        <p className="mt-4 text-xs tracking-[0.3em] uppercase text-gray-500">
                            Loading {loadProgress}%
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
