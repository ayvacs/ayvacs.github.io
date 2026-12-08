// this Component represents the list of Projects.
// update the list by editing app/projects.ts

"use client";

import Image from "next/image";
import { useState } from "react";
import projects from "../projects";

export default function ProjectsList() {
    const [openProject, setOpenProject] = useState<string | null>(null);

    const toggleProject = (name: string) => {
        setOpenProject((current) => (current === name ? null : name));
    };

    return (
        <div className="project-list">
            {projects.map((project) => {
                const isOpen = openProject === project.name;
                const detailsId = `${project.name}-details`;
                const bannerLink = project.link?.url ?? project.url;
                const banner = project.banner && (
                    <Image
                        className="project-banner"
                        src={project.banner}
                        alt={`${project.name} banner image`}
                        width={1200}
                        height={400}
                        loading="eager"
                        fetchPriority="low"
                        unoptimized
                    />
                );

                return (
                    <div
                        className={`project-item${isOpen ? " is-open" : ""}`}
                        key={project.name}
                    >
                        <button
                            type="button"
                            className="project-row"
                            aria-expanded={isOpen}
                            aria-controls={detailsId}
                            onClick={() => toggleProject(project.name)}
                        >
                            <span className="project-year">{project.year}</span>
                            <span className="project-name">{project.name}</span>
                            <span className="project-language">{project.language}</span>
                            <span className="project-chevron" aria-hidden="true" />
                        </button>
                        <div className="project-details-shell" id={detailsId}>
                            <div className="project-details-inner">
                                <div className="project-details">
                                    {banner &&
                                        (bannerLink ? (
                                            <a
                                                href={bannerLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                {banner}
                                            </a>
                                        ) : (
                                            banner
                                        ))}
                                    <p className="project-description">{project.description}</p>
                                    <div className="project-actions">
                                        {project.link && (
                                            <a
                                                className="project-repo-link"
                                                href={project.link.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                {project.link.label}
                                                <span aria-hidden="true">↗</span>
                                            </a>
                                        )}
                                        {project.url && (
                                            <a
                                                className="project-repo-link"
                                                href={project.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                View repository <span aria-hidden="true">↗</span>
                                            </a>
                                        )}
                                        {project.license && (
                                            <span className="project-license">
                                                Licensed under {project.license}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
