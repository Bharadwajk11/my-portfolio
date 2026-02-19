"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
    return (
        <div className="h-screen w-full flex flex-col items-center justify-center bg-[#0a0a0a] text-white relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/5 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/5 rounded-full blur-[100px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-center z-10 px-6"
            >
                <h1 className="font-heading text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/10 mb-4 opacity-20 select-none">
                    404
                </h1>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Page Not Found</h2>
                <p className="text-gray-400 max-w-md mx-auto mb-10 leading-relaxed">
                    The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>

                <Link
                    href="/"
                    className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-8 text-sm font-bold text-black transition-transform hover:scale-105 hover:bg-accent-light"
                >
                    Return Home
                </Link>
            </motion.div>
        </div>
    );
}
