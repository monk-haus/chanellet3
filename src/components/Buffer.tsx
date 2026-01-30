"use client";

interface BufferProps {
    size?: "small" | "medium" | "large" | "massive";
}

export default function Buffer({ size = "massive" }: BufferProps) {
    const heights = {
        small: "h-24",
        medium: "h-40",
        large: "h-64",
        massive: "h-[40vh]"
    };

    return <div className={`w-full ${heights[size]} bg-transparent pointer-events-none`} />;
}