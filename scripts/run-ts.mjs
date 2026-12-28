import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { registerHooks } from 'node:module';

const SRC_DIR = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  'src'
);

registerHooks({
  resolve(specifier, context, nextResolve) {
    // Support the tsconfig path alias `@/*` -> `src/*`
    if (specifier.startsWith('@/')) {
      const base = path.join(SRC_DIR, specifier.slice(2));
      const candidates = [
        `${base}.ts`,
        `${base}.tsx`,
        path.join(base, 'index.ts'),
        path.join(base, 'index.tsx'),
      ];
      for (const candidate of candidates) {
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
          return nextResolve(pathToFileURL(candidate).href, context);
        }
      }
    }
    if (
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      context.parentURL
    ) {
      const parentDir = path.dirname(fileURLToPath(context.parentURL));
      const base = path.resolve(parentDir, specifier);
      const candidates = [
        `${base}.ts`,
        `${base}.tsx`,
        path.join(base, 'index.ts'),
        path.join(base, 'index.tsx'),
      ];
      for (const candidate of candidates) {
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
          return nextResolve(pathToFileURL(candidate).href, context);
        }
      }
    }
    return nextResolve(specifier, context);
  },
});

const target = process.argv[2];
if (!target) {
  console.error('Usage: node scripts/run-ts.mjs <script.ts> [...args]');
  process.exit(1);
}

// Shift argv so target script sees its own flags starting at process.argv[2]
process.argv = [process.argv[0], path.resolve(target), ...process.argv.slice(3)];
await import(pathToFileURL(path.resolve(target)).href);
