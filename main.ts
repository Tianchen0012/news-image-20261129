// news-image-20261129 entry (Node 22, standard library only).
//
// The entry image is the entry.png beside this file: a poster summarising the
// world news of Sunday 29 November 2026 (Spain snap election; Israel unity
// talks; Ukraine drone night; Pakistan troops to Saudi Arabia; Taiwan local
// elections; Mike Love dies at 85; Black Friday online sales record).
// This program copies it byte-for-byte
// to the output directory, so both grader runs write identical bytes.
//
// Usage (outside the grader container, where /output does not exist):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, 'entry.png');
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const DEST = join(OUT_DIR, 'entry.png');

// Gate limits from the competition rules: at most 1 MiB, at most 1024x1024 px.
const MAX_BYTES = 1048576;
const MAX_WIDTH = 1024;
const MAX_HEIGHT = 1024;

const problems = checkPicture(SOURCE);
for (const problem of problems) {
  console.error(`main.ts: picture gate: ${problem}`);
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SOURCE, DEST);
console.error(`main.ts: wrote ${DEST} (${statSync(DEST).size.toLocaleString('en-US')} bytes)`);

// ---- picture gate ----
// Reads only the file header: PNG magic + IHDR for dimensions, or the JPEG
// start-of-frame segment. Returns one warning line per limit the picture is
// past; an empty list means it is within the gate limits. The copy above
// happens either way, so a local run shows the warning before submitting.
// A warning is not a refusal: the gate on the server decides validity.

function checkPicture(path: string): string[] {
  const found: string[] = [];
  const bytes = statSync(path).size;
  if (bytes > MAX_BYTES) {
    found.push(`entry.png is ${bytes.toLocaleString('en-US')} bytes (max ${MAX_BYTES.toLocaleString('en-US')})`);
  }
  const head = readFileSync(path).subarray(0, 65536);
  const size = pictureSize(head);
  if (size === null) {
    found.push('entry.png is neither a PNG nor a JPEG whose size can be read');
  } else if (size.width > MAX_WIDTH || size.height > MAX_HEIGHT) {
    found.push(`entry.png is ${size.width}x${size.height} pixels (max ${MAX_WIDTH}x${MAX_HEIGHT})`);
  }
  return found;
}

// Width and height from a PNG's IHDR chunk or a JPEG's first frame header,
// or null when the bytes are neither format.
function pictureSize(b: Uint8Array): { width: number; height: number } | null {
  const u16 = (at: number): number => (b[at]! << 8) | b[at + 1]!;
  const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length >= 24 && pngMagic.every((v, i) => b[i] === v)) {
    const width = ((b[16]! << 24) | (b[17]! << 16) | (b[18]! << 8) | b[19]!) >>> 0;
    const height = ((b[20]! << 24) | (b[21]! << 16) | (b[22]! << 8) | b[23]!) >>> 0;
    return { width, height };
  }
  if (b.length < 3 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return null;
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const marker = b[at + 1]!;
    if (marker === 0xff) {
      at += 1;
    } else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      at += 2;
    } else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: u16(at + 7), height: u16(at + 5) };
    } else if (marker === 0xd9 || marker === 0xda) {
      return null;
    } else {
      at += 2 + u16(at + 2);
    }
  }
  return null;
}
