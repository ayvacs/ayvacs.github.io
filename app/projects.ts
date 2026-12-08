type Project = {
    year: number;
    name: string;
    language: string;
    description: string;
    url?: string;
    license?: string;
    banner?: string;
    link?: {
        label: string;
        url: string;
    };
};

const projects: readonly Project[] = [
    {
        year: 2026,
        name: "Pokédex Online",
        language: "Next.js + TypeScript",
        description: "A comprehensive Pokédex built with Next.js and PokéAPI, featuring Pokémon organized by generation. Data is fetched at build time and cached to minimize browser overhead and API requests, keeping information up to date with the latest Pokémon releases.",
        url: "https://github.com/ayvacs/dex",
        license: "the Unlicense",
        banner: "https://raw.githubusercontent.com/ayvacs/dex/main/public/banner.png",
        link: {
            label: "Open website",
            url: "https://ayvacs.com/dex/"
        }
    },
    {
        year: 2026,
        name: "Java One-Time Password",
        language: "Java",
        description: "A Java 17 library implementing TOTP and HOTP authentication according to RFC 6238 and RFC 4226. Generates and validates time-based one-time passwords, supports authenticator-compatible provisioning URIs, and includes an examplar Swing application with persistent session storage.",
        url: "https://github.com/ayvacs/jotp",
        license: "the Unlicense",
        banner: "https://raw.githubusercontent.com/ayvacs/jotp/refs/heads/main/assets/banner.png",
        link: {
            label: "View documentation",
            url: "https://ayvacs.com/jotp/"
        }
    },
    {
        year: 2026,
        name: "Infinite Express",
        language: "Godot + GDScript",
        description: "An infinitely long, increasingly difficult train robbery game created for the 2026 3x3x3 Game Jam; Infinite Express ranked #2 in Polish and #11 overall out of 130 entries! Features procedurally generated train cars and characters, a custom three-tone crosshatching shader, synthesized chiptune audio, and escalating gameplay difficulty. Fight through each carriage using WASD and IJKL before the passengers strike!",
        url: "https://github.com/ayvacs/infinite-express",
        license: "the Unlicense",
        banner: "https://raw.githubusercontent.com/ayvacs/infinite-express/refs/heads/main/branding/gh-banner.png",
        link: {
            label: "Play online",
            url: "https://itch.io/jam/3x3x3-jam/rate/5496165"
        }
    },
    {
        year: 2025,
        name: "Volunteer Operations and Coordination Platform",
        language: "Figma",
        description: "I designed a mobile volunteer scheduling experience for Harvest Hands, making it easier for volunteers to discover, book, and manage shifts in one place. Together with four other groupmates, I created intuitive calendar views, streamlined booking flows, and clear confirmation screens to simplify scheduling and prevent errors. We refined the interface through heuristic evaluations and usability testing, translating user feedback into practical design improvements. Over the course of a semester, we delivered a fully interactive Figma prototype. This was a collaborative group project for CIS*2170 (User Interface Design), University of Guelph.",
        banner: "portfolio/banners/cis2170.png",
    },
    {
        year: 2025,
        name: "Gradient",
        language: "Roblox + Luau",
        description: "A lightweight Roblox library for generating smooth color gradients between two Color3 values. Supports discrete color lookup, linear interpolation, retrieving the complete gradient, and iterating through generated colors with a custom Java-like iterator class.",
        url: "https://github.com/ayvacs/gradient",
        license: "the Unlicense",
    },
    {
        year: 2024,
        name: "Proton",
        language: "Roblox + Luau",
        description: "A declarative UI library for Roblox that simplifies instance creation and event integration. Provides a convenient syntax for constructing GUI hierarchies, configuring instance properties, nesting child elements, and connecting functionality directly to events.",
        url: "https://github.com/ayvacs/Proton",
        license: "MIT",
        link: {
            label: "Documentation",
            url: "https://ayvacs.com/Proton/"
        }
    },
    {
        year: 2024,
        name: "ChatMessageService",
        language: "Roblox + Luau",
        description: "A lightweight Roblox module to assist creators with displaying system messages through text chat. Supports sending messages to individual players, selected groups, or entire servers, with optional RichText formatting and separate server-side and client-side methods.",
        url: "https://github.com/ayvacs/chat-message-service",
        license: "MIT",
    },
    {
        year: 2024,
        name: "EaZy DataStores (EZ_DS)",
        language: "Roblox + Luau",
        description: "A Roblox DataStore wrapper that simplifies persistent player data management and reduces repetitive boilerplate. Provides methods for retrieving, updating, and incrementing individual values, alongside batch operations for reading and writing multiple key-value pairs.",
        url: "https://github.com/ayvacs/ez-ds",
        license: "MIT",
    },
    {
        year: 2024,
        name: "PiSlice",
        language: "Java",
        description: "A Java number system that extracts numerical slices from the digits of π. Supports constructing slices from index ranges or other PiSlice instances, converting results into integer and long representations, and composing nested slices into larger expressions.",
        url: "https://github.com/ayvacs/pislice",
        license: "the Unlicense",
    },
    {
        year: 2022,
        name: "GameBoy Online",
        language: "JavaScript",
        description: "A browser-based Game Boy Advance emulator that lets users play games directly in their browser. Built on an existing open-source emulator, with a custom graphical interface and web deployment. I maintain the public repository, overseeing community contributions, issues, pull requests, and ongoing development.",
        url: "https://github.com/ayvacs/gba.js.org",
        license: "MIT",
        link: {
            label: "Play online",
            url: "https://gba.js.org/"
        }
    },
    {
        year: 2021,
        name: "Simple Picture-in-Picture",
        language: "JavaScript",
        description: "A cross-browser extension for quickly opening videos in a floating Picture-in-Picture window. Adds a convenient interface for invoking the native Picture-in-Picture API and supports installation on Chromium-based browsers and Mozilla Firefox.",
        url: "https://github.com/ayvacs/simple-pip",
        license: "MIT",
        banner: "https://raw.githubusercontent.com/ayvacs/simple-pip/main/assets/screenshot.png",
        link: {
            label: "Open website",
            url: "https://simple-pip.js.org/"
        }
    },
];

export default projects;