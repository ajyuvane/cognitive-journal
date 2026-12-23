import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

function withCaptions(html) {
  return html.replace(/<p>(\s*<img\b[^>]*>\s*)<\/p>/g, (_, inner) => {
    const alt = /alt="([^"]*)"/.exec(inner)?.[1] ?? "";
    const caption = alt ? `<figcaption>${alt}</figcaption>` : "";
    return `<figure class="plate">${inner.trim()}${caption}</figure>`;
  });
}

async function walk(dir) {
  for (const ent of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, ent.name);
    if (ent.isDirectory()) {
      await walk(path);
      continue;
    }
    if (!ent.name.endsWith(".html")) continue;
    const html = await readFile(path, "utf8");
    const next = withCaptions(html);
    if (next !== html) await writeFile(path, next);
  }
}

export function captionImages() {
  return {
    name: "caption-images",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        await walk(fileURLToPath(dir));
      },
    },
  };
}
