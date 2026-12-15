// Funniest 3 AM Trading Bot Status Line — entry program.
// Emits one overnight status ping to /output/entry.txt; the output
// directory can be redirected with MAKEFUN_OUTPUT_DIR for local runs.

import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const STATUS_PING =
  '03:00 status: down 23%, still holding. I nearly sold the bottom twice, then remembered panic-selling at breakfast is your job.';

function validatePing(ping: string): void {
  const length = Array.from(ping).length;
  if (length === 0 || length >= 140) {
    throw new Error(`status ping must be 1-139 characters, got ${length}`);
  }
  if (ping.includes('\n')) {
    throw new Error('status ping must stay on one line');
  }
  if (!ping.startsWith('03:00 status:')) {
    throw new Error('status ping must open like a 3 AM alert');
  }
}

async function main(): Promise<void> {
  validatePing(STATUS_PING);
  const directory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  await mkdir(directory, { recursive: true });
  await writeFile(resolve(directory, 'entry.txt'), STATUS_PING, 'utf8');
  console.log(`entry.txt written (${Array.from(STATUS_PING).length} characters)`);
}

await main();
