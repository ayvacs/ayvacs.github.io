import type { NextConfig } from "next";

const isPagesExport = process.env.PAGES_EXPORT === "true";
const pagesBasePath = isPagesExport
    ? (process.env.PAGES_BASE_PATH ?? "")
    : "";

const nextConfig: NextConfig = {
    ...(isPagesExport
        ? {
            output: "export",
            basePath: pagesBasePath,
            assetPrefix: pagesBasePath,
            cacheComponents: false,
            partialPrefetching: false,
        }
        : {}),
    experimental: {
        agentFeedback: false,
        agentUpgrade: false
    },
    agentRules: false,
    cacheComponents: isPagesExport ? false : true,
    partialPrefetching: isPagesExport ? false : true,
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
            },
        },
    },
};

export default nextConfig;
