// Just One More Dependency: writes the one-line excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse every agent gives, right before node_modules doubles.
const parts = [
  "It's one tiny package that does exactly one thing — unfortunately,",
  'that thing is introducing me to 214 of its closest friends.',
];
const entry = parts.join(' ');

const length = [...entry].length;
if (length > 200) throw new Error(`entry is ${length} characters, cap is 200`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
