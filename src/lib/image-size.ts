import { readFileSync } from "node:fs";
import path from "node:path";

type Size = { width: number; height: number };

const cache = new Map<string, Size | null>();

/**
 * Intrinsic dimensions of a JPEG in `public/`, read at build time.
 * Used to reserve the right space for each photo so the masonry grid
 * does not jump around while images load.
 */
export function imageSize(src: string): Size | null {
  if (cache.has(src)) return cache.get(src) ?? null;

  let size: Size | null = null;
  try {
    const file = path.join(process.cwd(), "public", src.replace(/^\//, ""));
    const buf = readFileSync(file);

    if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      let i = 2;
      while (i + 1 < buf.length) {
        if (buf[i] !== 0xff) {
          i++;
          continue;
        }
        let marker = buf[i + 1];
        // Skip any padding 0xFF bytes before the marker code.
        while (marker === 0xff && i + 2 < buf.length) {
          i++;
          marker = buf[i + 1];
        }
        i += 2;

        // Standalone markers carry no length field.
        if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
        if (marker === 0xd8) continue;
        if (marker === 0xd9 || marker === 0xda) break;
        if (i + 1 >= buf.length) break;

        const len = buf.readUInt16BE(i);
        // SOF0-SOF15, excluding DHT (C4), JPG (C8) and DAC (CC).
        const isSof =
          marker >= 0xc0 &&
          marker <= 0xcf &&
          marker !== 0xc4 &&
          marker !== 0xc8 &&
          marker !== 0xcc;

        if (isSof) {
          size = {
            height: buf.readUInt16BE(i + 3),
            width: buf.readUInt16BE(i + 5),
          };
          break;
        }
        i += len;
      }
    }
  } catch {
    size = null;
  }

  cache.set(src, size);
  return size;
}
