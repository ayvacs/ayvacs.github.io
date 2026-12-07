type SectionContent = {
    label: string;
    title: string;
    eyebrow?: string;
    description?: readonly string[];
    note?: string;
};

const sections: Record<"about-me" | "projects" | "research-papers", SectionContent> = {
    "about-me": {
        label: "about me",
        title: "hello, i'm ayvacs",
        description: [
            "A lifelong coder with years of experience building beautiful and useful tools for others, I'm now building my software development career with a focus on building accessible, inclusive user experience.",
            "My projects range from websites built with Next.js and Java libraries to Roblox tools and game-jam entries. Across them, I work with TypeScript, Java, JavaScript, Luau, GDScript, and Assembly."
        ]
    },
    "projects": {
        label: "projects",
        title: "Projects"
    },
    "research-papers": {
        label: "research",
        title: "Research Papers"
    },
};

export type SectionId = keyof typeof sections;
export const sectionIds = Object.keys(sections) as SectionId[];

export default sections;
