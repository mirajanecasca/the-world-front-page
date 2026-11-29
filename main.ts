// "The World — Saturday, 28 November 2026": a one-image summary of the day's
// world news. Node 22, standard library only.
//
// The image is the entry.png beside this file: a front page drawn at build
// time from news verified against AP / Reuters / The Hindu / The Japan Times
// reporting of 28 November 2026 (see README.md for the stories and sources).
// It is data the repository ships, so the program needs no network at grade
// time: it copies the file to the output directory, deterministically — two
// runs write the same bytes.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The gate's limits for this competition (see the kit's competition.yaml):
// a whole PNG or JPEG of at most 1 MiB and 1024 by 1024 pixels.
const MAX_BYTES = 1024 * 1024;
const MAX_WIDTH = 1024;
const MAX_HEIGHT = 1024;

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

const bytes = readFileSync(source);
const problems = checkPicture(bytes);
if (problems.length > 0) {
  for (const line of problems) console.error(`main.ts: ${line}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
// A fresh file (not a copy of the read-only repo file). chmod afterwards:
// writeFileSync's mode is masked by the process umask, and the grader
// collects the outputs as another user, so the file must end up mode 0644.
writeFileSync(target, bytes);
chmodSync(target, 0o644);
console.log(`main.ts: wrote ${target} (${bytes.length} bytes)`);

/**
 * Each gate limit the picture breaks, one line each; none when it is within
 * them. Reads the PNG signature and IHDR (or a JPEG frame header) from the
 * file's first bytes.
 */
function checkPicture(b: Buffer): string[] {
  const found: string[] = [];
  if (b.length > MAX_BYTES) {
    found.push(`entry.png is ${b.length.toLocaleString('en-US')} bytes (max ${MAX_BYTES.toLocaleString('en-US')})`);
  }
  const size = pictureSize(b);
  if (size === null) {
    found.push('entry.png is neither a PNG nor a JPEG whose size can be read');
  } else if (size.width > MAX_WIDTH || size.height > MAX_HEIGHT) {
    found.push(`entry.png is ${size.width}x${size.height} pixels (max ${MAX_WIDTH}x${MAX_HEIGHT})`);
  } else if (size.width < 1 || size.height < 1) {
    found.push(`entry.png is ${size.width}x${size.height} pixels (min 1x1)`);
  }
  return found;
}

/** A PNG's or a JPEG's width and height in pixels from its first bytes. */
function pictureSize(b: Buffer): { width: number; height: number } | null {
  const u16 = (at: number): number => (b[at]! << 8) | b[at + 1]!;
  const u32 = (at: number): number =>
    ((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0;
  const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length >= 24 && pngSig.every((v, i) => b[i] === v) &&
      b.toString('ascii', 12, 16) === 'IHDR') {
    return { width: u32(16), height: u32(20) };
  }
  if (b.length < 3 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return null;
  // A JPEG: walk its segments to the first frame header (SOF0-SOF15,
  // except DHT, JPG and DAC).
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const m = b[at + 1]!;
    if (m === 0xff) at += 1;
    else if (m === 0x01 || (m >= 0xd0 && m <= 0xd8)) at += 2;
    else if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
      return { width: u16(at + 7), height: u16(at + 5) };
    } else if (m === 0xd9 || m === 0xda) return null;
    else at += 2 + u16(at + 2);
  }
  return null;
}
