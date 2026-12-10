"use client";

import { useEffect, useState } from "react";
import ParticlesBackground from "./components/ParticlesBackground";
import PapersList from "./components/PapersList";
import ProjectsList from "./components/ProjectsList";
import Sidebar from "./components/Sidebar";
import sections, { sectionIds, type SectionId } from "./sections";

export default function Home() {
    const [activeSection, setActiveSection] = useState<SectionId>("about-me");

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
                            aria-labelledby={`${id}-heading`}
                        >
                            <div
                                className={`intro-copy${isListingSection ? " projects-intro" : ""}`}
                            >
                                {/* Header */ }
                                {/* About Me has a one-level bigger header */}
                                {id === "about-me" ? (
                                    <h1 id={`${id}-heading`}>{section.title}</h1>
                                ) : (
                                    <h2 id={`${id}-heading`}>{section.title}</h2>
                                )}
                                
                                {/* Description */}
                                {section.description?.map((paragraph, index) => (
                                    <p className="intro-description" key={index}>
                                        {paragraph}
                                    </p>
                                ))}
                            </div>

                            {id === "projects" && <ProjectsList />}
                            {id === "research-papers" && <PapersList />}
                        </section>
                    );
                })}
            </main>
        </div>
    );
}
