"use client";

import { useEffect } from "react";

// Configuration exported from the particlesjs playground at
// https://vincentgarreau.com/particles.js
const config = { particles: { number: { value: 55, density: { enable: true, value_area: 900, }, }, color: { value: "#a78bfa", }, shape: { type: "circle", }, opacity: { value: 0.45, random: true, }, size: { value: 2, random: true, }, line_linked: { enable: true, distance: 150, color: "#7c6db1", opacity: 0.24, width: 1, }, move: { enable: true, speed: 0.6, direction: "none", random: false, straight: false, out_mode: "out", bounce: false, }, }, interactivity: { detect_on: "canvas", events: { onhover: { enable: false, }, onclick: { enable: false, }, resize: true, }, }, retina_detect: true,} 

type ParticleInstance = {
    pJS: {
        canvas: { el: HTMLCanvasElement };
        fn: { drawAnimFrame: number };
    };
};

declare global {
    interface Window {
        particlesJS: (tagId: string, config: Record<string, unknown>) => void;
        pJSDom: ParticleInstance[] | null;
    }
}

export default function ParticlesBackground() {
    useEffect(() => {
        let active = true;
        let instance: ParticleInstance | undefined;

        import("particles.js").then(() => {
            if (!active)
                return;
            
            window.particlesJS("particles-js", config);
            instance = window.pJSDom?.at(-1);
        });

        return () => {
            active = false;
            if (!instance)
                return;

            window.cancelAnimationFrame(instance.pJS.fn.drawAnimFrame);
            instance.pJS.canvas.el.remove();
            window.pJSDom = (window.pJSDom ?? []).filter(
                (particleInstance) => particleInstance !== instance,
            );
        };
    }, []);

    return <div id="particles-js" className="particles-background" aria-hidden="true" />;
}
