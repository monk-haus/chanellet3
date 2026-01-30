import ProjectCard from "./ProjectCard";

const MOCK_PROJECTS = [
    {
        id: 1,
        title: "Aircraft Carrier",
        year: "2025",
        medium: "Digital Photography",
        src: "/assets/images/1.webp",
    },
    {
        id: 2,
        title: "Ship Life",
        year: "2025",
        medium: "Digital Photography",
        src: "/assets/images/2.webp",
    },
    {
        id: 3,
        title: "Afterschool // Garden",
        year: "2025",
        medium: "Digital Photography",
        src: "/assets/images/3.webp",
    },
    {
        id: 4,
        title: "Afterschool // Kickball",
        year: "2025",
        medium: "Digital Photography",
        src: "/assets/images/4.webp",
    },
    {
        id: 5,
        title: "Kids Burn Camp",
        year: "2025",
        medium: "Digital Photography",
        src: "/assets/images/5.webp",
    },
];

export default function GalleryStream() {
    return (
        <section className="w-full max-w-screen-xl mx-auto px-4 md:px-12 pb-32 z-10 relative">
            <div className="flex flex-col w-full">
                {MOCK_PROJECTS.map((project, index) => (
                    <ProjectCard
                        key={project.id}
                        index={index}
                        {...project}
                    />
                ))}
            </div>
        </section>
    );
}