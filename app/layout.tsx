// Root application layout
// Defines fonts and css


// ==============================
// Imports
// ==============================

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Space_Mono } from "next/font/google";
import PageLoader from "./components/PageLoader";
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

export const metadata: Metadata = {
    title: "ayvacs.com",
    description: "my personal website",
    icons: {
        icon: [
            {
                url: "/favicon/light/favicon.ico",
                media: "(prefers-color-scheme: light)",
            },
            {
                url: "/favicon/light/favicon-16x16.png",
                sizes: "16x16",
                type: "image/png",
                media: "(prefers-color-scheme: light)",
            },
            {
                url: "/favicon/light/favicon-32x32.png",
                sizes: "32x32",
                type: "image/png",
                media: "(prefers-color-scheme: light)",
            },
            {
                url: "/favicon/dark/favicon.ico",
                media: "(prefers-color-scheme: dark)",
            },
            {
                url: "/favicon/dark/favicon-16x16.png",
                sizes: "16x16",
                type: "image/png",
                media: "(prefers-color-scheme: dark)",
            },
            {
                url: "/favicon/dark/favicon-32x32.png",
                sizes: "32x32",
                type: "image/png",
                media: "(prefers-color-scheme: dark)",
            },
        ],
        apple: [
            {
                url: "/favicon/light/apple-touch-icon.png",
                media: "(prefers-color-scheme: light)",
            },
            {
                url: "/favicon/dark/apple-touch-icon.png",
                media: "(prefers-color-scheme: dark)",
            },
        ],
        other: [
            {
                rel: "manifest",
                url: "/favicon/light/site.webmanifest",
                media: "(prefers-color-scheme: light)",
            },
            {
                rel: "manifest",
                url: "/favicon/dark/site.webmanifest",
                media: "(prefers-color-scheme: dark)",
            },
        ],
    },
};


// ==============================
// Root
// ==============================

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html
            lang="en"
            className={`${spaceMono.className} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                <PageLoader />
                {children}
            </body>
        </html>
    );
}

