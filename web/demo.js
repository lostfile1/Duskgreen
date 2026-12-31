// Runs the town's own server code in this tab and pretends to be its network.
{
  const K = 'porchlight.demo-town'; let files = {};
  try { files = JSON.parse(localStorage.getItem(K)) || {}; } catch { /* first visit, or storage is off */ }
  window.PorchlightSave = { load: () => JSON.stringify(files), save: s => { const { put, del } = JSON.parse(s); Object.assign(files, put); (del || []).forEach(k => delete files[k]); try { localStorage.setItem(K, JSON.stringify(files)); } catch { /* keep it for this visit */ } } };
  const ready = new Promise(r => window.PorchlightReady = r);
  (async () => {
    const z = Uint8Array.from(atob(window.PORCHLIGHT_WASM), c => c.charCodeAt(0)); window.PORCHLIGHT_WASM = null;
    const bytes = await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    const go = new Go(), { instance } = await WebAssembly.instantiate(bytes, go.importObject); go.run(instance);
  })().catch(e => { document.querySelector('#here').textContent = 'This browser could not start the town: ' + e.message; });
  window.PorchlightDemo = () => {
    const s = { readyState: 0, onmessage: null, onclose: null }; let talk = null, closed = false;
    const end = () => { if (closed) return; closed = true; s.readyState = 3; setTimeout(() => s.onclose?.(), 0); };
    s.close = () => { talk?.(); end(); };
    s.send = d => { if (closed) return; if (talk) return void talk(d); talk = PorchlightTown(d, m => { if (!closed) setTimeout(() => !closed && s.onmessage?.({ data: m }), 0); }, why => { if (why) s.onmessage?.({ data: JSON.stringify({ t: 'bye', m: why }) }); end(); }); };
    ready.then(() => { s.readyState = 1; s.onmessage?.({ data: JSON.stringify({ t: 'hello', nonce: '00', town: 'Porchlight', here: 0, wall: window.PorchlightWall }) }); });
    return s;
  };
}
