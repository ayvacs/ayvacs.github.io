"use client";

import { useEffect } from "react";

type ParticleInstance = {
  pJS: {
    canvas: {
      el: HTMLCanvasElement;
    };
    fn: {
      drawAnimFrame: number;
    };
  };
};

declare global {
  interface Window {
    particlesJS: (tagId: string, config: Record<string, unknown>) => void;
    pJSDom: ParticleInstance[] | null;
  }
}

function isConfig(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export default function ParticlesBackground() {
  useEffect(() => {
    let active = true;
    let instance: ParticleInstance | undefined;

    void (async () => {
      try {
        await import("particles.js");

        const response = await fetch("./particles-config.json");
        if (!response.ok) {
          throw new Error(`Could not load particle config: ${response.status}`);
        }

        const config: unknown = await response.json();
        if (!isConfig(config)) {
          throw new Error("Particle config must be a JSON object.");
        }
        if (!active) {
          return;
        }

        window.particlesJS("particles-js", config);
        instance = window.pJSDom?.at(-1);
      } catch (error) {
        if (active) {
          console.error("Failed to initialize particles.js.", error);
        }
      }
    })();

    return () => {
      active = false;
      if (instance) {
        window.cancelAnimationFrame(instance.pJS.fn.drawAnimFrame);
        instance.pJS.canvas.el.remove();
        window.pJSDom = (window.pJSDom ?? []).filter(
          (particleInstance) => particleInstance !== instance,
        );
      }
    };
  }, []);

  return <div id="particles-js" className="particles-background" aria-hidden="true" />;
}
