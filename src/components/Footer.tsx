"use client";

export default function Footer() {

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="w-full py-32 flex flex-col items-center justify-center z-10 relative">

            <div className="flex flex-col items-center space-y-4 mb-12">
                <a
                    href="mailto:hello@chanellet3.com"
                    className="font-inter text-xs uppercase tracking-widest text-carbon/60 hover:text-carbon transition-colors"
                >
                    hello@chanellet3.com
                </a>
                <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-inter text-xs uppercase tracking-widest text-carbon/60 hover:text-carbon transition-colors"
                >
                    Instagram
                </a>
            </div>

            <button
                onClick={scrollToTop}
                className="group flex flex-col items-center space-y-2 opacity-40 hover:opacity-100 transition-opacity duration-500"
            >
                <span className="h-12 w-[1px] bg-carbon transform origin-bottom transition-transform duration-500 scale-y-50 group-hover:scale-y-100" />
                <span className="font-playfair italic text-sm text-carbon">
                    Return to Top
                </span>
            </button>

        </footer>
    );
}