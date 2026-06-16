import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";

// https://vite.dev/config/
export default defineConfig({
    server: {
        /** В dev запросы к API уходят на Express (порт см. backend/.env PORT). */
        proxy: {
            "/calculatedCost": {
                target: "http://localhost:3000",
                changeOrigin: true,
            },
            "/api": {
                target: "http://localhost:3000",
                changeOrigin: true,
            },
            "/sendContacts": {
                target: "http://localhost:3000",
                changeOrigin: true,
            },
        },
    },
    plugins: [
        react(),
        svgr({
            include: "**/*.svg",
            exclude: "",
            svgrOptions: {
                exportType: "named",
                ref: true,
                svgo: false,
                titleProp: true,
            },
        }),
    ],
    resolve: {
        alias: {
            "@components": "/src/components",
            "@assets": "/src/assets",
            "@pages": "/src/pages",
            "@constants": "/src/constants",
            "@utils": "/src/utils",
            "@hooks": "/src/hooks"
        },
    },
});
