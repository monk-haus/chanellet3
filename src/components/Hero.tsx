"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
    const { scrollY } = useScroll();

    const opacity = useTransform(scrollY, [0, 300], [1, 0]);
    const y = useTransform(scrollY, [0, 300], [0, -50]);

    return (
        <section className="h-screen w-full flex items-center justify-center relative overflow-hidden">
            <motion.div
                style={{ opacity, y }}
                className="flex flex-col items-center z-0"
            >
                <h1 className="font-playfair italic text-6xl md:text-8xl lg:text-9xl tracking-tighter text-carbon text-center leading-none">
                    Selected Works
                </h1>
                <p className="mt-6 font-inter text-xs md:text-sm uppercase tracking-[0.2em] text-carbon/50">
                    Curated Photography
                </p>
            </motion.div>
        </section>
    );
}