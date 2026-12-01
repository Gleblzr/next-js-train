"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const nextConfig = {
    /* config options here */
    cacheComponents: true,
    partialPrefetching: true,
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
            },
        },
    },
};
exports.default = nextConfig;
//# sourceMappingURL=next.config.js.map