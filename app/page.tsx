"use client";

import { useEffect, useState } from "react";

const projects = [
    {
        year: 2026,
        name: "dex",
        language: "TypeScript",
        description:
            "A fast, informative, and beautiful Pokédex viewer built with Next.js and PokéAPI. This is my first Next.js project; an optimized and more informative remake of an original project from 2021.",
        url: "https://github.com/ayvacs/dex",
    },
    {
        year: 2026,
        name: "jotp",
        language: "Java",
        description:
            "Java 17 library for generating and validating Time-based One-Time Passwords as specified by RFC 6238 and RFC 4226.",
        url: "https://github.com/ayvacs/jotp",
    },
    {
        year: 2026,
        name: "infinite-express",
        language: "GDScript",
        description:
            "An infinitely long, increasingly difficult, train robbery game made for the 2026 3x3x3 Game Jam. Fight your way car-by-car using WASD and IJKL before the passengers strike!",
        url: "https://github.com/ayvacs/infinite-express",
    },
    {
        year: 2026,
        name: "clock-68k",
        language: "Assembly",
        description:
            "A clock and stopwatch written in Motorola 68000 Assembly, featuring interrupts and memory-mapped I/O",
        url: "https://github.com/ayvacs/clock-68k",
    },
    {
        year: 2024,
        name: "Proton",
        language: "Luau",
        description:
            "Flexible and powerful UI library for Roblox, allowing easy instance creation and integration of funtionality.",
        url: "https://github.com/ayvacs/Proton",
    },
    {
        year: 2021,
        name: "simple-pip",
        language: "JavaScript",
        description:
            "A cross-platform extension that adds a button to pop out videos using the Picture-in-Picture API.",
        url: "https://github.com/ayvacs/simple-pip",
    },
    {
        year: 2024,
        name: "chat-message-service",
        language: "Luau",
        description:
            "A lightweight Roblox module for sending system messages to one player, a subset of players, or every player — with optional RichText formatting — through the modern TextChatService API.",
        url: "https://github.com/ayvacs/chat-message-service",
    },
    {
        year: 2025,
        name: "gradient",
        language: "Luau",
        description:
            "Roblox library for creating smooth gradients, for UI or physical materials",
        url: "https://github.com/ayvacs/gradient",
    },
    {
        year: 2024,
        name: "ez-ds",
        language: "Luau",
        description: "Simple DataStore wrapper to reduce boilerplate",
        url: "https://github.com/ayvacs/ez-ds",
    },
    {
        year: 2024,
        name: "pislice",
        language: "Java",
        description: "Extract slices of numbers from the mathematical constant π (pi)",
        url: "https://github.com/ayvacs/pislice",
    },
] as const;

const sections = {
    "about-me": {
        label: "about me",
        title: "Hello, I’m ayvacs.",
        description:
            "My GitHub projects range from a Next.js Pokédex and Java libraries to Roblox tools, a browser Picture-in-Picture extension, a game-jam entry, and a Motorola 68000 Assembly clock. Across them, I work with TypeScript, Java, JavaScript, Luau, GDScript, and Assembly.",
    },
    projects: {
        label: "projects",
        eyebrow: "THINGS I’VE MADE",
        title: "Projects",
        description:
            "A collection of projects across web development, Java, Roblox, game development, and low-level programming.",
    },
} as const;

type SectionId = keyof typeof sections;
const sectionIds = Object.keys(sections) as SectionId[];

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
      <aside className="sidebar">
        <a className="wordmark" href="#about-me" aria-label="Ayvacs home">
          ayvacs<span>.</span>
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          <div className="site-links">
            {sectionIds.map((id) => (
              <a
                key={id}
                className="nav-item"
                href={`#${id}`}
                aria-current={activeSection === id ? "location" : undefined}
              >
                <span className="nav-indicator" aria-hidden="true" />
                {sections[id].label}
              </a>
            ))}
          </div>
          <a className="nav-item blog-link" href="https://ayvacs.com/blog">
            <span className="nav-indicator" aria-hidden="true" />
            blog
            <span className="external-mark" aria-hidden="true">
              ↗
            </span>
          </a>
        </nav>

        <nav className="social-links" aria-label="Social profiles">
          <a
            className="social-link"
            href="https://github.com/ayvacs"
            aria-label="GitHub"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.745.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.776.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
              />
            </svg>
          </a>
          <a
            className="social-link"
            href="https://keybase.io/wispaelis"
            aria-label="Keybase"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="7.5" cy="7.5" r="4.25" />
              <path d="m10.5 10.5 10 10m-3.5-3.5 2-2m-5-1 2-2" />
            </svg>
          </a>
          <a
            className="social-link"
            href="https://linkedin.com/in/dpecak"
            aria-label="LinkedIn"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
              />
            </svg>
          </a>
          <a
            className="social-link"
            href="https://orcid.org/0009-0009-8313-5587"
            aria-label="ORCID"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" strokeWidth="1.8" />
              <text
                x="12"
                y="16"
                fill="currentColor"
                stroke="none"
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
              >
                iD
              </text>
            </svg>
          </a>
        </nav>
      </aside>

      <main className="main-content">
        {sectionIds.map((id, index) => {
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
                {index === 0 ? (
                  <h1 id={`${id}-heading`}>{section.title}</h1>
                ) : (
                  <h2 id={`${id}-heading`}>{section.title}</h2>
                )}
                <p className="intro-description">{section.description}</p>
                {"note" in section && (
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
                        >
                          View repository <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </details>
                  ))}
                </div>
              )}

              <span className="panel-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")} — 03
              </span>
            </section>
          );
        })}
      </main>
    </div>
  );
}
