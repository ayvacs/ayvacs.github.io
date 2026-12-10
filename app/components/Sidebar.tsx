// this Component represents the left/top sidebar

import sections, { sectionIds, type SectionId } from "../sections";
import SocialLinks from "./SocialLinks";

type SidebarProps = {
    activeSection: SectionId;
};

export default function Sidebar({ activeSection }: SidebarProps) {
    return (
        <aside className="sidebar">
            <a className="wordmark" href="#about-me" aria-label="ayvacs home">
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
                <a
                    className="nav-item blog-link"
                    href="https://ayvacs.com/blog"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <span className="nav-indicator" aria-hidden="true" />
                    blog
                    <span className="external-mark" aria-hidden="true">↗</span>
                </a>
            </nav>
            <SocialLinks />
        </aside>
    );
}