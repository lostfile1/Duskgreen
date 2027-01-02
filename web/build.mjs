import { build } from 'esbuild';
import { cpSync, rmSync, mkdirSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true }); mkdirSync('dist'); cpSync('public', 'dist', { recursive: true });
// the decoder for Draco-compressed models, fetched only if someone wears one
mkdirSync('dist/draco'); for (const f of ['draco_wasm_wrapper.js', 'draco_decoder.wasm']) cpSync('node_modules/three/examples/jsm/libs/draco/gltf/' + f, 'dist/draco/' + f);
// app.js is what every visitor gets. The code for people's own models (src/skin.js) lands in a part of its own, fetched only when one is shown.
await build({ entryPoints: { app: 'src/main.js' }, bundle: true, minify: true, format: 'esm', splitting: true, chunkNames: 'part-[hash]', target: ['chrome110', 'firefox115', 'safari16.4'], outdir: 'dist', legalComments: 'eof', define: { MODELS: 'true' } });
