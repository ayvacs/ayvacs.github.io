// Root application layout
// Defines fonts and css


// ==============================
// Imports
// ==============================

import type { Metadata } from "next";
import { Space_Mono } from "next/font/google";
import "./globals.css";


// ==============================
// Fonts
// ==============================

const spaceMono = Space_Mono({
    weight: "400",
});


// ==============================
// Metadata
// ==============================

const basePath =
    process.env.PAGES_EXPORT === "true" ? (process.env.PAGES_BASE_PATH ?? "") : "";

export const metadata: Metadata = {
    title: "ayvacs.com",
    description: "my personal website",
};


// ==============================
// Root
// ==============================

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${spaceMono.className} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">{children}</body>
        </html>
    );
}

