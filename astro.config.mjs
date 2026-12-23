import { defineConfig } from "astro/config";
import { captionImages } from "./src/lib/caption-images.mjs";

// Cloudflare Worker 挂在域名根路径，默认 base 是 "/"。
// GitHub Pages 项目站仍走 /cognitive-journal，由 Actions 设置 ASTRO_BASE。
const base = process.env.ASTRO_BASE || "/";

export default defineConfig({
  site: process.env.ASTRO_SITE || "https://ajyuvane.github.io",
  base,
  integrations: [captionImages()],
});
