"use client";

import { useEffect, useState } from "react";
import ParticlesBackground from "./components/ParticlesBackground";
import SocialLinks from "./components/SocialLinks";
import projects from "./projects";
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

          return (
            <section
              className={`intro-panel${id === "projects" ? " projects-panel" : ""}`}
              id={id}
              key={id}
              aria-labelledby={`${id}-heading`}
            >
              <div
                className={`intro-copy${id === "projects" ? " projects-intro" : ""}`}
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
                    <details className="project-item" key={project.name}>
                      <summary className="project-row">
                        <span className="project-year">{project.year}</span>
                        <span className="project-name">{project.name}</span>
                        <span className="project-language">
                          {project.language}
                        </span>
                        <span
                          className="project-chevron"
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="project-details">
                        <p className="project-description">
                          {project.description}
                        </p>
                        <a
                          className="project-repo-link"
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View repository <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </details>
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
