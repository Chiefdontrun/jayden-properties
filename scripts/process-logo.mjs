// One-off build utility (not part of the app runtime): isolates the icon mark
// from the source lockup, drops the white background, and recolors the black
// linework to the dark-theme off-white token. Run with: node scripts/process-logo.mjs
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const SRC = path.join(root, "jayden-properties-logo.jpeg");
const OUT_DIR = path.join(root, "public");

const OFF_WHITE = [247, 247, 245]; // #F7F7F5
// Icon-only crop, found by scanning the source for the whitespace gap that
// separates the roofline/skyscraper/"JP" monogram from the wordmark below it.
const CROP = { left: 0, top: 315, width: 591, height: 691 - 315 };

function classify(r, g, b) {
  const luminance = (r + g + b) / 3;
  const chroma = Math.max(r, g, b) - Math.min(r, g, b);
  const ORANGE_CHROMA_THRESHOLD = 40;
  // Dark edge pixels where black linework blends into the orange fill can
  // pick up enough chroma to look "orange-ish" while still being too dim to
  // actually be the brand color — route those through the luminance path
  // instead so they resolve to off-white, not a stray dark seam.
  const ORANGE_BRIGHTNESS_FLOOR = 90;

  if (chroma > ORANGE_CHROMA_THRESHOLD && Math.max(r, g, b) > ORANGE_BRIGHTNESS_FLOOR) {
    // Orange-range pixel: keep the sampled brand color, fade out toward
    // transparent as it blends into the white background (chroma drops).
    const alpha = Math.max(0, Math.min(255, Math.round(chroma * 3)));
    return [r, g, b, alpha];
  }

  // Grayscale axis (white background <-> black linework): invert luminance
  // into alpha so black strokes become opaque off-white with smooth,
  // anti-aliased edges instead of a jagged cutout.
  const alpha = Math.max(0, Math.min(255, Math.round(255 - luminance)));
  return [...OFF_WHITE, alpha];
}

async function run() {
  const cropped = sharp(SRC).extract(CROP);
  const { data, info } = await cropped.raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  const out = Buffer.alloc(width * height * 4);
  for (let i = 0, p = 0; i < data.length; i += channels, p += 4) {
    const [r, g, b, a] = classify(data[i], data[i + 1], data[i + 2]);
    out[p] = r;
    out[p + 1] = g;
    out[p + 2] = b;
    out[p + 3] = a;
  }

  const masked = sharp(out, { raw: { width, height, channels: 4 } }).png();
  const trimmed = await masked.trim({ threshold: 10 }).toBuffer();

  await sharp(trimmed).png().toFile(path.join(OUT_DIR, "logo-icon.png"));

  await sharp(trimmed)
    .resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(OUT_DIR, "icon-512.png"));

  await sharp(trimmed)
    .resize(180, 180, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(OUT_DIR, "apple-touch-icon.png"));

  await sharp(trimmed)
    .resize(32, 32, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(root, "src", "app", "icon.png"));

  console.log("Logo processed:", { width, height });
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
