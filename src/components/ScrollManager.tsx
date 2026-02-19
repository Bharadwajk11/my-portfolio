"use client";

import { useEffect, useRef, Suspense } from "react";
import Lenis from "lenis";
import { usePathname, useSearchParams } from "next/navigation";

function ScrollManagerContent() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const lenisRef = useRef<Lenis | null>(null);

    useEffect(() => {
        // Initialize Lenis with "fast" iOS-like settings
        // Initialize Lenis with "fast" iOS-like settings
        const lenis = new Lenis({
            duration: 1.5, // Slightly longer glide
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2.5, // Balanced for 800vh height
            infinite: false,
        });

        lenisRef.current = lenis;

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    // Handle Route Changes & Anchor Links
    useEffect(() => {
        if (!lenisRef.current) return;

        // Reset scroll on route change (unless hash link)
        if (!window.location.hash) {
            lenisRef.current.scrollTo(0, { immediate: true });
        }
    }, [pathname, searchParams]);

    // Global access for other components if needed
    useEffect(() => {
        // @ts-ignore
        window.lenis = lenisRef.current;
        return () => {
            // @ts-ignore
            delete window.lenis;
        };
    }, []);

    return null;
}

export default function ScrollManager() {
    return (
        <Suspense fallback={null}>
            <ScrollManagerContent />
        </Suspense>
    );
}
