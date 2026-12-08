"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import ParticlesBackground from "./components/ParticlesBackground";
import SocialLinks from "./components/SocialLinks";
import papers from "./papers";
import projects from "./projects";
import sections, { sectionIds, type SectionId } from "./sections";

export default function Home() {
  const [activeSection, setActiveSection] = useState<SectionId>("about-me");
  const [openProject, setOpenProject] = useState<string | null>(null);

  const toggleProject = (name: string) => {
    setOpenProject((current) => (current === name ? null : name));
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const visibleSection = sectionIds.find(
          (id) => id === visibleSections[0]?.target.id,
        );

        if (visibleSection) {
          setActiveSection(visibleSection);
        }
      },
      { threshold: [0.25, 0.5, 0.75] },
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);

      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-shell">
      <ParticlesBackground />
      <aside className="sidebar">
        <a
          className="wordmark"
          href="#about-me"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ayvacs home"
        >
          ayvacs<span>.</span>
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          <div className="site-links">
            {sectionIds.map((id) => (
              <a
                key={id}
                className="nav-item"
                href={`#${id}`}
                rel="noopener noreferrer"
                aria-current={activeSection === id ? "location" : undefined}
              >
                <span className="nav-indicator" aria-hidden="true" />
                {sections[id].label}
              </a>
            ))}
          </div>
          <a
            className="nav-item blog-link"
            href="https://ayvacs.com/blog"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="nav-indicator" aria-hidden="true" />
            blog
            <span className="external-mark" aria-hidden="true">
              ↗
            </span>
          </a>
        </nav>

        <SocialLinks />
      </aside>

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
                {"eyebrow" in section && (
                  <p className="eyebrow">{section.eyebrow}</p>
                )}
                {id === "about-me" ? (
                  <h1 id={`${id}-heading`}>{section.title}</h1>
                ) : (
                  <h2 id={`${id}-heading`}>{section.title}</h2>
                )}
                {section.description?.map((paragraph, index) => (
                    <p className="intro-description" key={index}>
                      {paragraph}
                    </p>
                ))}
                {"note" in section && typeof section.note === "string" && (
                  <>
                    <div className="intro-divider" />
                    <p className="intro-note">{section.note}</p>
                  </>
                )}
              </div>

              {id === "projects" && (
                <div className="project-list">
                  {projects.map((project) => (
                    <div
                      className={`project-item${openProject === project.name ? " is-open" : ""}`}
                      key={project.name}
                    >
                      <button
                        type="button"
                        className="project-row"
                        aria-expanded={openProject === project.name}
                        aria-controls={`${project.name}-details`}
                        onClick={() => toggleProject(project.name)}
                      >
                        <span className="project-year">{project.year}</span>
                        <span className="project-name">{project.name}</span>
                        <span className="project-language">
                          {project.language}
                        </span>
                        <span
                          className="project-chevron"
                          aria-hidden="true"
                        />
                      </button>
                      <div
                        className="project-details-shell"
                        id={`${project.name}-details`}
                      >
                        <div className="project-details-inner">
                          <div className="project-details">
                            {project.banner && (
                              <a
                                target="_blank"
                                href={project.link && project.link.url
                                  ? project.link.url
                                  : project.url}
                              >{/* if custom link exists, use it; otherwise use git repo link */}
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
                              </a>
                            )}
                            <p className="project-description">
                              {project.description}
                            </p>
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
                  ))}
                </div>
              )}
              {id === "research-papers" && (
                <div className="project-list paper-list">
                  {papers.map((paper) => (
                    <a
                      className="project-row paper-row"
                      href={paper.url}
                      key={paper.title}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="project-year">{paper.date}</span>
                      <span className="project-name paper-name">{paper.title}</span>
                      <span className="paper-external-mark" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </main>
    </div>
  );
}
