import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { build } from "esbuild";

const outfile = "public/dist/app.bundle.js";
const commonStyles = [
  "public/styles/tokens.css",
  "public/styles/base.css",
  "public/styles/layout.css",
  "public/styles/primitives.css",
  "public/styles/feedback.css",
];
const pageStyles = {
  overview: ["public/styles/pages/overview.css"],
  nodes: ["public/styles/pages/nodes.css"],
  "node-detail": ["public/styles/pages/node-detail.css"],
  shell: ["public/styles/pages/node-detail.css", "public/styles/pages/terminal.css", "public/styles/pages/shell.css"],
  terminal: ["public/styles/pages/terminal.css"],
  routes: ["public/styles/pages/routes.css"],
  metrics: ["public/styles/pages/metrics.css"],
  tasks: ["public/styles/pages/tasks.css"],
  tokens: ["public/styles/pages/tokens.css"],
  "access-users": ["public/styles/pages/access-users.css"],
  providers: ["public/styles/pages/providers.css"],
  "proxy-profiles": ["public/styles/pages/proxy-profiles.css"],
  releases: ["public/styles/pages/releases.css"],
  settings: ["public/styles/pages/settings.css"],
  login: ["public/styles/pages/login.css"],
};

await mkdir("public/dist/styles", { recursive: true });
await build({
  entryPoints: ["public/app.js"],
  bundle: true,
  format: "esm",
  platform: "browser",
  target: "es2022",
  minify: true,
  outfile,
});

await build({
  entryPoints: ["public/js/auth/login-page.js"],
  bundle: true,
  format: "esm",
  platform: "browser",
  target: "es2022",
  minify: true,
  outfile: "public/dist/login.bundle.js",
});

for (const [page, styles] of Object.entries(pageStyles)) {
  const cssOutfile = `public/dist/styles/${page}.css`;
  const contents = [...commonStyles, ...styles]
    .map((file) => `@import "./${file.replaceAll("\\", "/")}";`)
    .join("\n");
  await build({
    stdin: {
      contents,
      resolveDir: process.cwd(),
      loader: "css",
    },
    bundle: true,
    minify: true,
    outfile: cssOutfile,
  });
}

const outputs = [
  outfile,
  "public/dist/login.bundle.js",
  ...Object.keys(pageStyles).map((page) => `public/dist/styles/${page}.css`),
];

// 性能批（2026-12-01）：vendor 也预压缩。routes 首屏的大头是
// echarts.min.js 1.1MB + world.json 1MB 裸传；伺服层（servePublicAsset）本来就认 .gz 兄弟文件。
async function collectVendorFiles(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = `${dir}/${entry.name}`;
    if (entry.isDirectory()) {
      found.push(...(await collectVendorFiles(full)));
    } else if (/\.(js|json|css)$/.test(entry.name)) {
      found.push(full);
    }
  }
  return found;
}
outputs.push(...(await collectVendorFiles("public/vendor")));

for (const output of outputs) {
  const source = await readFile(output);
  await writeFile(`${output}.gz`, gzipSync(source, { level: 9 }));
}
