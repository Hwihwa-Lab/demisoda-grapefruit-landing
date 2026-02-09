"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ScrollSectionProps {
    headline: string;
    subtext: string;
    scrollRange: [number, number];
    children?: React.ReactNode;
    layout?: 'default' | 'horizontal';
    forceSingleLine?: boolean;
}

export default function ScrollSection({
    headline,
    subtext,
    scrollRange,
    children,
    layout = 'default',
    forceSingleLine = false,
}: ScrollSectionProps) {
    const sectionRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll();

    // Brush stroke fade-in effect
    const opacity = useTransform(
        scrollYProgress,
        [
            scrollRange[0],
            scrollRange[0] + 0.08,
            scrollRange[1] - 0.08,
            scrollRange[1],
        ],
        [0, 1, 1, 0]
    );

    const y = useTransform(
        scrollYProgress,
        [scrollRange[0], scrollRange[0] + 0.12],
        [30, 0]
    );

    const filter = useTransform(
        scrollYProgress,
        [scrollRange[0], scrollRange[0] + 0.08],
        ["blur(4px)", "blur(0px)"]
    );

    const headlineLines = headline.split('|');
    const subtextLines = subtext.split('|');

    return (
        <motion.div
            ref={sectionRef}
            style={{ opacity, y, filter }}
            className="fixed left-0 top-0 h-screen w-full flex flex-col justify-center pointer-events-none"
        >
            <div
                className="pr-8 transition-all duration-300"
                style={{
                    paddingLeft: 'clamp(40px, 8vw, 160px)',
                    zIndex: 10
                }}
            >
                {/* Text Container - 문구 블록 (max-w 제거하여 자연스러운 줄바꿈) */}
                <div className="flex flex-col space-y-6">
                    {/* Headline */}
                    <h2
                        className="text-walnut font-bold"
                        style={{
                            fontFamily: "'Cafe24 Ssurround', serif",
                            fontSize: forceSingleLine ? 'clamp(2rem, 4.5vw, 6rem)' : 'clamp(3rem, 6vw, 7rem)',
                            lineHeight: '1.25',
                            wordBreak: 'keep-all',
                            whiteSpace: forceSingleLine ? 'nowrap' : 'normal',
                            textShadow: '0 4px 20px rgba(61, 43, 31, 0.08)'
                        }}
                    >
                        {headlineLines.map((line, index) => (
                            <div key={index} className="block">
                                {line}
                            </div>
                        ))}
                    </h2>

                    {/* Subtext */}
                    <div
                        className="text-walnut/80"
                        style={{
                            fontFamily: "'Cafe24 Ssurround', serif",
                            fontSize: 'clamp(1.5rem, 3vw, 3.5rem)',
                            letterSpacing: '0.02em',
                            lineHeight: '1.4',
                            wordBreak: 'keep-all'
                        }}
                    >
                        {subtextLines.map((line, index) => (
                            <div key={index} className="block">
                                {line}
                            </div>
                        ))}
                    </div>

                    {/* Children (Button) - 문구 아래 오른쪽 정렬 */}
                    {children && (
                        <div
                            className="pointer-events-auto"
                            style={{
                                paddingTop: '8px',
                                paddingLeft: 'clamp(100px, 20vw, 300px)'
                            }}
                        >
                            {children}
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
