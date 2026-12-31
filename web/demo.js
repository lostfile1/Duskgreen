// Runs the town's own server code in this tab and pretends to be its network.
{
  const K = 'duskgreen.demo-town'; let files = {};
  try { files = JSON.parse(localStorage.getItem(K) || localStorage.getItem('porchlight.demo-town')) || {}; } catch { /* first visit, or storage is off */ }
  window.DuskgreenSave = { load: () => JSON.stringify(files), save: s => { const { put, del } = JSON.parse(s); Object.assign(files, put); (del || []).forEach(k => delete files[k]); try { localStorage.setItem(K, JSON.stringify(files)); } catch { /* keep it for this visit */ } } };
  const ready = new Promise(r => window.DuskgreenReady = r);
  (async () => {
    const z = Uint8Array.from(atob(window.DUSKGREEN_WASM), c => c.charCodeAt(0)); window.DUSKGREEN_WASM = null;
    const bytes = await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    const go = new Go(), { instance } = await WebAssembly.instantiate(bytes, go.importObject); go.run(instance);
  })().catch(e => { document.querySelector('#here').textContent = 'This browser could not start the town: ' + e.message; });
  window.DuskgreenDemo = () => {
    const s = { readyState: 0, onmessage: null, onclose: null }; let talk = null, closed = false;
    const end = () => { if (closed) return; closed = true; s.readyState = 3; setTimeout(() => s.onclose?.(), 0); };
    s.close = () => { talk?.(); end(); };
    s.send = d => { if (closed) return; if (talk) return void talk(d); talk = DuskgreenTown(d, m => { if (!closed) setTimeout(() => !closed && s.onmessage?.({ data: m }), 0); }, why => { if (why) s.onmessage?.({ data: JSON.stringify({ t: 'bye', m: why }) }); end(); }); };
    ready.then(() => { s.readyState = 1; s.onmessage?.({ data: JSON.stringify({ t: 'hello', nonce: '00', town: 'Duskgreen', here: 0, wall: window.DuskgreenWall }) }); });
    return s;
  };
}
