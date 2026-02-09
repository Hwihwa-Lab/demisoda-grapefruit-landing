"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// INLINED SVG LOGO - Guaranteed 100% Transparency
const GrapefruitIcon = () => (
    <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-8 h-8 md:w-10 md:h-10 drop-shadow-sm"
    >
        <defs>
            <clipPath id="circleClip">
                <circle cx="50" cy="50" r="44" />
            </clipPath>
        </defs>

        {/* Outer Rind (Solid Vibrant Coral) */}
        <circle cx="50" cy="50" r="48" fill="#FF7F50" />

        {/* Inner White Pith (Solid) */}
        <circle cx="50" cy="50" r="44" fill="#FDFBF7" />

        {/* Juicy Segments (Locked within clipPath) */}
        <g clipPath="url(#circleClip)" fill="#FF7F50">
            <path d="M50 50 L50 10 A40 40 0 0 1 78.28 21.72 Z" transform="rotate(0 50 50)" />
            <path d="M50 50 L50 10 A40 40 0 0 1 78.28 21.72 Z" transform="rotate(45 50 50)" />
            <path d="M50 50 L50 10 A40 40 0 0 1 78.28 21.72 Z" transform="rotate(90 50 50)" />
            <path d="M50 50 L50 10 A40 40 0 0 1 78.28 21.72 Z" transform="rotate(135 50 50)" />
            <path d="M50 50 L50 10 A40 40 0 0 1 78.28 21.72 Z" transform="rotate(180 50 50)" />
            <path d="M50 50 L50 10 A40 40 0 0 1 78.28 21.72 Z" transform="rotate(225 50 50)" />
            <path d="M50 50 L50 10 A40 40 0 0 1 78.28 21.72 Z" transform="rotate(270 50 50)" />
            <path d="M50 50 L50 10 A40 40 0 0 1 78.28 21.72 Z" transform="rotate(315 50 50)" />
        </g>

        {/* Center Seed Core */}
        <circle cx="50" cy="50" r="4" fill="#FDFBF7" />

        {/* Subtle Depth Outline */}
        <circle cx="50" cy="50" r="48" stroke="#3D2B1F" strokeWidth="1" strokeOpacity="0.1" />
    </svg>
);

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled
                ? "bg-[rgba(253,251,247,0.9)] backdrop-blur-2xl border-b border-walnut/10 shadow-sm"
                : "bg-[rgba(253,251,247,0.4)] backdrop-blur-md"
                }`}
        >
            <div
                className="max-w-[1600px] mx-auto pr-8 md:pr-12 lg:pr-16 flex items-center justify-between"
                style={{
                    paddingLeft: 'clamp(30px, 5vw, 80px)',
                    paddingTop: '16px',
                    paddingBottom: '16px'
                }}
            >
                {/* Logo - DemiSoda + Inlined SVG (Zero Background Artifacts) */}
                <Link
                    href="/"
                    className="flex items-center gap-4 text-2xl md:text-3xl lg:text-3xl text-walnut hover:text-coral transition-colors duration-300 group"
                    style={{ fontFamily: "'Cafe24 Ssurround', serif" }}
                >
                    <div className="transform group-hover:scale-105 transition-transform duration-500 flex items-center justify-center">
                        <GrapefruitIcon />
                    </div>
                    <span className="mt-0.5">DemiSoda</span>
                </Link>

                {/* Navigation Links - Enhanced visibility */}
                <div className="hidden md:flex items-center gap-12 lg:gap-16 xl:gap-20">
                    <Link
                        href="#mood"
                        className="text-lg lg:text-xl text-walnut hover:text-coral transition-all duration-300 tracking-wider relative group px-3 py-2 rounded"
                        style={{ fontFamily: "'Cafe24 Ssurround', serif" }}
                    >
                        <span>Mood</span>
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-coral transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                    <Link
                        href="#scent"
                        className="text-lg lg:text-xl text-walnut hover:text-coral transition-all duration-300 tracking-wider relative group px-3 py-2 rounded"
                        style={{ fontFamily: "'Cafe24 Ssurround', serif" }}
                    >
                        <span>Scent</span>
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-coral transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                    <Link
                        href="#taste"
                        className="text-lg lg:text-xl text-walnut hover:text-coral transition-all duration-300 tracking-wider relative group px-3 py-2 rounded"
                        style={{ fontFamily: "'Cafe24 Ssurround', serif" }}
                    >
                        <span>Taste</span>
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-coral transition-all duration-300 group-hover:w-full"></span>
                    </Link>

                    {/* Get Zesty - Clean, no underline */}
                    <Link
                        href="#zesty"
                        className="text-lg lg:text-xl text-walnut hover:text-coral transition-all duration-300 tracking-wider"
                        style={{ fontFamily: "'Cafe24 Ssurround', serif" }}
                    >
                        Get Zesty
                    </Link>
                </div>
            </div>
        </nav>
    );
}
