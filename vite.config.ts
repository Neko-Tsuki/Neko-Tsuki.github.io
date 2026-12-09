import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// https://vite.dev/config/
export default defineConfig({
  base: "/",
  define: {
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
  },
  plugins: [vue()],
  build: {
    outDir: "dist",
    target: "es2020",
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        // 把框架与看板娘拆成独立 chunk：看板娘为动态导入，仅桌面端按需下载
        manualChunks: {
          vue: ["vue"],
        },
      },
    },
  },
  server: {
    host: true,
  },
});
