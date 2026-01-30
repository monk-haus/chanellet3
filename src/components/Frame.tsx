"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, Variants } from "framer-motion";

export default function Frame() {
    const pathname = usePathname();
    const currentYear = new Date().getFullYear();

    const fadeVariant: Variants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 1.2, ease: "easeOut" } },
    };

    return (
        <motion.header
            initial="hidden"
            animate="visible"
            variants={fadeVariant}
            className="fixed inset-0 z-50 pointer-events-none select-none text-carbon"
        >
            <div className="absolute top-frame-mobile left-frame-mobile md:top-frame md:left-frame pointer-events-auto">
                <Link
                    href="/"
                    className="font-playfair font-medium italic text-lg tracking-tight hover:opacity-60 transition-opacity"
                >
                    chanelle
                </Link>
            </div>

            <div className="absolute top-frame-mobile right-frame-mobile md:top-frame md:right-frame pointer-events-auto">
                <Link
                    href="/index"
                    className={`font-inter text-xs uppercase tracking-widest hover:opacity-60 transition-opacity ${pathname === '/index' ? 'underline decoration-1 underline-offset-4' : ''}`}
                >
                    Index
                </Link>
            </div>

            <div className="absolute bottom-frame-mobile left-frame-mobile md:bottom-frame md:left-frame pointer-events-auto">
                <Link
                    href="/info"
                    className={`font-inter text-xs uppercase tracking-widest hover:opacity-60 transition-opacity ${pathname === '/info' ? 'underline decoration-1 underline-offset-4' : ''}`}
                >
                    Info
                </Link>
            </div>

            <div className="absolute bottom-frame-mobile right-frame-mobile md:bottom-frame md:right-frame pointer-events-auto">
                <span className="font-inter text-xs text-carbon/60">
                    © {currentYear}
                </span>
            </div>
        </motion.header>
    );
}