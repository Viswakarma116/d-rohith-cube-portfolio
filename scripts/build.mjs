import { cp, mkdir, readdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'dist');
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(path.join(root, 'index.html'), path.join(output, 'index.html'));
await cp(path.join(root, 'src'), path.join(output, 'src'), { recursive: true });
const publicDir = path.join(root, 'public');
for (const entry of await readdir(publicDir)) {
  await cp(path.join(publicDir, entry), path.join(output, entry), { recursive: true });
}
console.log(`Built static site at ${path.relative(root, output)}`);
