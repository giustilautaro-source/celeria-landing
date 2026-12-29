/**
 * Achica cada foto de public/landing a varios tamaños livianos (webp) en public/landing/opt. Corre solo antes de
 * `npm run dev` y de publicar: alcanza con dejar la foto nueva en public/landing.
 */
import { mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { ANCHOS, ANCHOS_CHICOS } from "./anchos.mjs";

const DIR = path.join(import.meta.dirname, "../public/landing");
const OUT = path.join(DIR, "opt");

await rm(OUT, { recursive: true, force: true });
const files = (await readdir(DIR, { recursive: true })).filter((f) => /\.(jpe?g|png)$/i.test(f));
for (const file of files) {
  await mkdir(path.join(OUT, path.dirname(file)), { recursive: true });
  await Promise.all([...ANCHOS_CHICOS, ...ANCHOS].map((w) =>
    sharp(path.join(DIR, file)).resize({ width: w, withoutEnlargement: true }).webp({ quality: 75 }).toFile(path.join(OUT, `${file}-${w}.webp`)),
  ));
}
console.log(`Fotos listas: ${files.length}`);
