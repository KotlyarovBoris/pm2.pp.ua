import { mkdir, writeFile, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { projects } from "../src/data/apps.js";

const outputDirectory = resolve(process.cwd(), "public");
const outputPath = resolve(outputDirectory, "apps.json");
const CNAME_PATH = resolve(outputDirectory, "CNAME");
const hostName = await readFile(CNAME_PATH, "utf-8");

const apps = projects.map(({ name, longStoryShort, icon, googlePlayUrl }) => {
  return {
    name,
    description: longStoryShort,
    imageUrl: ["https://", hostName, icon].join(""),
    link: googlePlayUrl || "",
  };
});

await mkdir(outputDirectory, { recursive: true });
await writeFile(outputPath, JSON.stringify(apps), "utf8");

console.log(`Generated ${outputPath}`);
