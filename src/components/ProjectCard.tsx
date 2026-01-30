"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface ProjectProps {
    title: string;
    year: string;
    medium: string;
    src: string;
    index: number;
}

export default function ProjectCard({ title, year, medium, src, index }: ProjectProps) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="w-full flex flex-col items-center mb-40 md:mb-64 last:mb-0 group"
        >
            <div className="relative w-full h-[60vh] md:h-[80vh] flex justify-center items-center">
                <div className="relative h-full w-full overflow-hidden">
                    <Image
                        src={src}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 100vw, 80vw"
                        className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02] group-hover:opacity-95"
                        priority={index === 0}
                    />
                </div>
            </div>

            <div className="w-full max-w-4xl mt-6 flex flex-col md:flex-row md:justify-between items-start md:items-end px-4 md:px-0">
                <div className="flex flex-col">
                    <span className="font-playfair italic text-xl md:text-2xl text-carbon">
                        {title}
                    </span>
                    <span className="font-inter text-xs text-carbon/60 mt-1 uppercase tracking-widest">
                        {medium}
                    </span>
                </div>
                <span className="font-inter text-xs text-carbon/40 mt-2 md:mt-0">
                    {year}
                </span>
            </div>
        </motion.article>
    );
}