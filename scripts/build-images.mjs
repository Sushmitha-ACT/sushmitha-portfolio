// Builds optimized responsive portrait WebP assets and OG share image from Sushmitha P's uploaded portrait cutout.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });

const src = sharp('portrait-source.png').ensureAlpha();
const meta = await src.metadata();
const width = meta.width ?? 1000;
const height = meta.height ?? 1333;

// Responsive standing portrait variants (preserving original aspect ratio)
for (const w of [1100, 720, 420]) {
  await sharp('portrait-source.png')
    .ensureAlpha()
    .resize({ width: Math.min(w, width), withoutEnlargement: true })
    .webp({ quality: 88, alphaQuality: 92 })
    .toFile(`${OUT}/portrait-${w}.webp`);
}

// Square avatar crop focused cleanly on the upper portrait (no facial distortion)
const cropSize = Math.round(Math.min(width, height * 0.56));
const left = Math.max(0, Math.round((width - cropSize) / 2));
await sharp('portrait-source.png')
  .ensureAlpha()
  .extract({ left, top: 0, width: cropSize, height: cropSize })
  .resize(360, 360)
  .webp({ quality: 88, alphaQuality: 92 })
  .toFile(`${OUT}/portrait-avatar.webp`);

// Social share image (1200x630) on deep dark studio backdrop
const ogPortrait = await sharp('portrait-source.png')
  .ensureAlpha()
  .resize({ height: 590 })
  .png()
  .toBuffer();

await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#07080d' } })
  .composite([
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <defs><radialGradient id="g" cx="78%" cy="45%" r="48%"><stop offset="0" stop-color="#e11d48" stop-opacity="0.4"/><stop offset="1" stop-color="#e11d48" stop-opacity="0"/></radialGradient></defs>
        <rect width="1200" height="630" fill="url(#g)"/>
      </svg>`),
    },
    { input: ogPortrait, gravity: 'southeast' },
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <text x="72" y="290" font-family="Impact, 'Arial Narrow', sans-serif" font-size="112" fill="#f4f2ed" letter-spacing="4">SUSHMITHA P</text>
        <text x="76" y="346" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="24" fill="#fb7185" letter-spacing="12">THE SERIES</text>
        <text x="76" y="416" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="18" fill="#a6aab8" letter-spacing="4">BACKEND DEVELOPER • AI/ML • JAVA</text>
      </svg>`),
    },
  ])
  .jpeg({ quality: 86 })
  .toFile(`${OUT}/og-image.jpg`);

console.log(`Built portrait assets from ${width}x${height}`);
