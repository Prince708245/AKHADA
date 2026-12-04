/**
 * Generates real PNG icons for Akhada PWA using pure Node.js (zero native deps).
 * Uses 4x supersampling for crisp anti-aliased edges.
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

const COLORS = {
  bg: [7, 8, 11],          // #07080B matte black
  tile: [16, 19, 27],      // #10131B subtle elevated squircle
  tileRim: [255, 255, 255],
  blue: [66, 133, 244],    // #4285F4
  red: [234, 67, 53],      // #EA4335
  yellow: [251, 188, 5],   // #FBBC05
  green: [52, 168, 83],    // #34A853
  bar: [236, 240, 246],    // #ECF0F6 brushed steel bar
  barShade: [152, 162, 179],
};

// Signed distance function for a rounded rectangle centered at (cx, cy) with half-sizes (hx, hy) and radius r
function sdRoundRect(px, py, cx, cy, hx, hy, r) {
  const dx = Math.abs(px - cx) - (hx - r);
  const dy = Math.abs(py - cy) - (hy - r);
  const outside = Math.hypot(Math.max(dx, 0), Math.max(dy, 0));
  const inside = Math.min(Math.max(dx, dy), 0);
  return outside + inside - r;
}

function blend(dst, src, alpha) {
  const a = Math.max(0, Math.min(1, alpha));
  const inv = 1 - a;
  return [
    dst[0] * inv + src[0] * a,
    dst[1] * inv + src[1] * a,
    dst[2] * inv + src[2] * a,
  ];
}

function sampleIcon(nx, ny, maskable) {
  // nx, ny in [0, 1]
  // Background is full-bleed matte black #07080B
  let col = [...COLORS.bg];

  // Subtle ambient radial glow in center
  const distCenter = Math.hypot(nx - 0.5, ny - 0.5);
  const glow = Math.max(0, 1 - distCenter * 1.9);
  col = blend(col, [30, 38, 56], glow * 0.28);

  // Scale factor: for maskable icons, keep logo well inside central 80% safe zone (radius 0.40)
  // For "any" icons, use a slightly larger scale with a subtle rounded-square frame.
  const scale = maskable ? 0.64 : 0.84;

  // Map (nx, ny) into local emblem space [-0.5, 0.5]
  const lx = (nx - 0.5) / scale;
  const ly = (ny - 0.5) / scale;

  // Inner rounded-square card badge
  const cardD = sdRoundRect(lx, ly, 0, 0, 0.48, 0.48, 0.14);
  if (cardD <= 0) {
    // Subtle vertical gradient inside tile
    const gradT = Math.max(0, Math.min(1, ly + 0.5));
    const tileCol = [
      COLORS.tile[0] + (1 - gradT) * 9,
      COLORS.tile[1] + (1 - gradT) * 10,
      COLORS.tile[2] + (1 - gradT) * 14,
    ];
    col = tileCol;

    // Hairline inner rim
    if (cardD > -0.018) {
      col = blend(col, COLORS.tileRim, 0.1);
    }
  }

  // Slight tilt for dynamic athletic feel? Keep horizontal for razor-sharp symmetry at 32px
  // Dumbbell steel shaft (center bar)
  const barD = sdRoundRect(lx, ly, 0, 0, 0.36, 0.044, 0.022);
  if (barD <= 0) {
    // Metallic vertical sheen on bar
    const sheen = ly < 0 ? 1 : 0.72;
    const barCol = [
      COLORS.bar[0] * sheen + COLORS.barShade[0] * (1 - sheen),
      COLORS.bar[1] * sheen + COLORS.barShade[1] * (1 - sheen),
      COLORS.bar[2] * sheen + COLORS.barShade[2] * (1 - sheen),
    ];
    col = barCol;
    // Subtle grip knurling notches near center
    if (Math.abs(lx) < 0.095 && Math.abs(ly) < 0.036) {
      const notch = Math.sin(lx * 190);
      if (notch > 0.35) {
        col = blend(col, COLORS.bg, 0.2);
      }
    }
  }

  // Four weight plates:
  // 1. Left outer plate (Blue)
  // 2. Left inner heavy plate (Red)
  // 3. Right inner heavy plate (Yellow)
  // 4. Right outer plate (Green)
  const plates = [
    { cx: -0.315, cy: 0, hx: 0.058, hy: 0.165, r: 0.036, color: COLORS.blue },
    { cx: -0.185, cy: 0, hx: 0.064, hy: 0.255, r: 0.040, color: COLORS.red },
    { cx: 0.185, cy: 0, hx: 0.064, hy: 0.255, r: 0.040, color: COLORS.yellow },
    { cx: 0.315, cy: 0, hx: 0.058, hy: 0.165, r: 0.036, color: COLORS.green },
  ];

  for (const p of plates) {
    const d = sdRoundRect(lx, ly, p.cx, p.cy, p.hx, p.hy, p.r);
    if (d <= 0) {
      // Subtle top highlight / bottom depth for machined metal feel
      const yNorm = (ly - p.cy) / (p.hy * 2) + 0.5; // 0 at top, 1 at bottom
      let plateCol = [...p.color];
      if (yNorm < 0.35) {
        plateCol = blend(plateCol, [255, 255, 255], (0.35 - yNorm) * 0.45);
      } else if (yNorm > 0.65) {
        plateCol = blend(plateCol, [0, 0, 0], (yNorm - 0.65) * 0.45);
      }
      col = plateCol;
    }
  }

  // Tiny center barbell collar accents (left & right of grip)
  const leftCollar = sdRoundRect(lx, ly, -0.108, 0, 0.014, 0.072, 0.008);
  const rightCollar = sdRoundRect(lx, ly, 0.108, 0, 0.014, 0.072, 0.008);
  if (leftCollar <= 0 || rightCollar <= 0) {
    col = COLORS.barShade;
  }

  return col;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  const combined = Buffer.concat([typeBuf, data]);
  crcBuf.writeUInt32BE(crc32(combined), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePNG(width, height, rgbBuffer) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // color type: RGB (opaque, no transparency)
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  const stride = width * 3 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    raw[y * stride] = 0; // filter type None
    rgbBuffer.copy(raw, y * stride + 1, y * width * 3, (y + 1) * width * 3);
  }

  const compressed = zlib.deflateSync(raw, { level: 9 });

  return Buffer.concat([
    signature,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function renderPNG(size, maskable, outputName) {
  const samples = size <= 64 ? 4 : size <= 256 ? 3 : 2;
  const rgb = Buffer.alloc(size * size * 3);
  const invSamples2 = 1 / (samples * samples);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let r = 0;
      let g = 0;
      let b = 0;
      for (let sy = 0; sy < samples; sy++) {
        for (let sx = 0; sx < samples; sx++) {
          const nx = (x + (sx + 0.5) / samples) / size;
          const ny = (y + (sy + 0.5) / samples) / size;
          const c = sampleIcon(nx, ny, maskable);
          r += c[0];
          g += c[1];
          b += c[2];
        }
      }
      const idx = (y * size + x) * 3;
      rgb[idx] = Math.round(r * invSamples2);
      rgb[idx + 1] = Math.round(g * invSamples2);
      rgb[idx + 2] = Math.round(b * invSamples2);
    }
  }

  const png = encodePNG(size, size, rgb);
  const outPath = path.join(PUBLIC_DIR, outputName);
  fs.writeFileSync(outPath, png);
  console.log(`Generated ${outputName} (${size}x${size}, ${png.length} bytes)`);
}

fs.mkdirSync(PUBLIC_DIR, { recursive: true });
renderPNG(32, false, 'favicon-32.png');
renderPNG(180, false, 'icon-180.png');
renderPNG(192, false, 'icon-192.png');
renderPNG(512, false, 'icon-512.png');
renderPNG(192, true, 'icon-192-maskable.png');
renderPNG(512, true, 'icon-512-maskable.png');
