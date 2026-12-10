"use client";

import { useEffect, useState } from "react";
import ParticlesBackground from "./components/ParticlesBackground";
import PapersList from "./components/PapersList";
import ProjectsList from "./components/ProjectsList";
import Sidebar from "./components/Sidebar";
import sections, { sectionIds, type SectionId } from "./sections";

export default function Home() {
    const [activeSection, setActiveSection] = useState<SectionId>("projects");

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visibleSections = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                const visibleSection = sectionIds.find(
                    (id) => id === visibleSections[0]?.target.id,
                );

                if (visibleSection)
                    setActiveSection(visibleSection);
            },
            { threshold: [0.25, 0.5, 0.75] },
        );

        sectionIds.forEach((id) => {
            const section = document.getElementById(id);
            if (section)
                observer.observe(section);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <div className="site-shell">
            <ParticlesBackground />
            <Sidebar activeSection={activeSection} />

            <main className="main-content">
                {sectionIds.map((id) => {
                    const section = sections[id];
                    const isListingSection = id === "projects" || id === "research-papers";

                    return (
                        <section
                            className={`intro-panel${isListingSection ? " projects-panel" : ""}`}
                            id={id}
                            key={id}
                            aria-label={id === "projects" ? section.title : undefined}
                            aria-labelledby={id === "projects" ? undefined : `${id}-heading`}
                        >
                            {id !== "projects" && (
                                <div
                                    className={`intro-copy${isListingSection ? " projects-intro" : ""}`}
                                >
                                    <h2 id={`${id}-heading`}>{section.title}</h2>
                                    {section.description?.map((paragraph, index) => (
                                        <p className="intro-description" key={index}>
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>
                            )}

                            {id === "projects" && <ProjectsList />}
                            {id === "research-papers" && <PapersList />}
                        </section>
                    );
                })}
            </main>
        </div>
    );
}
