import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import React from "react";
import Navbar from "../components/Navbar";
import SpotlightCursor from "../components/SpotlightCursor";
import ScrollManager from "../components/ScrollManager";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], display: "swap", variable: "--font-outfit" });

export const metadata: Metadata = {
    title: "Bharadwaj Koppolu | Web Developer & AI Automation Expert",
    description: "I build stunning websites and intelligent AI automation workflows using n8n & Claude Code. Premium web development and workflow automation for businesses.",
    openGraph: {
        title: "Bharadwaj Koppolu | Web Developer & AI Automation Expert",
        description: "Building premium websites and intelligent AI automation workflows that help businesses grow and work smarter.",
        url: "https://bharadwajkoppolu.com",
        siteName: "Bharadwaj Koppolu Portfolio",
        images: [
            {
                url: "/og-image.jpg", // You can add an actual image later
                width: 1200,
                height: 630,
                alt: "Bharadwaj Koppolu Portfolio",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Bharadwaj Koppolu | Web Developer & AI Automation Expert",
        description: "Building premium websites and intelligent AI automation workflows.",
        // images: ["/twitter-image.jpg"],
    },
};

export const viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover" as const,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="scroll-smooth">
            <body className={`${inter.variable} ${outfit.variable} font-sans`}>
                <ScrollManager />
                <SpotlightCursor />
                <Navbar />
                {children}
            </body>
        </html>
    );
}
