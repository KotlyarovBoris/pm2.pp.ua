import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { projects } from "../src/data/apps.js";

const outputDirectory = resolve(process.cwd(), "public");
const outputPath = resolve(outputDirectory, "apps.json");

const apps = projects.map(({ name, longStoryShort, icon, googlePlayUrl }) => ({
  name,
  description: longStoryShort,
  imageUrl: icon || "",
  link: googlePlayUrl || "",
}));

await mkdir(outputDirectory, { recursive: true });
await writeFile(outputPath, `${JSON.stringify(apps, null, 2)}\n`, "utf8");

console.log(`Generated ${outputPath}`);
