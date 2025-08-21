import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
    plugins: [
        react(),
    ],
    build: {
        chunkSizeWarningLimit: 1000,
    },
    preview: {
        port: 3000,
    },
    server: {
        port: 3000,
    },
    resolve: {
        dedupe: ['react', 'react-dom']
    },
});
