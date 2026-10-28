import { mkdir, readFile, writeFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { build } from "esbuild";

const outfile = "public/dist/app.bundle.js";

await mkdir("public/dist", { recursive: true });
await build({
  entryPoints: ["public/app.js"],
  bundle: true,
  format: "esm",
  platform: "browser",
  target: "es2022",
  minify: true,
  outfile,
});

const source = await readFile(outfile);
await writeFile(`${outfile}.gz`, gzipSync(source, { level: 9 }));
