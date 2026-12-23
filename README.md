# 认知笔记

AJ 的认知拓展笔记。Astro 静态站。

文章在 `src/content/blog/`，配图在 `src/assets/`。

`npm run build` 的静态产物在 `dist/`。

Cloudflare Worker 读根目录的 `wrangler.jsonc`，把 `dist/` 当静态资源，不要再配 Worker 脚本入口。面板上的部署命令如果只有 `npx wrangler deploy`，安装依赖时的 `postinstall` 会先跑 `astro build`，这样 `dist/` 在部署前就存在。默认资源路径是域名根路径 `/`。

推到 `main` 后，GitHub Actions 会单独用 `/cognitive-journal` 这个 base 发布到 GitHub Pages：
https://ajyuvane.github.io/cognitive-journal/
