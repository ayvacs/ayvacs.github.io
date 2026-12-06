type Project = {
    year: number;
    name: string;
    language: string;
    description: string;
    url: string;
    license: string;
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
        description: "A fast, informative, and beautiful Pokédex viewer built with Next.js and PokéAPI.",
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
        description: "Java 17 library for generating and validating Time-based One-Time Passwords as specified by RFC 6238 and RFC 4226.",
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
        description: "An infinitely long, increasingly difficult, train robbery game made for the 2026 3x3x3 Game Jam. Fight your way car-by-car using WASD and IJKL before the passengers strike!",
        url: "https://github.com/ayvacs/infinite-express",
        license: "the Unlicense",
        banner: "https://raw.githubusercontent.com/ayvacs/infinite-express/refs/heads/main/branding/gh-banner.png",
        link: {
            label: "Play online",
            url: "https://ayvacs.itch.io/infinite-express"
        }
    },
    {
        year: 2025,
        name: "Gradient.luau",
        language: "Roblox + Luau",
        description: "Roblox library that enables creating smooth gradients for UI or physical materials.",
        url: "https://github.com/ayvacs/gradient",
        license: "the Unlicense",
    },
    {
        year: 2024,
        name: "Proton",
        language: "Roblox + Luau",
        description: "Flexible and powerful UI library for Roblox, allowing easy instance creation and integration of funtionality.",
        url: "https://github.com/ayvacs/Proton",
        license: "MIT",
        link: {
            label: "Documentation",
            url: "https://ayvacs.com/Proton/"
        }
    },
    {
        year: 2024,
        name: "Chat Message Service",
        language: "Roblox + Luau",
        description: "A lightweight Roblox module for sending system messages to one player, a subset of players, or every player - with optional RichText formatting - through the modern TextChatService API.",
        url: "https://github.com/ayvacs/chat-message-service",
        license: "MIT",
    },
    {
        year: 2024,
        name: "Easy DataStores (EZ_DS)",
        language: "Roblox + Luau",
        description: "Roblox library that makes it much easier to work with Data Stores, reducing boilerplate to help you persist data between game sessions.",
        url: "https://github.com/ayvacs/ez-ds",
        license: "MIT",
    },
    {
        year: 2024,
        name: "PiSlice",
        language: "Java",
        description: "A number system based on extracting slices of numbers from the mathematical constant π (pi)",
        url: "https://github.com/ayvacs/pislice",
        license: "the Unlicense",
    },
    {
        year: 2022,
        name: "GameBoy Online",
        language: "JavaScript",
        description: "I built the graphical user interface for a browser-based Game Boy Advance emulator, a fork of an existing open-source project. I continue to maintain the public repository (300+ stars, 200+ forks), handling issues and pull requests from open-source contributors and incorporating their feedback, and handling web development via GitHub Pages.",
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
        description: "A cross-platform extension that adds a button to pop out videos using the Picture-in-Picture API.",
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
