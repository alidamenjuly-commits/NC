import {tr,ar,localPiece,refresh} from './arabic.js'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { quote, toast, copyText } from './config.js'

/* ---------- cartoon palette ---------- */
const COLORS = [
 ['Orange', '#ff9a52'], ['Mint', '#7fd1b9'], ['Berry', '#e0607e'], ['Sky', '#7fb8f0'], ['Sun', '#ffd45c'],
 ['Lilac', '#b9a2e8'], ['Cream', '#f3ead8'], ['Navy', '#3f4a7a'], ['Oak', '#d39a62'], ['Walnut', '#8a5a3b'],
]
const FLOORS = {
 Wood: { base: '#e6ad6f', line: '#c68748', kind: 'planks' },
 Tiles: { base: '#f1ebe0', line: '#d2c7b5', kind: 'tiles' },
 Carpet: { base: '#a8d5cf', line: '#93c4bd', kind: 'dots' },
 Dark: { base: '#9a6c4a', line: '#7c5537', kind: 'planks' },
}
const WALLS = ['#fff3e3', '#ffd9c2', '#d4efe6', '#e2dbf7', '#fff0a8', '#dfe9f5']
const PRESETS = [['Bedroom', 3.5, 4], ['Living room', 5, 4.5], ['Studio', 6, 5], ['Big salon', 8, 6]]

const INK = '#2b2018'
const ICON = {
 sofa: '<svg viewBox="0 0 34 28"><rect x="3" y="11" width="28" height="11" rx="4" fill="#ff9a52" stroke="#2b2018" stroke-width="2"/><rect x="7" y="5" width="20" height="9" rx="3" fill="#ff9a52" stroke="#2b2018" stroke-width="2"/><path d="M7 22v3M27 22v3" stroke="#2b2018" stroke-width="2"/></svg>',
 bed: '<svg viewBox="0 0 34 28"><rect x="4" y="4" width="26" height="9" rx="3" fill="#7fb8f0" stroke="#2b2018" stroke-width="2"/><rect x="2" y="12" width="30" height="11" rx="3" fill="#fff" stroke="#2b2018" stroke-width="2"/></svg>',
 chair: '<svg viewBox="0 0 34 28"><rect x="8" y="5" width="18" height="10" rx="4" fill="#7fd1b9" stroke="#2b2018" stroke-width="2"/><rect x="5" y="12" width="24" height="10" rx="4" fill="#7fd1b9" stroke="#2b2018" stroke-width="2"/></svg>',
 table: '<svg viewBox="0 0 34 28"><rect x="4" y="9" width="26" height="5" rx="2" fill="#d39a62" stroke="#2b2018" stroke-width="2"/><path d="M8 14v10M26 14v10" stroke="#2b2018" stroke-width="2.5"/></svg>',
 box: '<svg viewBox="0 0 34 28"><rect x="8" y="3" width="18" height="22" rx="2" fill="#d39a62" stroke="#2b2018" stroke-width="2"/><path d="M17 3v22" stroke="#2b2018" stroke-width="2"/></svg>',
 rug: '<svg viewBox="0 0 34 28"><rect x="3" y="7" width="28" height="15" rx="3" fill="#e0607e" stroke="#2b2018" stroke-width="2"/><rect x="8" y="11" width="18" height="7" rx="2" fill="#ffd45c" stroke="#2b2018" stroke-width="1.5"/></svg>',
 plant: '<svg viewBox="0 0 34 28"><circle cx="13" cy="9" r="6" fill="#5fbf7a" stroke="#2b2018" stroke-width="2"/><circle cx="21" cy="10" r="6" fill="#5fbf7a" stroke="#2b2018" stroke-width="2"/><path d="M11 16h12l-2 10h-8z" fill="#e07a4f" stroke="#2b2018" stroke-width="2"/></svg>',
 lamp: '<svg viewBox="0 0 34 28"><path d="M11 3h12l3 8H8z" fill="#ffd45c" stroke="#2b2018" stroke-width="2"/><path d="M17 11v13M12 25h10" stroke="#2b2018" stroke-width="2.5"/></svg>',
 tv: '<svg viewBox="0 0 34 28"><rect x="5" y="2" width="24" height="14" rx="2" fill="#3f4a7a" stroke="#2b2018" stroke-width="2"/><rect x="3" y="18" width="28" height="7" rx="2" fill="#d39a62" stroke="#2b2018" stroke-width="2"/></svg>',
}

/* ---------- toon materials ---------- */
const gradient = new THREE.DataTexture(new Uint8Array([110, 110, 110, 255, 185, 185, 185, 255, 255, 255, 255, 255]), 3, 1, THREE.RGBAFormat)
gradient.minFilter = gradient.magFilter = THREE.NearestFilter
gradient.needsUpdate = true
const toon = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradient, ...extra })
function outlineMaterial(thick = 0.018) {
 return new THREE.ShaderMaterial({
  uniforms: { color: { value: new THREE.Color(INK) }, thick: { value: thick } },
  vertexShader: 'uniform float thick;void main(){vec3 p=position+normal*thick;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}',
  fragmentShader: 'uniform vec3 color;void main(){gl_FragColor=vec4(color,1.0);\n#include <colorspace_fragment>\n}',
  side: THREE.BackSide,
 })
}
const rb = (w, h, d, r = 0.06) => new RoundedBoxGeometry(w, h, d, 3, Math.max(0.005, Math.min(r, w / 2.05, h / 2.05, d / 2.05)))
const cyl = (r1, r2, h, s = 20) => new THREE.CylinderGeometry(r1, r2, h, s)

/* ---------- furniture builders: footprint w × d (metres), front faces +z ---------- */
function kit(paintColor) {
 const g = new THREE.Group()
 const outline = outlineMaterial()
 const paint = toon(paintColor)
 g.userData.outline = outline
 g.userData.paint = paint
 const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, line = true) => {
  const m = new THREE.Mesh(geo, mat === 'paint' ? paint : typeof mat === 'string' ? toon(mat) : mat)
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz)
  m.castShadow = m.receiveShadow = true
  if (line) m.add(new THREE.Mesh(geo, outline))
  g.add(m)
  return m
 }
 return { g, add }
}
const legs = (add, w, d, h, color = '#6b4a33', inset = 0.08) => {
 for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(cyl(0.03, 0.025, h, 10), color, sx * (w / 2 - inset), h / 2, sz * (d / 2 - inset))
}

