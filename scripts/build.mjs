import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = resolve(projectRoot, "dist");
const publicEntries = ["index.html", "_redirects", "assets", "vendas"];

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });

for (const entry of publicEntries) {
  await cp(resolve(projectRoot, entry), resolve(outputDirectory, entry), {
    recursive: true,
    force: true
  });
}

console.log(`Build concluído: ${outputDirectory}`);
