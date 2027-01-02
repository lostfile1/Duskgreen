// Someone's own model: a VRM or GLB file, loaded and made to move. This file
// and the libraries it needs are only fetched when a model is first shown.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { VRMLoaderPlugin, VRMUtils } from '@pixiv/three-vrm';
import { T } from './i18n.js';

const ARM = 1.4, MAXTRI = 150000; // how far an arm drops from a T-pose to hang by the side
let draco = null; // fetches its decoder from draco/ the first time a compressed model turns up
export class Unfit extends Error { unfit = true; } // a file we will not show; the message is for its owner

// Big pictures are made smaller, so that one heavy model cannot fill a phone's memory.
function shrink(model, max) {
  const seen = new Set(), one = t => {
    if (!t?.isTexture || seen.has(t)) return; seen.add(t); const im = t.image, big = im && Math.max(im.width, im.height);
    if (!(big > max)) return; const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.width * max / big)); c.height = Math.max(1, Math.round(im.height * max / big));
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); t.image = c; t.needsUpdate = true; im.close?.();
  };
  model.traverse(o => { for (const m of [].concat(o.material || [])) { for (const k in m) one(m[k]); for (const k in m.uniforms || {}) one(m.uniforms[k]?.value); } });
}

export async function loadSkin(buf, texMax = 1024) {
  const loader = new GLTFLoader(); loader.register(p => new VRMLoaderPlugin(p)); loader.setMeshoptDecoder(MeshoptDecoder); loader.setDRACOLoader(draco ||= new DRACOLoader().setDecoderPath('draco/').setWorkerLimit(1));
  let gltf; try { gltf = await loader.parseAsync(buf, ''); } catch { throw new Unfit(T('That model could not be opened.')); }
  const vrm = gltf.userData.vrm, model = vrm ? vrm.scene : gltf.scene; let tris = 0;
  if (vrm) { VRMUtils.removeUnnecessaryVertices(model); VRMUtils.combineSkeletons?.(model); VRMUtils.rotateVRM0(vrm); }
  model.traverse(o => { o.frustumCulled = false; if (o.isMesh) { const g = o.geometry; tris += (g.index ? g.index.count : g.attributes.position?.count || 0) / 3; } });
  const bad = why => { VRMUtils.deepDispose(model); return new Unfit(why); };
  if (!tris) throw bad(T('That model has nothing in it to show.'));
  if (tris > MAXTRI) throw bad(T('That model is too detailed: more than 150,000 triangles. A lighter version will work.'));
  shrink(model, texMax); model.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(model), size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3());
  if (!(size.y > 1e-5) || !isFinite(size.y)) throw bad(T('That model has nothing in it to show.'));
  return new Skin(gltf, vrm, model, box, size, mid, Math.round(tris));
}