function sofaBuilder(seats) {
 return (color, w, d) => {
  const { g, add } = kit(color)
  const arm = 0.2, legH = 0.1
  legs(add, w, d, legH)
  add(rb(w, 0.26, d, 0.07), 'paint', 0, legH + 0.13, 0)
  const cw = (w - arm * 2) / seats
  for (let i = 0; i < seats; i++) {
   const x = -w / 2 + arm + cw * (i + 0.5)
   add(rb(cw - 0.02, 0.16, d - 0.3, 0.07), 'paint', x, legH + 0.34, 0.1)
   add(rb(cw - 0.04, 0.44, 0.22, 0.1), 'paint', x, legH + 0.5, -d / 2 + 0.17, -0.12)
  }
  for (const s of [-1, 1]) add(rb(arm, 0.46, d, 0.08), 'paint', s * (w / 2 - arm / 2), legH + 0.23 + 0.06, 0)
  add(rb(0.36, 0.3, 0.12, 0.06), '#fff6e6', -w / 2 + arm + 0.25, legH + 0.55, -d / 2 + 0.33, -0.2, 0.2, 0.15)
  if (seats > 1) add(rb(0.36, 0.3, 0.12, 0.06), '#ffd45c', w / 2 - arm - 0.25, legH + 0.55, -d / 2 + 0.33, -0.2, -0.2, -0.15)
  return g
 }
}
function cornerBuilder(color, w, d) {
 const { g, add } = kit(color)
 const legH = 0.1, deep = 0.95, arm = 0.2
 legs(add, w, d, legH)
 // back run
 add(rb(w, 0.26, deep, 0.07), 'paint', 0, legH + 0.13, -d / 2 + deep / 2)
 // chaise on the right
 const cl = d - deep
 add(rb(deep, 0.26, cl + 0.02, 0.07), 'paint', w / 2 - deep / 2, legH + 0.13, -d / 2 + deep + cl / 2 - 0.01)
 const seats = 3, cw = (w - arm - deep) / seats
 for (let i = 0; i < seats; i++) {
  const x = -w / 2 + arm + cw * (i + 0.5)
  add(rb(cw - 0.02, 0.16, deep - 0.3, 0.07), 'paint', x, legH + 0.34, -d / 2 + deep / 2 + 0.1)
  add(rb(cw - 0.04, 0.44, 0.22, 0.1), 'paint', x, legH + 0.5, -d / 2 + 0.17, -0.12)
 }
 add(rb(deep - 0.24, 0.16, d - 0.3, 0.07), 'paint', w / 2 - deep / 2 + 0.02, legH + 0.34, 0.1)
 add(rb(deep - 0.24, 0.44, 0.22, 0.1), 'paint', w / 2 - deep / 2 + 0.02, legH + 0.5, -d / 2 + 0.17, -0.12)
 add(rb(arm, 0.46, deep, 0.08), 'paint', -w / 2 + arm / 2, legH + 0.29, -d / 2 + deep / 2)
 add(rb(0.2, 0.46, d, 0.08), 'paint', w / 2 - 0.1, legH + 0.29, 0)
 add(rb(0.36, 0.3, 0.12, 0.06), '#fff6e6', -w / 2 + 0.45, legH + 0.55, -d / 2 + 0.33, -0.2, 0.2, 0.15)
 add(rb(0.36, 0.3, 0.12, 0.06), '#ffd45c', w / 2 - 0.55, legH + 0.55, -d / 2 + 0.33, -0.2, -0.3, -0.12)
 return g
}
function bedBuilder(color, w, d) {
 const { g, add } = kit(color)
 legs(add, w, d, 0.08)
 add(rb(w, 0.28, d - 0.08, 0.06), 'paint', 0, 0.22, 0.04)
 add(rb(w - 0.1, 0.2, d - 0.22, 0.08), '#ffffff', 0, 0.45, 0.07)
 add(rb(w + 0.04, 1.0, 0.12, 0.06), 'paint', 0, 0.5, -d / 2 + 0.06)
 const pw = w > 1.3 ? 2 : 1
 for (let i = 0; i < pw; i++) add(rb(Math.min(0.62, w / pw - 0.14), 0.14, 0.38, 0.07), '#fff6e6', pw === 1 ? 0 : (i ? 1 : -1) * w / 4, 0.62, -d / 2 + 0.38, 0.15)
 add(rb(w - 0.06, 0.08, d * 0.55, 0.04), '#ffd45c', 0, 0.58, d / 2 - d * 0.55 / 2 - 0.04)
 return g
}
function coffeeBuilder(color, w, d) {
 const { g, add } = kit(color)
 const top = add(cyl(0.5, 0.5, 0.07, 40), 'paint', 0, 0.4, 0)
 top.scale.set(w, 1, d)
 add(cyl(0.12, 0.18, 0.37, 24), '#6b4a33', 0, 0.185, 0)
 add(cyl(0.07, 0.07, 0.05, 16), '#ffffff', w * 0.18, 0.46, 0)
 add(rb(0.22, 0.05, 0.16, 0.01), '#7fb8f0', -w * 0.15, 0.46, d * 0.05, 0, 0.3)
 return g
}
function sideBuilder(color, w) {
 const { g, add } = kit(color)
 add(cyl(w / 2, w / 2, 0.05, 30), 'paint', 0, 0.52, 0)
 add(cyl(0.04, 0.04, 0.5, 12), '#6b4a33', 0, 0.25, 0)
 add(cyl(w / 2.6, w / 2.4, 0.03, 30), '#6b4a33', 0, 0.015, 0)
 return g
}
function diningBuilder(color, w, d) {
 const { g, add } = kit(color)
 const tw = w, td = 0.9
 add(rb(tw, 0.06, td, 0.03), 'paint', 0, 0.75, 0)
 for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(rb(0.06, 0.72, 0.06, 0.02), '#6b4a33', sx * (tw / 2 - 0.1), 0.36, sz * (td / 2 - 0.1))
 for (const sz of [-1, 1]) for (const x of [-tw / 4, tw / 4]) {
  const z = sz * (td / 2 + 0.2)
  add(rb(0.44, 0.06, 0.42, 0.03), '#f3ead8', x, 0.46, z)
  add(rb(0.44, 0.42, 0.05, 0.03), '#f3ead8', x, 0.69, z + sz * 0.19)
  for (const lx of [-1, 1]) for (const lz of [-1, 1]) add(cyl(0.02, 0.02, 0.44, 8), '#6b4a33', x + lx * 0.18, 0.22, z + lz * 0.17, 0, 0, 0, false)
 }
 return g
}
function tvBuilder(color, w, d) {
 const { g, add } = kit(color)
 legs(add, w, d, 0.1)
 add(rb(w, 0.42, d, 0.04), 'paint', 0, 0.31, 0)
 for (const x of [-w / 4, w / 4]) add(rb(w / 2 - 0.06, 0.32, 0.02, 0.01), '#fff3d6', x, 0.31, d / 2, 0, 0, 0, false)
 add(rb(Math.min(1.4, w - 0.2), 0.8, 0.05, 0.02), '#2d3350', 0, 1.05, -0.05)
 add(rb(Math.min(1.3, w - 0.3), 0.7, 0.01, 0.005), '#5b7bd5', 0, 1.05, -0.02, 0, 0, 0, false)
 add(rb(0.25, 0.12, 0.18, 0.02), '#2d3350', 0, 0.58, -0.05)
 return g
}
function shelfBuilder(color, w, d) {
 const { g, add } = kit(color)
 const h = 1.8
 for (const s of [-1, 1]) add(rb(0.04, h, d, 0.01), 'paint', s * (w / 2 - 0.02), h / 2, 0)
 add(rb(w, 0.04, d, 0.01), 'paint', 0, h - 0.02, -0)
 add(rb(w - 0.04, h, 0.02, 0.005), 'paint', 0, h / 2, -d / 2 + 0.01, 0, 0, 0, false)
 const bookCols = ['#e0607e', '#7fb8f0', '#ffd45c', '#7fd1b9', '#b9a2e8', '#ff9a52']
 for (let level = 0; level < 4; level++) {
  const y = 0.02 + level * 0.44
  add(rb(w - 0.06, 0.03, d - 0.02, 0.01), 'paint', 0, y + 0.015, 0)
  let x = -w / 2 + 0.07
  let n = 0
  while (x < w / 2 - 0.15 && level < 3) {
   const bw = 0.05 + ((n * 7 + level * 3) % 4) * 0.015, bh = 0.24 + ((n * 5 + level) % 3) * 0.04
   add(rb(bw, bh, d * 0.7, 0.01), bookCols[(n + level) % bookCols.length], x + bw / 2, y + 0.03 + bh / 2, 0, 0, 0, n % 5 === 4 ? -0.25 : 0)
   x += bw + 0.012; n++
   if (n === 5) x += 0.12
  }
 }
 return g
}
function wardrobeBuilder(color, w, d) {
 const { g, add } = kit(color)
 add(rb(w, 2.0, d, 0.04), 'paint', 0, 1.06, 0)
 add(rb(w - 0.04, 0.06, d - 0.02, 0.02), '#6b4a33', 0, 0.03, 0)
 add(rb(0.015, 1.9, 0.01, 0.005), INK, 0, 1.06, d / 2 + 0.002, 0, 0, 0, false)
 for (const s of [-1, 1]) add(cyl(0.025, 0.025, 0.25, 10), '#ffd45c', s * 0.07, 1.1, d / 2 + 0.03)
 return g
}
function rugBuilder(color, w, d) {
 const { g, add } = kit(color)
 add(rb(w, 0.02, d, 0.01), 'paint', 0, 0.011, 0, 0, 0, 0)
 add(rb(w - 0.3, 0.022, d - 0.3, 0.01), '#fff6e6', 0, 0.012, 0, 0, 0, 0, false)
 add(rb(w - 0.5, 0.024, d - 0.5, 0.01), 'paint', 0, 0.013, 0, 0, 0, 0, false)
 return g
}
function plantBuilder(color) {
 const { g, add } = kit(color)
 add(cyl(0.17, 0.13, 0.34, 20), 'paint', 0, 0.17, 0)
 add(cyl(0.18, 0.18, 0.04, 20), 'paint', 0, 0.34, 0)
 const leaf = '#5fbf7a', leaf2 = '#49a865'
 const blobs = [[0, 0.8, 0, 0.22], [0.13, 0.65, 0.07, 0.17], [-0.12, 0.66, -0.05, 0.17], [0.05, 1.0, -0.04, 0.15], [-0.08, 0.92, 0.1, 0.13]]
 blobs.forEach(([x, y, z, r], i) => add(new THREE.IcosahedronGeometry(r, 1), i % 2 ? leaf2 : leaf, x, y, z))
 add(cyl(0.02, 0.025, 0.4, 8), '#6b4a33', 0, 0.52, 0, 0, 0, 0, false)
 return g
}
function lampBuilder(color) {
 const { g, add } = kit(color)
 add(cyl(0.16, 0.18, 0.04, 24), '#2d3350', 0, 0.02, 0)
 add(cyl(0.015, 0.015, 1.45, 10), '#2d3350', 0, 0.75, 0)
 const shade = add(new THREE.CylinderGeometry(0.12, 0.22, 0.3, 24, 1, true), 'paint', 0, 1.5, 0)
 shade.material = toon(color, { emissive: new THREE.Color(color).multiplyScalar(0.35), side: THREE.DoubleSide })
 g.userData.paint = shade.material
 return g
}

