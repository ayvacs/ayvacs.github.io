type SectionContent = {
    label: string;
    title: string;
    description?: readonly string[];
};

const sections: Record<string, SectionContent> = {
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
