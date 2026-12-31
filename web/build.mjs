import { build } from 'esbuild';
import { cpSync, rmSync, mkdirSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true }); mkdirSync('dist'); cpSync('public', 'dist', { recursive: true });
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', target: ['chrome110', 'firefox115', 'safari16.4'], outfile: 'dist/app.js', legalComments: 'eof' });