class Skin {
  constructor(gltf, vrm, model, box, size, mid, tris) {
    // one unit tall, feet on the ground, standing over the middle
    const k = 1 / size.y, fit = new THREE.Group(); fit.add(model); fit.scale.setScalar(k); fit.position.set(-mid.x * k, -box.min.y * k, -mid.z * k);
    this.root = new THREE.Group(); this.root.add(fit); this.vrm = vrm; this.model = model; this.tris = tris; this.kind = vrm ? 'vrm' : 'glb'; this.blink = 2; this.t = 0; this.face = {};
    // something wide, like a dragon, is shrunk until it takes no more room than two people side by side
    this.fit = vrm ? 1 : Math.min(1, 1.5 / (Math.max(size.x, size.z) * k));
    if (vrm) {
      const m = vrm.meta || {}, B = n => vrm.humanoid.getNormalizedBoneNode(n); this.b = Object.fromEntries(['hips', 'spine', 'chest', 'neck', 'head', 'leftUpperArm', 'rightUpperArm', 'leftLowerArm', 'rightLowerArm', 'leftUpperLeg', 'rightUpperLeg', 'leftLowerLeg', 'rightLowerLeg'].map(n => [n, B(n)]));
      this.hip = (vrm.humanoid.getRawBoneNode('hips').getWorldPosition(new THREE.Vector3()).y - box.min.y) * k;
      this.info = { name: m.name || m.title || '', by: (m.authors || [m.author]).filter(Boolean).join(', '), only: m.avatarPermission === 'onlyAuthor' || m.allowedUserName === 'OnlyAuthor' };
    } else {
      this.info = { name: '', by: '', only: false };
      if (gltf.animations?.length) { // its own moves, picked out by name
        this.mixer = new THREE.AnimationMixer(model); const find = re => gltf.animations.find(c => re.test(c.name.toLowerCase())), idle = find(/idle|stand|breath|rest/) || gltf.animations[0], walk = find(/walk/) || idle, run = find(/run|sprint|jog/) || walk;
        this.clips = [idle, walk, run, find(/jump|fall|air/) || idle, find(/sit/) || idle, find(/danc/) || idle, find(/sleep|lie|lying/) || idle, idle].map(c => this.mixer.clipAction(c)); this.cur = null;
      }
    }
  }
  setHeight(h) { this.H = h * this.fit; this.root.scale.setScalar(this.H); this.h = this.H; }
  // P is the same set of numbers the built-in body is moved by (see avatar.js)
  pose(P, k, dt, an) {
    const L = (o, p, v) => o[p] += (v - o[p]) * k, s = this.H / 1.8, root = this.root; this.t += dt;
    if (this.vrm) {
      const b = this.b, moving = an === 1 || an === 2, bend = an === 7 ? .5 : an === 4 ? .45 : an === 2 ? .9 : moving ? .35 : P.aL < -1 ? .8 : .16;
      // the model's left is on +x, where the built-in body keeps what it calls its right arm
      const arm = (up, low, side, swing, out) => { if (!up) return; L(up.rotation, 'x', swing); L(up.rotation, 'z', side * (-ARM + Math.max(-.5, Math.min(2.9, side * out)))); if (low) L(low.rotation, 'y', -side * bend); };
      arm(b.leftUpperArm, b.leftLowerArm, 1, P.aR, P.aRz); arm(b.rightUpperArm, b.rightLowerArm, -1, P.aL, P.aLz);
      const leg = (up, low, v) => { if (!up) return; L(up.rotation, 'x', v); if (low) L(low.rotation, 'x', an === 4 ? 1.5 : Math.max(0, v) * .9 + (an === 2 ? .25 : 0)); };
      leg(b.leftUpperLeg, b.leftLowerLeg, P.lR); leg(b.rightUpperLeg, b.rightLowerLeg, P.lL);
      if (b.spine) { L(b.spine.rotation, 'x', P.tilt * .7); L(b.spine.rotation, 'z', an === 0 ? Math.sin(this.t * .8) * .012 : 0); }
      const hd = b.neck || b.head; if (hd) { L(hd.rotation, 'x', P.hx); L(hd.rotation, 'z', P.hz); L(hd.rotation, 'y', an === 5 ? 0 : P.turn); }
      if (b.hips) L(b.hips.rotation, 'y', an === 5 ? P.turn : 0);
      L(root.position, 'y', an === 4 ? (.2 - this.hip * 1.8) * s : P.y * s);
      const em = this.vrm.expressionManager; if (em) { // the face follows what the body is doing
        const e = P.emo, want = { happy: e === 1 || e === 3 ? 1 : e === 0 || e === 7 ? .8 : e === 2 ? .6 : an === 5 ? .6 : 0, relaxed: e === 4 || e === 6 ? .7 : 0, sad: e === 5 ? .5 : 0, aa: e === 1 || e === 3 ? .35 + Math.sin(this.t * 14) * .25 : 0 };
        for (const n in want) { const v = this.face[n] = (this.face[n] || 0) + (want[n] - (this.face[n] || 0)) * Math.min(1, dt * 10); em.setValue(n, v < .01 ? 0 : v); }
        if ((this.blink -= dt) < -.13) this.blink = 1.5 + Math.random() * 4; em.setValue('blink', an === 6 ? 1 : this.blink < 0 && this.face.happy < .5 ? 1 : 0); }
      this.vrm.update(Math.min(dt, .05));
    } else {
      if (this.mixer) { const a = this.clips[an] || this.clips[0]; if (a !== this.cur) { a.reset().fadeIn(.2).play(); this.cur?.fadeOut(.2); this.cur = a; } this.mixer.update(dt); }
      else L(this.model.parent.rotation, 'x', P.tilt + (an === 1 ? .05 : 0)); // nothing to move, so it leans into a walk and bobs
      L(root.position, 'y', an === 4 ? -.3 * s : P.y * s * (this.mixer ? 0 : 1.6));
    }
  }
  dispose() { this.mixer?.stopAllAction(); this.root.removeFromParent(); VRMUtils.deepDispose(this.model); }
}
