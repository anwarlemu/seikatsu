import { createReadStream, createWriteStream } from "node:fs";
import { mkdir, open, readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { pipeline } from "node:stream/promises";

const SOURCE = "media";
const OUTPUT = "public/audio";

async function audioOffset(path) {
  const file = await open(path);
  const { buffer } = await file.read(Buffer.alloc(10), 0, 10, 0);
  await file.close();
  if (buffer.toString("latin1", 0, 3) !== "ID3") return 0;
  const size = (buffer[6] << 21) | (buffer[7] << 14) | (buffer[8] << 7) | buffer[9];
  const footer = buffer[5] & 0x10 ? 10 : 0;
  return 10 + size + footer;
}

async function sizeOf(path) {
  try {
    return (await stat(path)).size;
  } catch {
    return -1;
  }
}

async function prepare(name) {
  const source = join(SOURCE, name);
  const output = join(OUTPUT, name);
  const start = await audioOffset(source);
  const expected = (await sizeOf(source)) - start;
  if ((await sizeOf(output)) === expected) return;
  await pipeline(createReadStream(source, { start }), createWriteStream(output));
  console.log(`${output}: removed ${start} bytes of embedded artwork`);
}

await mkdir(OUTPUT, { recursive: true });
const names = (await readdir(SOURCE)).filter((name) => name.endsWith(".mp3"));
await Promise.all(names.map(prepare));
