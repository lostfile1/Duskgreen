// Two very small models, made here so that the tests need nobody else's files:
// a pyramid (plain GLB) and a stick figure with a VRM skeleton.
const pack = (json, bin) => { const j = Buffer.from(JSON.stringify(json)), jp = Buffer.concat([j, Buffer.alloc((4 - j.length % 4) % 4, 32)]), bp = Buffer.concat([bin, Buffer.alloc((4 - bin.length % 4) % 4)]), h = Buffer.alloc(12), a = Buffer.alloc(8), c = Buffer.alloc(8); h.writeUInt32LE(0x46546c67, 0); h.writeUInt32LE(2, 4); h.writeUInt32LE(28 + jp.length + bp.length, 8); a.writeUInt32LE(jp.length, 0); a.writeUInt32LE(0x4e4f534a, 4); c.writeUInt32LE(bp.length, 0); c.writeUInt32LE(0x004e4942, 4); return Buffer.concat([h, a, jp, c, bp]); };
// a box from -.5 to .5
const P = [], I = []; for (let i = 0; i < 8; i++) P.push(i & 1 ? .5 : -.5, i & 2 ? .5 : -.5, i & 4 ? .5 : -.5);
for (const [a, b, c, d] of [[0, 2, 3, 1], [4, 5, 7, 6], [0, 1, 5, 4], [2, 6, 7, 3], [0, 4, 6, 2], [1, 3, 7, 5]]) I.push(a, b, c, a, c, d);
const bin = Buffer.concat([Buffer.from(new Float32Array(P).buffer), Buffer.from(new Uint16Array(I).buffer)]);
const base = color => ({ asset: { version: '2.0' }, scene: 0, buffers: [{ byteLength: bin.length }], bufferViews: [{ buffer: 0, byteOffset: 0, byteLength: 96, target: 34962 }, { buffer: 0, byteOffset: 96, byteLength: 72, target: 34963 }],
  accessors: [{ bufferView: 0, componentType: 5126, count: 8, type: 'VEC3', min: [-.5, -.5, -.5], max: [.5, .5, .5] }, { bufferView: 1, componentType: 5123, count: 36, type: 'SCALAR' }],
  materials: [{ pbrMetallicRoughness: { baseColorFactor: color, metallicFactor: 0 } }], meshes: [{ primitives: [{ attributes: { POSITION: 0 }, indices: 1, material: 0 }] }] });
export function glb(extra = {}) { return pack({ ...base([.9, .5, .2, 1]), scenes: [{ nodes: [0] }], nodes: [{ mesh: 0, scale: [.6, 2, .6] }], ...extra }, bin); }
export function vrm(meta = {}) {
  const nodes = [], bones = {}, add = (name, parent, at, size, off) => { const i = nodes.length; nodes.push({ name, translation: at, children: [] }); if (parent != null) nodes[parent].children.push(i); bones[name] = { node: i }; if (size) { nodes.push({ mesh: 0, scale: size, translation: off || [0, 0, 0] }); nodes[i].children.push(i + 1); } return i; };
  const hips = add('hips', null, [0, .9, 0], [.3, .15, .18]), spine = add('spine', hips, [0, .1, 0], [.32, .45, .18], [0, .22, 0]); add('head', spine, [0, .5, 0], [.24, .26, .24], [0, .15, 0]);
  for (const [s, x] of [['left', 1], ['right', -1]]) {
    const ua = add(s + 'UpperArm', spine, [.2 * x, .4, 0], [.25, .08, .08], [.125 * x, 0, 0]), la = add(s + 'LowerArm', ua, [.25 * x, 0, 0], [.25, .07, .07], [.125 * x, 0, 0]); add(s + 'Hand', la, [.25 * x, 0, 0], [.1, .04, .08], [.05 * x, 0, 0]);
    const ul = add(s + 'UpperLeg', hips, [.1 * x, -.05, 0], [.1, .4, .1], [0, -.2, 0]), ll = add(s + 'LowerLeg', ul, [0, -.4, 0], [.09, .4, .09], [0, -.2, 0]); add(s + 'Foot', ll, [0, -.4, 0], [.09, .05, .2], [0, -.025, .06]);
  }
  for (const n of nodes) if (n.children && !n.children.length) delete n.children;
  return pack({ ...base([.3, .6, .9, 1]), scenes: [{ nodes: [hips] }], nodes, extensionsUsed: ['VRMC_vrm'], extensions: { VRMC_vrm: { specVersion: '1.0', meta: { name: 'Stick', version: '1', authors: ['Duskgreen tests'], licenseUrl: 'https://vrm.dev/licenses/1.0/', avatarPermission: 'everyone', allowExcessivelyViolentUsage: false, allowExcessivelySexualUsage: false, commercialUsage: 'personalNonProfit', allowPoliticalOrReligiousUsage: false, allowAntisocialOrHateUsage: false, creditNotation: 'required', allowRedistribution: false, modification: 'prohibited', ...meta }, humanoid: { humanBones: bones } } } }, bin);
}
// The same stick figure as an older VRM 0.x file, which faces the other way and lists its bones differently.
export function vrm0() {
  const nodes = [], bones = [], add = (name, parent, at, size, off) => { const i = nodes.length; nodes.push({ name, translation: at, children: [] }); if (parent != null) nodes[parent].children.push(i); bones.push({ bone: name, node: i, useDefaultValues: true }); if (size) { nodes.push({ mesh: 0, scale: size, translation: off || [0, 0, 0] }); nodes[i].children.push(i + 1); } return i; };
  const hips = add('hips', null, [0, .9, 0], [.3, .15, .18]), spine = add('spine', hips, [0, .1, 0], [.32, .45, .18], [0, .22, 0]), chest = add('chest', spine, [0, .3, 0]), neck = add('neck', chest, [0, .15, 0]); add('head', neck, [0, .05, 0], [.24, .26, .24], [0, .15, 0]);
  for (const [s, x] of [['left', -1], ['right', 1]]) {
    const ua = add(s + 'UpperArm', chest, [.2 * x, .1, 0], [.25, .08, .08], [.125 * x, 0, 0]), la = add(s + 'LowerArm', ua, [.25 * x, 0, 0], [.25, .07, .07], [.125 * x, 0, 0]); add(s + 'Hand', la, [.25 * x, 0, 0], [.1, .04, .08], [.05 * x, 0, 0]);
    const ul = add(s + 'UpperLeg', hips, [.1 * x, -.05, 0], [.1, .4, .1], [0, -.2, 0]), ll = add(s + 'LowerLeg', ul, [0, -.4, 0], [.09, .4, .09], [0, -.2, 0]); add(s + 'Foot', ll, [0, -.4, 0], [.09, .05, .2], [0, -.025, -.06]);
  }
  for (const n of nodes) if (n.children && !n.children.length) delete n.children;
  return pack({ ...base([.9, .4, .5, 1]), scenes: [{ nodes: [hips] }], nodes, extensionsUsed: ['VRM'], extensions: { VRM: { exporterVersion: 'duskgreen-tests', specVersion: '0.0', meta: { title: 'Old stick', version: '1', author: 'Duskgreen tests', allowedUserName: 'Everyone', violentUssageName: 'Disallow', sexualUssageName: 'Disallow', commercialUssageName: 'Disallow', licenseName: 'Other' },
    humanoid: { humanBones: bones }, firstPerson: {}, blendShapeMaster: { blendShapeGroups: [] }, secondaryAnimation: { boneGroups: [], colliderGroups: [] }, materialProperties: [] } } }, bin);
}