const CATALOG = {
 sofa:     { name: '3-seat sofa', w: 2.2, d: 0.95, color: 0, icon: 'sofa', sell: true, build: sofaBuilder(3) },
 loveseat: { name: '2-seat sofa', w: 1.6, d: 0.92, color: 1, icon: 'sofa', sell: true, build: sofaBuilder(2) },
 corner:   { name: 'Corner sofa', w: 2.7, d: 1.9, color: 6, icon: 'sofa', sell: true, build: cornerBuilder },
 armchair: { name: 'Armchair', w: 0.9, d: 0.88, color: 2, icon: 'chair', sell: true, build: sofaBuilder(1) },
 bed:      { name: 'Double bed', w: 1.7, d: 2.15, color: 3, icon: 'bed', sell: true, build: bedBuilder },
 single:   { name: 'Single bed', w: 1.0, d: 2.05, color: 5, icon: 'bed', sell: true, build: bedBuilder },
 coffee:   { name: 'Coffee table', w: 1.0, d: 0.6, color: 8, icon: 'table', build: coffeeBuilder },
 side:     { name: 'Side table', w: 0.45, d: 0.45, color: 8, icon: 'table', build: sideBuilder },
 dining:   { name: 'Dining set', w: 1.6, d: 1.75, color: 8, icon: 'table', build: diningBuilder },
 tv:       { name: 'TV unit', w: 1.8, d: 0.45, color: 9, icon: 'tv', build: tvBuilder },
 shelf:    { name: 'Bookshelf', w: 0.9, d: 0.35, color: 8, icon: 'box', build: shelfBuilder },
 wardrobe: { name: 'Wardrobe', w: 1.5, d: 0.6, color: 6, icon: 'box', build: wardrobeBuilder },
 rug:      { name: 'Rug', w: 2.0, d: 1.4, color: 2, icon: 'rug', flat: true, build: rugBuilder },
 plant:    { name: 'Plant', w: 0.45, d: 0.45, color: 0, icon: 'plant', build: plantBuilder },
 lamp:     { name: 'Floor lamp', w: 0.45, d: 0.45, color: 4, icon: 'lamp', build: lampBuilder },
}

