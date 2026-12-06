import {
    FaGithub,
    FaKeybase,
    FaLinkedin,
    FaOrcid,
} from "react-icons/fa6";

const socialLinks = [
    {
        label: "GitHub",
        href: "https://github.com/ayvacs",
        Icon: FaGithub,
    },
    {
        label: "Keybase",
        href: "https://keybase.io/wispaelis",
        Icon: FaKeybase,
    },
    {
        label: "LinkedIn",
        href: "https://linkedin.com/in/dpecak",
        Icon: FaLinkedin,
    },
    {
        label: "ORCID",
        href: "https://orcid.org/0009-0009-8313-5587",
        Icon: FaOrcid,
    },
];

export default function SocialLinks() {
    return (
        <nav className="social-links" aria-label="Social profiles">
            {socialLinks.map(({ label, href, Icon }) => (
                <a
                    key={label}
                    className="social-link"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                >
                    <Icon aria-hidden="true" />
                </a>
            ))}
        </nav>
    );
}
