import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'HR replaced our suggestion box with a shredder, and morale improved because now we get a response.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
