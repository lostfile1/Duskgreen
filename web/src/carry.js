// Things that leave the town with you: passes to other towns, objects you
// signed, and standard 3D files.
import nacl from 'tweetnacl';
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { myKey, store } from './net.js';
import { KINDS, PAL, build } from './pieces.js';
const hex = b => [...b].map(x => x.toString(16).padStart(2, '0')).join('');
const te = new TextEncoder();
const sign = doc => hex(nacl.sign.detached(te.encode(doc), myKey().secretKey));
export const b64 = s => btoa(String.fromCharCode(...te.encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
const big = s => { const u = te.encode(s); let o = ''; for (let i = 0; i < u.length; i += 8192) o += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(o).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, ''); };
export const unb64 = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));

export function signMaking(name, maker, pieces, programs = []) { const doc = JSON.stringify({ duskgreen: 'making', n: name, mk: hex(myKey().publicKey), mn: maker, p: pieces, ...(programs.length ? { s: programs } : {}) }); return { doc, sig: sign(doc) }; }

// A pass says "the browser holding this is me, at that one town, for ten
// minutes". It is signed by your key, which stays on this device.
export function passTo(url, friends, blocks) {
  let pocket = []; try { pocket = JSON.parse(store.get('pocket') || '[]'); } catch { /* nothing to carry */ }
  const base = { duskgreen: 'pass', key: hex(myKey().publicKey), for: new URL(url).host, exp: Math.floor(Date.now() / 1000) + 600, nonce: hex(nacl.randomBytes(16)), home: location.origin + '/', friends: friends.slice(0, 200), blocks: blocks.slice(0, 200), pocket: [] };
  let doc = JSON.stringify(base), n = 0;
  for (const p of pocket.slice(0, 40)) { const d = JSON.stringify({ ...base, pocket: [...base.pocket, p] }); if (d.length > 36000) break; base.pocket.push(p); doc = d; n++; }
  let look = null; try { look = JSON.parse(store.get('look')); } catch { /* default */ }
  return { link: url + '#pass=' + big(JSON.stringify({ doc, sig: sign(doc), name: store.get('name') || '', look, home: base.home })), count: n };
}

// Any home or avatar as one GLB file, which Blender, Godot, Unity and most
// other 3D tools open.
export async function glb(pieces) {
  const by = [];
  const g = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9 }), lamp = new THREE.MeshStandardMaterial({ color: '#ffd58a', emissive: '#ffb84d', emissiveIntensity: 1 });
  for (const p of pieces) { const k = KINDS[p[1]]; for (const light of [false, true]) { const q = build(k.p.map(x => x[7] === 't' ? x.with(7, PAL[p[6]]) : x), light); if (!q) continue; q.deleteAttribute('aTint'); const m = new THREE.Mesh(q, light ? lamp : mat); m.name = k.n.split('|')[0]; m.position.set(p[2] / 2, p[3] / 4, p[4] / 2); m.rotation.y = p[5] * Math.PI / 2; g.add(m); by.push(q); } }
  const out = await new GLTFExporter().parseAsync(g, { binary: true }); by.forEach(q => q.dispose()); return out;
}
export async function glbAvatar(av) { const g = av.g.clone(); g.rotation.set(0, 0, 0); g.position.set(0, 0, 0); const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9 }), names = ['body', 'head', 'arm_left', 'arm_right', 'leg_left', 'leg_right']; g.children.forEach((c, i) => { c.name = names[i]; c.geometry = c.geometry.clone(); c.geometry.deleteAttribute('aTint'); c.material = mat; }); return new GLTFExporter().parseAsync(g, { binary: true }); }