/* ---------- floor texture ---------- */
function floorTexture(style) {
 const c = document.createElement('canvas')
 c.width = c.height = 512
 const x = c.getContext('2d')
 x.fillStyle = style.base; x.fillRect(0, 0, 512, 512)
 x.strokeStyle = style.line; x.fillStyle = style.line; x.lineWidth = 5
 if (style.kind === 'planks') {
  for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(0, i * 128); x.lineTo(512, i * 128); x.stroke() }
  for (let i = 0; i < 4; i++) { const off = (i % 2) * 256 + 120; x.beginPath(); x.moveTo(off % 512, i * 128); x.lineTo(off % 512, i * 128 + 128); x.stroke() }
  x.globalAlpha = 0.25
  for (let i = 0; i < 14; i++) { x.beginPath(); x.arc((i * 137) % 512, (i * 71) % 512 + 20, 6, 0, 7); x.fill() }
 } else if (style.kind === 'tiles') {
  for (let i = 0; i <= 2; i++) { x.beginPath(); x.moveTo(0, i * 256); x.lineTo(512, i * 256); x.stroke(); x.beginPath(); x.moveTo(i * 256, 0); x.lineTo(i * 256, 512); x.stroke() }
 } else {
  for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { x.beginPath(); x.arc(i * 32 + 16, j * 32 + 16, 3, 0, 7); x.fill() }
 }
 const t = new THREE.CanvasTexture(c)
 t.colorSpace = THREE.SRGBColorSpace
 t.wrapS = t.wrapT = THREE.RepeatWrapping
 t.anisotropy = 4
 return t
}
function labelTexture(text) {
 const c = document.createElement('canvas')
 c.width = 256; c.height = 96
 const x = c.getContext('2d')
 x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 7
 x.beginPath(); x.roundRect(6, 10, 244, 76, 38); x.fill(); x.stroke()
 x.fillStyle = INK; x.font = '600 44px Fredoka, Manrope, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'
 x.fillText(text, 128, 50)
 const t = new THREE.CanvasTexture(c)
 t.colorSpace = THREE.SRGBColorSpace
 return t
}

