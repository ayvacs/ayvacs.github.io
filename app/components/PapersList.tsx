// this Component represents the list of Research Papers.
// update the list by editing app/papers.ts

import papers from "../papers";

export default function PapersList() {
    return (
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
                    <span className="paper-external-mark" aria-hidden="true">↗</span>
                </a>
            ))}
        </div>
    );
}
