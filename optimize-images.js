import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const publicFolder = "./public";
const outputFolder = "./public/optimized";

await fs.mkdir(outputFolder, { recursive: true });

const files = await fs.readdir(publicFolder);

for (const file of files) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;

  const inputPath = path.join(publicFolder, file);
  const outputPath = path.join(outputFolder, `${path.parse(file).name}.webp`);

  await sharp(inputPath)
    .rotate()
    .webp({ quality: 95, effort: 6 })
    .toFile(outputPath);

  console.log(`Optimised: ${file}`);
}

console.log("Image optimisation completed!");
