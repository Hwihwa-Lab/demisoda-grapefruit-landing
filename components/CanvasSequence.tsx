"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

// OPTIMIZED: Reduced from 200 to 25 for rapid loading and performance
const FRAME_COUNT = 25;

export default function CanvasSequence() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Preload all images (Only 25 now - much faster!)
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            const frameNumber = i.toString().padStart(3, "0");
            img.src = `/frames/ezgif-frame-${frameNumber}.jpg`;

            img.onload = () => {
                loadedCount++;
                if (loadedCount === FRAME_COUNT) {
                    setImagesLoaded(true);
                }
            };

            loadedImages.push(img);
        }

        setImages(loadedImages);
    }, []);

    // Resize canvas and setup context (High-DPI support)
    const setupCanvas = useCallback(() => {
        if (!canvasRef.current) return;

        const canvas = canvasRef.current;
        const dpr = window.devicePixelRatio || 1;
        const { innerWidth, innerHeight } = window;

        // Set display size
        canvas.style.width = `${innerWidth}px`;
        canvas.style.height = `${innerHeight}px`;

        // Set actual size in memory (scaled for high-DPI)
        canvas.width = Math.floor(innerWidth * dpr);
        canvas.height = Math.floor(innerHeight * dpr);

        // Setup context for the first time or after resize
        const ctx = canvas.getContext("2d");
        if (ctx) {
            ctx.setTransform(1, 0, 0, 1, 0, 0); // Reset transform before scaling
            ctx.scale(dpr, dpr);

            // Image smoothing settings
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = "high";

            // FILTERS FOR OPTIMIZED SOURCE
            ctx.filter = "contrast(1.08) brightness(1.02) saturate(1.05)";
        }
    }, []);

    // Render frame function
    const renderFrame = useCallback((frameIndex: number) => {
        if (!canvasRef.current || !images[frameIndex]) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[frameIndex];
        if (!img.complete) return;

        const { innerWidth, innerHeight } = window;

        const scale = Math.max(
            innerWidth / img.width,
            innerHeight / img.height
        );

        const scaledWidth = img.width * scale;
        const scaledHeight = img.height * scale;

        const x = Math.round((innerWidth - scaledWidth) / 2);
        const y = Math.round((innerHeight - scaledHeight) / 2);

        ctx.clearRect(0, 0, innerWidth, innerHeight);
        ctx.drawImage(img, x, y, Math.round(scaledWidth), Math.round(scaledHeight));
    }, [images]);

    // Initial setup and render
    useEffect(() => {
        if (imagesLoaded) {
            setupCanvas();
            renderFrame(0);
        }
    }, [imagesLoaded, setupCanvas, renderFrame]);

    // Draw image based on scroll
    useEffect(() => {
        if (!imagesLoaded) return;

        const unsubscribe = scrollYProgress.on("change", (latest) => {
            const frameIndex = Math.min(
                Math.floor(latest * FRAME_COUNT),
                FRAME_COUNT - 1
            );
            renderFrame(frameIndex);
        });

        return () => unsubscribe();
    }, [scrollYProgress, renderFrame, imagesLoaded]);

    // Handle resize
    useEffect(() => {
        if (!imagesLoaded) return;

        const handleResize = () => {
            setupCanvas();
            const latest = scrollYProgress.get();
            const frameIndex = Math.min(
                Math.floor(latest * FRAME_COUNT),
                FRAME_COUNT - 1
            );
            renderFrame(frameIndex);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [imagesLoaded, scrollYProgress, setupCanvas, renderFrame]);

    return (
        <>
            {/* Scroll Container */}
            <div ref={containerRef} style={{ height: "400vh" }} />

            {/* Fixed Canvas with Noise Overlay */}
            <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="w-full h-full"
                />

                {/* 
                  SUBTLE NOISE OVERLAY
                  Increased slightly (0.12 -> 0.15) 
                  to add texture and aid continuity between fewer frames.
                */}
                <div
                    className="absolute inset-0 opacity-[0.15] mix-blend-overlay"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'repeat',
                    }}
                />
            </div>

            {/* Loading Indicator */}
            {!imagesLoaded && (
                <div className="fixed inset-0 flex items-center justify-center bg-cream z-50">
                    <p className="text-walnut font-serif text-2xl">Loading...</p>
                </div>
            )}
        </>
    );
}
