// Builds the one-tab demo page into web/demo/.
import { execSync } from 'node:child_process'; import { build } from 'esbuild'; import { gzipSync } from 'node:zlib';
import { mkdirSync, rmSync, readFileSync, writeFileSync, cpSync } from 'node:fs';
rmSync('demo', { recursive: true, force: true }); mkdirSync('demo');
execSync('go build -trimpath -ldflags="-s -w" -o web/demo/town.wasm ./cmd/demo', { cwd: '..', env: { ...process.env, GOOS: 'js', GOARCH: 'wasm' }, stdio: 'inherit' });
const root = execSync('go env GOROOT').toString().trim(), glue = readFileSync(root + '/lib/wasm/wasm_exec.js', 'utf8');
writeFileSync('demo/town.js', glue + '\nwindow.DUSKGREEN_WASM="' + gzipSync(readFileSync('demo/town.wasm'), { level: 9 }).toString('base64') + '";\n' + readFileSync('demo.js', 'utf8'));
rmSync('demo/town.wasm'); await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', target: ['chrome110', 'firefox115', 'safari16.4'], outfile: 'demo/app.js', legalComments: 'eof', define: { MODELS: 'false' } }); // one file, and no own models: the demo has nowhere to keep them
 cpSync('dist/style.css', 'demo/style.css'); cpSync('dist/overpass.woff2', 'demo/overpass.woff2');
writeFileSync('demo/index.html', readFileSync('public/index.html', 'utf8').replaceAll('{{TOWN}}', 'Duskgreen').replace(/<meta property.*\n/g, '').replace(/<link rel="(icon|manifest|apple-touch-icon).*\n/g, '')
  .replace('<title>Duskgreen</title>', '<title>Duskgreen</title>\n<meta name="claude:search" content="A small 3D town at dusk that you walk around in the browser, in the spirit of Second Life or Habbo. Take a free home (cottage, castle, windmill, treehouse and more), build with 63 pieces, draw on a shared wall, make loops at a music table, plant flowers, race lanterns. This copy is a single-player demo that runs in one tab.">')
  .replace('<script src="app.js"', '<script src="town.js"></script>\n<script src="app.js"'));
