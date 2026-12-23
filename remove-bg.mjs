import { removeBackground } from "@imgly/background-removal-node";
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const inputDir = "./frontend/src/assets/parfumes";
const outputDir = "./frontend/src/assets/result";

await mkdir(outputDir, { recursive: true });

for (const file of await readdir(inputDir)) {
  if (!/\.(png|jpe?g|webp)$/i.test(file)) continue;

  const buffer = await readFile(path.join(inputDir, file));
  const blob = new Blob([buffer], { type: "image/png" });

  const result = await removeBackground(blob);
  const out = Buffer.from(await result.arrayBuffer());

  const name = path.parse(file).name + ".png";
  await writeFile(path.join(outputDir, name), out);
  console.log("Готово:", name);
}