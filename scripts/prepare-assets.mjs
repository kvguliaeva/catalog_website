import {
  mkdir,
  readFile,
  copyFile,
  stat,
  writeFile,
  rm,
} from "node:fs/promises";
import { join, basename } from "node:path";
import sharp from "sharp";

await rm(".generated/brand", { recursive: true, force: true });
const designs = JSON.parse(await readFile("src/data/designs.json", "utf8"));
await Promise.all(
  [".generated/media", ".generated/brand", ".generated/fonts"].map((p) =>
    mkdir(p, { recursive: true }),
  ),
);
const sources = [
  ...new Set(
    designs
      .flatMap((d) => [d.coverImage, ...d.previewImages])
      .map((p) => p.split("?")[0]),
  ),
];
let converted = 0;
for (const source of sources) {
  const sourceStat = await stat(source);
  for (const width of [640, 1280]) {
    const target = join(
      ".generated/media",
      `${basename(source).replace(/\.[^.]+$/, "")}-${width}.webp`,
    );
    const current = await stat(target).catch(() => null);
    if (current && current.mtimeMs >= sourceStat.mtimeMs) continue;
    await sharp(source)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 86, effort: 5 })
      .toFile(target);
    converted++;
  }
}
for (const name of ["WINX_primary_blue.svg", "WINX_compact_blue.svg"]) {
  await copyFile(join("assets/brand", name), join(".generated/brand", name));
}
for (const name of ["WINX_bow_blue.svg", "WINX_wavy_frame.svg"])
  await copyFile(join("assets/brand", name), join(".generated/brand", name));
for (const name of ["Manrope.ttf", "Manrope_OFL.txt", "Lovelace-Regular.woff2"])
  await copyFile(join("assets/fonts", name), join(".generated/fonts", name));
await copyFile(
  "assets/brand/WINX_avatar_blue.svg",
  ".generated/brand/favicon.svg",
);
await writeFile(".generated/.nojekyll", "");
console.log(
  `Media prepared: ${sources.length} originals, ${converted} WebP files updated.`,
);