/* ---------- planner ---------- */
export function initPlanner() {
 const canvas = document.getElementById('room3d')
 const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
 let renderer
 try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }) } catch { document.getElementById('plannerError').hidden = false; return }
 renderer.shadowMap.enabled = true
 renderer.shadowMap.type = THREE.PCFSoftShadowMap
 // Shadows are only redrawn while something is changing, never on idle frames.
 renderer.shadowMap.autoUpdate = false
 // Render on demand: draw for a short while after any change, then stop.
 let wakeUntil = 0
 const wake = (ms = 1600) => { wakeUntil = Math.max(wakeUntil, performance.now() + ms) }
 const scene = new THREE.Scene()
 const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 200)
 scene.add(new THREE.HemisphereLight('#ffffff', '#ffd9a8', 1.6))
 const sun = new THREE.DirectionalLight('#fff4e0', 2.2)
 sun.position.set(-4, 9, 6)
 sun.castShadow = true
 sun.shadow.mapSize.set(2048, 2048)
 sun.shadow.radius = 3
 sun.shadow.bias = -0.0006
 sun.shadow.normalBias = 0.03
 scene.add(sun, sun.target)

 const room = new THREE.Group()
 const furniture = new THREE.Group()
 scene.add(room, furniture)

 const state = { W: 4.5, L: 5, floor: 'Wood', wall: 0, items: [] }
 const history = []
 let walls = [], labels = {}, sel = null, uid = 1

 /* ---------- room build ---------- */
 function buildRoom() {
  room.traverse(o => { if (o.isMesh || o.isSprite || o.isLine) { o.geometry?.dispose(); for (const m of [].concat(o.material || [])) { m.map?.dispose(); m.dispose() } } })
  room.clear()
  const { W, L } = state
  const ol = outlineMaterial(0.025)
  const fl = FLOORS[state.floor]
  const tex = floorTexture(fl)
  tex.repeat.set(W, L)
  const floor = new THREE.Mesh(new THREE.BoxGeometry(W, 0.14, L), [toon(fl.line), toon(fl.line), toon(fl.base, { map: tex }), toon(fl.line), toon(fl.line), toon(fl.line)])
  floor.position.y = -0.07
  floor.receiveShadow = true
  floor.add(new THREE.Mesh(floor.geometry, ol))
  floor.name = 'floor'
  room.add(floor)
  // 1 m grid lines to read the scale
  const pts = []
  for (let x = -W / 2 + 1; x < W / 2 - 0.01; x += 1) pts.push(x, 0.004, -L / 2, x, 0.004, L / 2)
  for (let z = -L / 2 + 1; z < L / 2 - 0.01; z += 1) pts.push(-W / 2, 0.004, z, W / 2, 0.004, z)
  const grid = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)), new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0.12 }))
  room.add(grid)
  // walls (the two facing the camera hide themselves)
  const H = 2.6, T = 0.14, wc = WALLS[state.wall]
  walls = []
  const mk = (w, d, x, z, axis, sign) => {
   const grp = new THREE.Group()
   const m = new THREE.Mesh(rb(w, H, d, 0.03), toon(wc))
   m.position.y = H / 2; m.receiveShadow = true; m.castShadow = true
   m.add(new THREE.Mesh(m.geometry, ol))
   const base = new THREE.Mesh(rb(axis === 'z' ? w - 0.02 : d + 0.04, 0.12, axis === 'z' ? d + 0.04 : w - 0.02, 0.02), toon('#ffffff'))
   base.position.y = 0.06
   if (axis === 'x') base.rotation.y = Math.PI / 2
   grp.add(m, base)
   grp.position.set(x, 0, z)
   grp.userData = { axis, sign }
   room.add(grp)
   walls.push(grp)
   return grp
  }
  const back = mk(W + T * 2, T, 0, -L / 2 - T / 2, 'z', -1)
  mk(W + T * 2, T, 0, L / 2 + T / 2, 'z', 1)
  mk(T, L, -W / 2 - T / 2, 0, 'x', -1)
  const right = mk(T, L, W / 2 + T / 2, 0, 'x', 1)
  // a cheerful window on the back wall and on the right wall
  const windowOn = (grp, along, axis) => {
   if (along < 2.2) return
   const fw = Math.min(1.4, along - 0.8), fh = 1.2
   const frame = new THREE.Mesh(rb(axis === 'z' ? fw : 0.06, fh, axis === 'z' ? 0.06 : fw, 0.03), toon('#ffffff'))
   frame.position.set(0, 1.5, 0)
   frame.add(new THREE.Mesh(frame.geometry, ol))
   const glass = new THREE.Mesh(rb(axis === 'z' ? fw - 0.12 : 0.07, fh - 0.12, axis === 'z' ? 0.07 : fw - 0.12, 0.02), new THREE.MeshBasicMaterial({ color: '#9fd8ff' }))
   glass.position.copy(frame.position)
   const bar = new THREE.Mesh(rb(axis === 'z' ? 0.05 : 0.08, fh - 0.1, axis === 'z' ? 0.08 : 0.05, 0.01), toon('#ffffff'))
   bar.position.copy(frame.position)
   grp.add(frame, glass, bar)
  }
  windowOn(back, W, 'z')
  windowOn(right, L, 'x')
  // size labels
  labels.w = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTexture(W.toFixed(1) + ' '+tr('m')), depthTest: false }))
  labels.l = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTexture(L.toFixed(1) + ' '+tr('m')), depthTest: false }))
  for (const s of [labels.w, labels.l]) { s.scale.set(0.9, 0.34, 1); s.renderOrder = 10; room.add(s) }
  // shadows cover the room
  const r = Math.hypot(W, L) / 2 + 1
  Object.assign(sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 0.5, far: 30 })
  sun.shadow.camera.updateProjectionMatrix()
  document.getElementById('roomInfo').textContent = `${W.toFixed(1)} × ${L.toFixed(1)} ${tr("m")} · ${(W * L).toFixed(1)} ${tr("m")}²`
 }

 /* ---------- items ---------- */
 const footprint = it => { const c = CATALOG[it.type], odd = it.rot % 2; return { fw: odd ? c.d : c.w, fd: odd ? c.w : c.d } }
 const rectOf = (it, x = it.x, z = it.z) => { const { fw, fd } = footprint(it); return { x0: x - fw / 2, x1: x + fw / 2, z0: z - fd / 2, z1: z + fd / 2 } }
 const overlap = (a, b) => a.x0 < b.x1 - 0.01 && a.x1 > b.x0 + 0.01 && a.z0 < b.z1 - 0.01 && a.z1 > b.z0 + 0.01
 function clampItem(it) {
  const { fw, fd } = footprint(it), { W, L } = state
  it.x = fw > W ? 0 : Math.min(W / 2 - fw / 2, Math.max(-W / 2 + fw / 2, it.x))
  it.z = fd > L ? 0 : Math.min(L / 2 - fd / 2, Math.max(-L / 2 + fd / 2, it.z))
  it.x = Math.round(it.x * 100) / 100; it.z = Math.round(it.z * 100) / 100
 }
 function spawnMesh(it, pop = true) {
  const c = CATALOG[it.type]
  const g = c.build(COLORS[it.color][1], c.w, c.d)
  g.userData.item = it
  it.mesh = g
  g.position.set(it.x, 0, it.z)
  it.ang = -it.rot * Math.PI / 2
  g.rotation.y = it.ang
  furniture.add(g)
  if (pop && !reduce) {
   g.scale.setScalar(0.01)
   gsap.to(g.scale, { x: 1, y: 1, z: 1, duration: 0.8, ease: 'elastic.out(1,0.45)' })
   gsap.from(g.position, { y: 1.2, duration: 0.6, ease: 'bounce.out' })
  }
 }
 function disposeMesh(g) {
  g.traverse(o => { if (o.isMesh) { o.geometry.dispose(); if (!Array.isArray(o.material)) o.material.dispose() } })
  furniture.remove(g)
 }
 function findSpot(it) {
  const { W, L } = state
  const others = state.items.filter(o => o !== it && !CATALOG[o.type].flat).map(o => rectOf(o))
  const flat = CATALOG[it.type].flat
  for (const rot of [0, 1]) {
   const probe = { ...it, rot }
   const { fw, fd } = footprint(probe)
   if (fw > W || fd > L) continue
   for (let z = -L / 2 + fd / 2; z <= L / 2 - fd / 2 + 1e-6; z += 0.1)
    for (let x = -W / 2 + fw / 2; x <= W / 2 - fw / 2 + 1e-6; x += 0.1) {
     const r = rectOf(probe, x, z)
     const pad = { x0: r.x0 - 0.1, x1: r.x1 + 0.1, z0: r.z0 - 0.1, z1: r.z1 + 0.1 }
     if (flat || !others.some(o => overlap(pad, o))) return { x, z, rot }
    }
  }
  return null
 }
 function snapshot() { return JSON.stringify({ W: state.W, L: state.L, floor: state.floor, wall: state.wall, items: state.items.map(({ type, x, z, rot, color }) => [type, x, z, rot, color]) }) }
 function remember() { history.push(snapshot()); if (history.length > 40) history.shift() }
 function load(json, pop = false) {
  const d = JSON.parse(json)
  state.items.forEach(it => disposeMesh(it.mesh))
  state.W = clampSize(d.W); state.L = clampSize(d.L)
  state.floor = FLOORS[d.floor] ? d.floor : 'Wood'
  state.wall = WALLS[d.wall] ? d.wall : 0
  state.items = (d.items || []).filter(r => CATALOG[r[0]]).slice(0, 40).map(([type, x, z, rot, color]) => ({ id: uid++, type, x: +x || 0, z: +z || 0, rot: (rot | 0) & 3, color: COLORS[color] ? color : CATALOG[type].color }))
  buildRoom()
  state.items.forEach(it => { clampItem(it); spawnMesh(it, pop) })
  select(null)
  syncUI()
 }

 function add(type) {
  if (state.items.length >= 40) return toast('That is a full room! Remove something first.')
  remember()
  const c = CATALOG[type]
  const it = { id: uid++, type, x: 0, z: 0, rot: 0, color: c.color }
  const spot = findSpot(it)
  if (spot) Object.assign(it, spot)
  else toast(c.w > state.W && c.w > state.L ? 'This piece is bigger than the room.' : 'No free space left, so it is in the middle. Drag things around!')
  clampItem(it)
  state.items.push(it)
  spawnMesh(it)
  select(it)
  changed()
 }
 function remove(it) {
  if (!it) return
  remember()
  state.items = state.items.filter(o => o !== it)
  select(null)
  const g = it.mesh
  if (reduce) disposeMesh(g)
  else gsap.to(g.scale, { x: 0.01, y: 0.01, z: 0.01, duration: 0.3, ease: 'back.in(2)', onComplete: () => disposeMesh(g) })
  changed()
 }
 function rotate(it) {
  if (!it) return
  remember()
  it.rot = (it.rot + 1) % 4
  clampItem(it)
  it.ang -= Math.PI / 2
  gsap.to(it.mesh.rotation, { y: it.ang, duration: 0.5, ease: 'back.out(2)' })
  gsap.to(it.mesh.position, { x: it.x, z: it.z, duration: 0.3 })
  changed()
 }
 function duplicate(it) {
  if (!it) return
  remember()
  const copy = { id: uid++, type: it.type, x: it.x + 0.4, z: it.z + 0.4, rot: it.rot, color: it.color }
  const spot = findSpot(copy)
  if (spot) Object.assign(copy, spot)
  clampItem(copy)
  state.items.push(copy)
  spawnMesh(copy)
  select(copy)
  changed()
 }
 function recolor(it, i) {
  remember()
  it.color = i
  const col = COLORS[i][1]
  it.mesh.userData.paint.color.set(col)
  if (it.mesh.userData.paint.emissive) it.mesh.userData.paint.emissive.set(col).multiplyScalar(0.35)
  gsap.fromTo(it.mesh.scale, { y: 0.85 }, { y: 1, duration: 0.6, ease: 'elastic.out(1,.35)' })
  changed()
 }

 /* ---------- selection + clashes ---------- */
 const selRingTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128
  const x = c.getContext('2d'); x.strokeStyle = '#fff'; x.lineWidth = 10; x.setLineDash([18, 12])
  x.beginPath(); x.roundRect(8, 8, 112, 112, 22); x.stroke()
  const t = new THREE.CanvasTexture(c); return t
 })()
 const ring = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: selRingTex, transparent: true, color: '#ff7a1a', depthWrite: false }))
 ring.rotation.x = -Math.PI / 2
 ring.position.y = 0.03
 ring.visible = false
 scene.add(ring)

 let clashes = new Set()
 function checkClashes() {
  clashes = new Set()
  const solid = state.items.filter(it => !CATALOG[it.type].flat)
  for (let i = 0; i < solid.length; i++) for (let j = i + 1; j < solid.length; j++)
   if (overlap(rectOf(solid[i]), rectOf(solid[j]))) { clashes.add(solid[i]); clashes.add(solid[j]) }
  for (const it of state.items) {
   const col = clashes.has(it) ? '#e5383b' : it === sel ? '#ff7a1a' : INK
   it.mesh.userData.outline.uniforms.color.value.set(col)
  }
 }

 function select(it) {
  sel = it
  const insp = document.getElementById('inspector')
  insp.hidden = !it
  if (it) {
   const c = CATALOG[it.type]
   document.getElementById('inspName').textContent = tr(c.name) + (c.sell ? ' ★' : '')
   document.getElementById('inspSize').textContent = `${Math.round(c.w * 100)} × ${Math.round(c.d * 100)} ${tr("cm")}`
   document.getElementById('inspColors').innerHTML = COLORS.map(([n, hex], i) => `<button style="background:${hex}" title="${tr(n)}" aria-label="${tr(n)}" aria-pressed="${it.color === i}" data-c="${i}"></button>`).join('')
   if (!reduce) gsap.fromTo(it.mesh.scale, { x: 1.06, y: 0.92, z: 1.06 }, { x: 1, y: 1, z: 1, duration: 0.6, ease: 'elastic.out(1,.35)' })
  }
  updateWarn()
  checkClashes()
 }
 function updateWarn() {
  const w = document.getElementById('inspWarn')
  if (!sel) { w.textContent = ''; return }
  const c = CATALOG[sel.type], { fw, fd } = footprint(sel)
  if (fw > state.W || fd > state.L) w.textContent = tr('This piece is bigger than the room.')
  else if (clashes.has(sel)) w.textContent = tr('This piece overlaps another one.')
  else w.textContent = ''
 }

 function changed() {
  checkClashes()
  updateWarn()
  syncUI()
  try { localStorage.setItem('ncPlanner', snapshot()) } catch {}
 }
 function syncUI() {
  const solid = state.items.filter(it => !CATALOG[it.type].flat)
  const used = solid.reduce((a, it) => a + CATALOG[it.type].w * CATALOG[it.type].d, 0)
  const area = state.W * state.L
  document.getElementById('usage').textContent = state.items.length ? ar() ? `عدد القطع: ${state.items.length} · المساحة المتبقية: ${Math.max(0,area-used).toFixed(1)} م²` : `${state.items.length} piece${state.items.length > 1 ? 's' : ''} · ${Math.max(0, area - used).toFixed(1)} m² free` : ''
  for (const k of ['W', 'L']) { document.getElementById('room' + k).value = state[k]; document.getElementById('room' + k + 'n').value = state[k].toFixed(1) }
  document.querySelectorAll('#floors button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === state.floor))
  document.querySelectorAll('#walls button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.w === state.wall))
  document.getElementById('undo').disabled = !history.length
 }

 /* ---------- room size ---------- */
 const clampSize = v => Math.min(12, Math.max(2, Math.round((+v || 4) * 10) / 10))
 let sizeTimer
 function setSize(W, L, record = true) {
  if (record) { clearTimeout(sizeTimer); if (!sizeTimer) remember(); sizeTimer = setTimeout(() => sizeTimer = null, 600) }
  state.W = clampSize(W); state.L = clampSize(L)
  buildRoom()
  for (const it of state.items) { clampItem(it); it.mesh.position.set(it.x, it.mesh.position.y, it.z) }
  fitCamera()
  changed()
 }

 /* ---------- camera ---------- */
 const view = { yaw: 0.65, pitch: 0.82, zoom: 1 }
 let dist = 10
 const corner = new THREE.Vector3()
 let frame = { x: 0, y: 0 }
 function fitCamera() {
  // Find the distance at which the whole room (walls and size labels included) fits the free part of the stage,
  // then shift the picture so the room sits in the middle of that free area (not under the pills and buttons).
  const { W, L } = state, pts = []
  for (const x of [-W / 2 - 0.15, W / 2 + 0.15]) for (const z of [-L / 2 - 0.15, L / 2 + 0.15]) pts.push([x, -0.1, z], [x, 2.7, z])
  pts.push([0, 0.2, L / 2 + 0.8], [W / 2 + 0.8, 0.2, 0], [0, 0.2, -L / 2 - 0.8], [-W / 2 - 0.8, 0.2, 0])
  const narrow = camera.aspect < 0.9
  const box = narrow ? { x0: -0.94, x1: 0.74, y0: -0.9, y1: 0.66 } : { x0: -0.86, x1: 0.84, y0: -0.88, y1: 0.8 }
  const saved = { ...view }
  view.yaw = 0.65; view.pitch = 0.82; view.zoom = 1
  camera.clearViewOffset()
  const bounds = () => {
   placeCamera(); camera.updateMatrixWorld()
   let x0 = 9, x1 = -9, y0 = 9, y1 = -9
   for (const p of pts) { corner.set(p[0], p[1], p[2]).project(camera); x0 = Math.min(x0, corner.x); x1 = Math.max(x1, corner.x); y0 = Math.min(y0, corner.y); y1 = Math.max(y1, corner.y) }
   return { x0, x1, y0, y1 }
  }
  let lo = 2, hi = 80
  for (let i = 0; i < 24; i++) {
   dist = (lo + hi) / 2
   const r = bounds()
   if (r.x1 - r.x0 <= box.x1 - box.x0 && r.y1 - r.y0 <= box.y1 - box.y0) hi = dist; else lo = dist
  }
  dist = hi
  const r = bounds()
  frame = { x: (r.x0 + r.x1) / 2 - (box.x0 + box.x1) / 2, y: (r.y0 + r.y1) / 2 - (box.y0 + box.y1) / 2 }
  applyFrame()
  Object.assign(view, saved)
  wake()
 }
 function applyFrame() {
  const fw = canvas.clientWidth || 1, fh = canvas.clientHeight || 1
  camera.setViewOffset(fw, fh, frame.x * fw / 2, -frame.y * fh / 2, fw, fh)
 }
 function placeCamera() {
  const d = dist / view.zoom
  camera.position.set(Math.sin(view.yaw) * Math.cos(view.pitch) * d, Math.sin(view.pitch) * d + 0.3, Math.cos(view.yaw) * Math.cos(view.pitch) * d)
  camera.lookAt(0, 0.3, 0)
  for (const wl of walls) {
   const p = wl.userData.axis === 'z' ? camera.position.z : camera.position.x
   const show = Math.sign(p) !== wl.userData.sign || view.pitch > 1.35
   wl.visible = show
  }
  const sx = Math.sign(camera.position.x) || 1, sz = Math.sign(camera.position.z) || 1
  labels.w?.position.set(0, 0.2, sz * (state.L / 2 + 0.5))
  labels.l?.position.set(sx * (state.W / 2 + 0.5), 0.2, 0)
  const s = Math.max(0.7, dist / view.zoom / 14)
  labels.w?.scale.set(0.9 * s, 0.34 * s, 1); labels.l?.scale.set(0.9 * s, 0.34 * s, 1)
 }
 function setView(kind) {
  if (kind === 'top') gsap.to(view, { pitch: 1.5, yaw: 0, duration: 0.8, ease: 'power3.inOut' })
  if (kind === '3d') gsap.to(view, { pitch: 0.82, yaw: 0.65, zoom: 1, duration: 0.8, ease: 'power3.inOut' })
  if (kind === 'in') gsap.to(view, { zoom: Math.min(2.6, view.zoom * 1.25), duration: 0.4 })
  if (kind === 'out') gsap.to(view, { zoom: Math.max(0.6, view.zoom / 1.25), duration: 0.4 })
 }

 /* ---------- pointer ---------- */
 const ray = new THREE.Raycaster(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3()
 const pointers = new Map()
 let drag = null, orbit = null, pinch = null, moved = false
 function aim(e) {
  const r = canvas.getBoundingClientRect()
  ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera)
  return ray
 }
 function pickItem(e) {
  aim(e)
  const hits = ray.intersectObjects(furniture.children, true)
  for (const h of hits) { let o = h.object; while (o && !o.userData.item) o = o.parent; if (o && state.items.includes(o.userData.item)) return o.userData.item }
  return null
 }
 canvas.addEventListener('pointerdown', e => {
  canvas.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
  moved = false
  if (pointers.size === 2) {
   drag = null; orbit = null
   const [a, b] = [...pointers.values()]
   pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), zoom: view.zoom }
   return
  }
  const it = pickItem(e)
  if (it && aim(e).ray.intersectPlane(ground, hit)) {
   select(it)
   drag = { it, dx: it.x - hit.x, dz: it.z - hit.z, start: snapshot() }
   gsap.to(it.mesh.position, { y: 0.12, duration: 0.2, ease: 'power2.out' })
   canvas.style.cursor = 'grabbing'
  } else {
   orbit = { x: e.clientX, y: e.clientY }
  }
 })
 canvas.addEventListener('pointermove', e => {
  if (!pointers.has(e.pointerId)) {
   if (e.pointerType === 'mouse') canvas.style.cursor = pickItem(e) ? 'grab' : 'default'
   return
  }
  const prev = pointers.get(e.pointerId)
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
  if (Math.hypot(e.clientX - prev.x, e.clientY - prev.y) > 0) moved = true
  if (pinch && pointers.size === 2) {
   const [a, b] = [...pointers.values()]
   view.zoom = Math.min(2.6, Math.max(0.6, pinch.zoom * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d))
   return
  }
  if (drag && aim(e).ray.intersectPlane(ground, hit)) {
   const it = drag.it
   it.x = Math.round((hit.x + drag.dx) / 0.05) * 0.05
   it.z = Math.round((hit.z + drag.dz) / 0.05) * 0.05
   clampItem(it)
   it.mesh.position.x = it.x; it.mesh.position.z = it.z
   checkClashes(); updateWarn()
  } else if (orbit) {
   view.yaw -= (e.clientX - orbit.x) * 0.008
   view.pitch = Math.min(1.5, Math.max(0.25, view.pitch + (e.clientY - orbit.y) * 0.006))
   orbit = { x: e.clientX, y: e.clientY }
  }
 })
 const end = e => {
  pointers.delete(e.pointerId)
  if (pointers.size < 2) pinch = null
  if (drag) {
   const it = drag.it
   gsap.to(it.mesh.position, { y: 0, duration: 0.5, ease: 'bounce.out' })
   if (snapshot() !== drag.start) { history.push(drag.start); changed() }
   drag = null
   canvas.style.cursor = ''
  } else if (orbit && !moved) select(null)
  orbit = null
 }
 canvas.addEventListener('pointerup', end)
 canvas.addEventListener('pointercancel', end)
 canvas.addEventListener('keydown', e => {
  if (!sel) return
  const step = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, -0.05], ArrowDown: [0, 0.05] }[e.key]
  if (step) { sel.x += step[0]; sel.z += step[1]; clampItem(sel); sel.mesh.position.set(sel.x, 0, sel.z); changed() }
  else if (e.key === 'r' || e.key === 'R') rotate(sel)
  else if (e.key === 'Delete' || e.key === 'Backspace') remove(sel)
  else return
  e.preventDefault()
 })

 /* ---------- UI ---------- */
 const $ = id => document.getElementById(id)
 function labelsUI(){
 $('catalog').innerHTML = Object.entries(CATALOG).map(([k, c]) => `<button data-add="${k}"><span class="ic">${ICON[c.icon]}</span>${tr(c.name)}${c.sell ? ' ★' : ''}<small>${Math.round(c.w * 100)}×${Math.round(c.d * 100)}</small></button>`).join('')
 $('floors').innerHTML = Object.keys(FLOORS).map(f => `<button data-f="${f}">${tr(f)}</button>`).join('')
 $('walls').innerHTML = WALLS.map((c, i) => `<button data-w="${i}" style="background:${c}" aria-label="${tr("Wall colour")} ${i + 1}"></button>`).join('')
 $('presets').innerHTML = PRESETS.map(([n, w, l]) => `<button data-w="${w}" data-l="${l}">${tr(n)} ${w}×${l}</button>`).join('')
 }
 labelsUI()
 window.addEventListener('languagechange',()=>{labelsUI();buildRoom();syncUI();select(sel);placeCamera();wake()})
 $('catalog').addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) add(b.dataset.add) })
 $('floors').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; remember(); state.floor = b.dataset.f; buildRoom(); changed() })
 $('walls').addEventListener('click', e => { const b = e.target.closest('[data-w]'); if (!b) return; remember(); state.wall = +b.dataset.w; buildRoom(); changed() })
 $('presets').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setSize(+b.dataset.w, +b.dataset.l) })
 $('roomW').addEventListener('input', e => setSize(e.target.value, state.L))
 $('roomL').addEventListener('input', e => setSize(state.W, e.target.value))
 $('roomWn').addEventListener('change', e => setSize(e.target.value, state.L))
 $('roomLn').addEventListener('change', e => setSize(state.W, e.target.value))
 $('inspColors').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b || !sel) return; recolor(sel, +b.dataset.c); select(sel) })
 $('rotate').onclick = () => rotate(sel)
 $('dupe').onclick = () => duplicate(sel)
 $('del').onclick = () => remove(sel)
 $('undo').onclick = () => { const prev = history.pop(); if (prev) { load(prev); fitCamera(); try { localStorage.setItem('ncPlanner', snapshot()) } catch {} } }
 $('clear').onclick = () => { if (!state.items.length) return; remember(); [...state.items].forEach(it => { state.items = state.items.filter(o => o !== it); gsap.to(it.mesh.scale, { x: .01, y: .01, z: .01, duration: .3, ease: 'back.in(2)', onComplete: () => disposeMesh(it.mesh) }) }); select(null); changed() }
 document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => setView(b.dataset.view))
 const planLink = () => location.origin + location.pathname + '#plan=' + btoa(snapshot())
 $('share').onclick = async () => toast(await copyText(planLink()) ? 'Plan link copied. Anyone with it sees your room.' : 'Could not copy the link.')
 $('planQuote').onclick = () => {
  const sell = state.items.filter(it => CATALOG[it.type].sell)
  if (!sell.length) return toast('Add a sofa, armchair or bed first.')
  const groups = {}
  for (const it of sell) { const key = tr(CATALOG[it.type].name) + ' (' + tr(COLORS[it.color][0]).toLowerCase() + ')'; groups[key] = (groups[key] || 0) + 1 }
  quote([tr('Hello Modern NC! Here is my room plan:'), `${tr('Room')}: ${state.W.toFixed(1)} × ${state.L.toFixed(1)} ${tr('m')}`, ...Object.entries(groups).map(([k, n]) => `- ${n} × ${k}`), tr('Plan')+': ' + planLink()].join('\n'))
 }

 /* ---------- start ---------- */
 let start = null
 const fromHash = location.hash.startsWith('#plan=') ? location.hash.slice(6) : null
 try { if (fromHash) start = atob(decodeURIComponent(fromHash)) } catch {}
 if (!start) try { start = localStorage.getItem('ncPlanner') } catch {}
 try { if (start) load(start); else throw 0 } catch {
  buildRoom()
  for (const [t, x, z, r, c] of [['rug', 0, 0.3, 0, 2], ['sofa', 0, -1.6, 0, 0], ['coffee', 0, 0.2, 0, 8], ['armchair', 1.6, 0.3, 1, 1], ['tv', 0, 2.25, 2, 9], ['plant', -1.8, -2.1, 0, 0], ['lamp', 1.75, -2.05, 0, 4]]) {
   const it = { id: uid++, type: t, x, z, rot: r, color: c }
   clampItem(it); state.items.push(it); spawnMesh(it, false)
  }
  changed()
 }
 history.length = 0
 syncUI()
 document.fonts?.ready.then(() => { buildRoom(); placeCamera(); wake() })

 let w = 0, h = 0
 function resize() {
  w = canvas.clientWidth; h = canvas.clientHeight
  if (!w || !h) return
  // Sharp on retina screens, but cap the pixel count so big or 4K screens stay smooth.
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(2600000 / (w * h))))
  renderer.setSize(w, h, false)
  camera.aspect = w / h
  camera.updateProjectionMatrix()
  fitCamera()
 }
 new ResizeObserver(resize).observe(canvas)
 resize()
 let visible = false
 new IntersectionObserver(e => { visible = e[0].isIntersecting; wake() }).observe(canvas)
 document.addEventListener('visibilitychange', () => wake())
 // Any interaction with the planner keeps it drawing (GSAP tweens included) for a moment.
 const plannerEl = document.getElementById('planner')
 for (const type of ['pointerdown', 'pointermove', 'click', 'input', 'change', 'keydown', 'touchmove']) plannerEl.addEventListener(type, () => wake(), { capture: true, passive: true })
 renderer.setAnimationLoop(time => {
  if (!visible || document.hidden) return
  const busy = time < wakeUntil || drag || orbit || pinch
  if (!busy && !sel) return
  if (busy) renderer.shadowMap.needsUpdate = true
  placeCamera()
  if (sel?.mesh) {
   const { fw, fd } = footprint(sel)
   ring.visible = true
   ring.position.set(sel.mesh.position.x, 0.03, sel.mesh.position.z)
   ring.scale.set(fw + 0.16, fd + 0.16, 1)
   ring.material.color.set(clashes.has(sel) ? '#e5383b' : '#ff7a1a')
   ring.material.opacity = 0.75 + Math.sin(time / 180) * 0.25
  } else ring.visible = false
  renderer.render(scene, camera)
 })

 // Intro: pieces bounce in when the planner first scrolls into view.
 if (!reduce) ScrollTrigger.create({ trigger: '#stage', start: 'top 75%', once: true, onEnter: () => {
  wake(2600)
  state.items.forEach((it, i) => {
   gsap.fromTo(it.mesh.scale, { x: .01, y: .01, z: .01 }, { x: 1, y: 1, z: 1, duration: .8, delay: i * .08, ease: 'elastic.out(1,.45)' })
   gsap.fromTo(it.mesh.position, { y: 1.5 }, { y: 0, duration: .7, delay: i * .08, ease: 'bounce.out' })
  })
 } })
}

