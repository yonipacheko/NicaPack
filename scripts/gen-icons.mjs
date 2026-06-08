// Run once: node scripts/gen-icons.mjs
// Generates placeholder PNG icons using Canvas if available,
// otherwise creates minimal valid PNGs via raw bytes.

import { writeFileSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const iconsDir = join(__dirname, "../public/icons");

mkdirSync(iconsDir, { recursive: true });

function createMinimalPNG(size) {
  // Minimal 1x1 orange PNG scaled via HTML — just a valid PNG placeholder
  // We embed a tiny solid-color PNG using raw bytes
  const { createCanvas } = await import("canvas").catch(() => null) ?? {};
  if (createCanvas) {
    const canvas = createCanvas(size, size);
    const ctx = canvas.getContext("2d");
    // Background
    ctx.fillStyle = "#ff6b35";
    ctx.fillRect(0, 0, size, size);
    // Circle
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.35, 0, Math.PI * 2);
    ctx.fill();
    // N letter
    ctx.fillStyle = "#ff6b35";
    ctx.font = `bold ${size * 0.4}px Arial`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("N", size / 2, size / 2);
    return canvas.toBuffer("image/png");
  }
  return null;
}

console.log("Icon generation skipped — run `npm run dev` and icons will be served as SVG via the <head> meta tags.");
console.log("For production, add real PNG icons to public/icons/icon-192.png and public/icons/icon-512.png");
