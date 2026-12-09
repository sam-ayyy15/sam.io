import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Projects on a Windows drive mounted in WSL (/mnt/c/...) don't deliver file
// change events to Linux, so Vite would keep serving stale code and miss new
// files in /public. Poll in that case.
declare const process: { cwd(): string };
const onWindowsMount = process.cwd().startsWith("/mnt/");

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: onWindowsMount ? { usePolling: true, interval: 300 } : undefined,
  },
  build: {
    target: "es2020",
    rollupOptions: {
      // Two pages: the portfolio and the SkyWatch Bharat project page (/skywatch/).
      input: {
        main: "index.html",
        skywatch: "skywatch/index.html",
      },
      output: {
        // Split big, rarely-changing libraries into their own long-cacheable
        // chunks. React gets its own chunk so the SkyWatch page, which has
        // no 3D, doesn't have to download three.js along with it.
        manualChunks(id: string) {
          if (!id.includes("node_modules")) return;
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return "react";
          if (/node_modules\/three\//.test(id)) return "three";
          if (/node_modules\/(gsap|@gsap)\//.test(id)) return "gsap";
          if (/node_modules\/@react-three\/(fiber|drei)\//.test(id)) return "r3f";
          if (/node_modules\/@react-three\/rapier\//.test(id)) return "physics";
          if (/node_modules\/@react-three\/postprocessing\//.test(id)) return "postfx";
        },
      },
    },
  },
});
