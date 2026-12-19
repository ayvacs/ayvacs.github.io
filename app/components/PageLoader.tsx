"use client";

import { useEffect, useState } from "react";

// Blank full-screen overlay that fades out once all page resources and fonts have finished loading
export default function PageLoader() {
    const [isLoaded, setIsLoaded] = useState(false);
    const [isRemoved, setIsRemoved] = useState(false);

    useEffect(() => {
        let active = true;
        let handleLoad: (() => void) | undefined;

        const waitForWindowLoad =
            document.readyState === "complete"
                ? Promise.resolve()
                : new Promise<void>((resolve) => {
                      handleLoad = () => resolve();
                      window.addEventListener("load", handleLoad, { once: true });
                  });

        const waitForFonts = document.fonts?.ready ?? Promise.resolve();

        Promise.all([waitForWindowLoad, waitForFonts]).then(() => {
            if (!active) return;
            requestAnimationFrame(() => {
                if (active) setIsLoaded(true);
            });
        });

        return () => {
            active = false;
            if (handleLoad) {
                window.removeEventListener("load", handleLoad);
            }
        };
    }, []);

    useEffect(() => {
        if (!isLoaded) return;

        const fallbackTimer = window.setTimeout(() => {
            setIsRemoved(true);
        }, 500);

        return () => window.clearTimeout(fallbackTimer);
    }, [isLoaded]);

    if (isRemoved) return null;

    return (
        <div
            className={`page-loader${isLoaded ? " is-loaded" : ""}`}
            aria-hidden="true"
            onTransitionEnd={(event) => {
                if (event.target === event.currentTarget && isLoaded) {
                    setIsRemoved(true);
                }
            }}
        />
    );
}
