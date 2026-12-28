import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

const MODEL = 'models/sofa.glb'
const MODEL_BYTES = 3149844
const SWATCH_COLORS = { champagne: '#d9c29b', navy: '#2b3757', gray: '#8f8d8b', black: '#232120', 'pale pink': '#e6bdb6' }

// Camera stops for each scroll chapter: camera position, look-at target, sofa turn, sideways shift of the picture.
const STOPS = [
 { px: 3.0, py: 1.35, pz: 4.3, tx: 0, ty: 0.42, tz: 0, rot: -0.35, shift: -0.16 },
 { px: 1.9, py: 1.1, pz: 2.2, tx: 0.35, ty: 0.45, tz: 0, rot: 0.3, shift: 0.22 },
 { px: -1.45, py: 0.32, pz: 1.55, tx: -0.72, ty: 0.16, tz: 0.15, rot: -0.15, shift: -0.15 },
 { px: 0, py: 1.05, pz: 4.8, tx: 0, ty: 0.36, tz: 0, rot: 0, shift: 0 },
]

export async function initHero(onProgress) {
 const canvas = document.getElementById('sofa3d')
 const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
 renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
 renderer.toneMapping = THREE.ACESFilmicToneMapping
 renderer.toneMappingExposure = 1.1
 renderer.shadowMap.enabled = true
 renderer.shadowMap.type = THREE.PCFSoftShadowMap

 const scene = new THREE.Scene()
 const pmrem = new THREE.PMREMGenerator(renderer)
 scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
 scene.environmentIntensity = 0.7

 const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 60)

 const key = new THREE.SpotLight('#ffe7c4', 38, 14, 0.6, 0.65, 1.6)
 key.position.set(2.2, 4.6, 3.2)
 key.castShadow = true
 key.shadow.mapSize.set(2048, 2048)
 key.shadow.bias = -0.0002
 key.shadow.normalBias = 0.02
 key.shadow.radius = 6
 scene.add(key, key.target)
 const rim = new THREE.DirectionalLight('#c9d6ff', 0.9)
 rim.position.set(-3, 2.5, -3.5)
 scene.add(rim)

 // Floor that fades into the background and catches the shadow.
 const fade = document.createElement('canvas')
 fade.width = fade.height = 256
 const g = fade.getContext('2d')
 const grad = g.createRadialGradient(128, 128, 10, 128, 128, 128)
 grad.addColorStop(0, '#fff'); grad.addColorStop(0.55, '#888'); grad.addColorStop(1, '#000')
 g.fillStyle = grad; g.fillRect(0, 0, 256, 256)
 const floor = new THREE.Mesh(
  new THREE.CircleGeometry(4.5, 64),
  new THREE.MeshStandardMaterial({ color: '#3a3026', roughness: 0.85, metalness: 0, alphaMap: new THREE.CanvasTexture(fade), transparent: true, depthWrite: false })
 )
 floor.rotation.x = -Math.PI / 2
 floor.receiveShadow = true
 scene.add(floor)

 // Soft contact shadow right under the sofa.
 const blobC = document.createElement('canvas')
 blobC.width = blobC.height = 128
 const b = blobC.getContext('2d')
 const bg = b.createRadialGradient(64, 64, 4, 64, 64, 64)
 bg.addColorStop(0, 'rgba(0,0,0,.75)'); bg.addColorStop(1, 'rgba(0,0,0,0)')
 b.fillStyle = bg; b.fillRect(0, 0, 128, 128)
 const blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(blobC), transparent: true, depthWrite: false }))
 blob.rotation.x = -Math.PI / 2
 blob.position.y = 0.002
 scene.add(blob)

 // Load the real sofa model.
 const gltf = await new GLTFLoader().loadAsync(MODEL, e => onProgress?.(Math.min(1, e.loaded / (e.lengthComputable ? e.total : MODEL_BYTES))))
 const model = gltf.scene
 model.traverse(o => { if (o.isLight) o.visible = false; if (o.isMesh) { o.castShadow = true; o.receiveShadow = true } })
 const box = new THREE.Box3().setFromObject(model)
 const size = box.getSize(new THREE.Vector3())
 const center = box.getCenter(new THREE.Vector3())
 model.position.set(-center.x, -box.min.y, -center.z)
 const sofa = new THREE.Group()
 sofa.add(model)
 scene.add(sofa)
 blob.scale.set(size.x * 1.25, size.z * 1.6, 1)
 key.target.position.set(0, 0.3, 0)

 // Colour variants stored inside the model (KHR_materials_variants).
 const json = gltf.parser.json
 const variants = (json.extensions?.KHR_materials_variants?.variants || []).map(v => v.name)
 const fabric = []
 model.traverse(o => {
  if (!o.isMesh) return
  const a = gltf.parser.associations.get(o)
  if (!a || a.meshes === undefined) return
  const map = json.meshes[a.meshes].primitives[a.primitives ?? 0]?.extensions?.KHR_materials_variants?.mappings
  if (map) fabric.push({ mesh: o, map })
 })
 async function setVariant(i) {
  await Promise.all(fabric.map(async ({ mesh, map }) => {
   const m = map.find(m => m.variants.includes(i))
   if (m) mesh.material = await gltf.parser.getDependency('material', m.material)
  }))
 }
 await setVariant(0)
 const swatches = document.getElementById('swatches')
 swatches.innerHTML = variants.map((name, i) => `<button class="swatch" role="radio" aria-checked="${i === 0}" data-i="${i}"><i style="background:${SWATCH_COLORS[name.toLowerCase()] || '#999'}"></i>${name}</button>`).join('')
 swatches.querySelectorAll('.swatch').forEach(btn => btn.addEventListener('click', async () => {
  swatches.querySelectorAll('.swatch').forEach(s => s.setAttribute('aria-checked', s === btn))
  await setVariant(+btn.dataset.i)
  gsap.fromTo(sofa.scale, { x: 1, y: 1, z: 1 }, { keyframes: [{ y: 0.96, x: 1.02, z: 1.02, duration: 0.12 }, { y: 1, x: 1, z: 1, duration: 0.6, ease: 'elastic.out(1,.4)' }] })
 }))

 // Camera state animated by scroll.
 const cam = { ...STOPS[0] }
 let spin = 0, spinVel = 0, dragging = false, lastX = 0, intro = { k: 0 }
 canvas.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') return; dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId) })
 canvas.addEventListener('pointermove', e => { if (!dragging) return; spinVel = (e.clientX - lastX) * 0.008; spin += spinVel; lastX = e.clientX })
 canvas.addEventListener('pointerup', () => dragging = false)
 // Touch: horizontal swipe turns, vertical swipe still scrolls the page.
 let tStart = null
 canvas.addEventListener('touchstart', e => { tStart = { x: e.touches[0].clientX, y: e.touches[0].clientY, lock: null } }, { passive: true })
 canvas.addEventListener('touchmove', e => {
  if (!tStart) return
  const t = e.touches[0], dx = t.clientX - tStart.x, dy = t.clientY - tStart.y
  if (tStart.lock === null && Math.hypot(dx, dy) > 8) tStart.lock = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
  if (tStart.lock === 'x') { spinVel = dx * 0.008; spin += spinVel; tStart.x = t.clientX; tStart.y = t.clientY }
 }, { passive: true })
 canvas.addEventListener('touchend', () => tStart = null)

 let w = 0, h = 0
 function resize() {
  w = canvas.clientWidth; h = canvas.clientHeight
  renderer.setSize(w, h, false)
  camera.aspect = w / h
  camera.updateProjectionMatrix()
 }
 new ResizeObserver(resize).observe(canvas)
 resize()

 let visible = true
 new IntersectionObserver(e => visible = e[0].isIntersecting).observe(canvas)
 const target = new THREE.Vector3(), pos = new THREE.Vector3()
 const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
 renderer.setAnimationLoop(time => {
  if (!visible) return
  const t = time / 1000
  if (!dragging) { spinVel *= 0.94; spin += spinVel; spin *= 0.985 }
  const narrow = camera.aspect < 1
  const scale = narrow ? Math.min(2.5, 1.05 / camera.aspect) : 1
  target.set(cam.tx, cam.ty, cam.tz)
  pos.set(cam.px, cam.py, cam.pz).sub(target).multiplyScalar(scale * (1 + (1 - intro.k) * 0.6)).add(target)
  if (!reduce) pos.y += Math.sin(t * 0.6) * 0.03
  camera.position.copy(pos)
  camera.lookAt(narrow ? target.clone().add(new THREE.Vector3(0, -0.12, 0)) : target)
  const s = narrow ? 0 : cam.shift
  if (s) camera.setViewOffset(w, h, s * w, 0, w, h); else camera.clearViewOffset()
  sofa.rotation.y = cam.rot + spin + (1 - intro.k) * -0.9
  sofa.position.y = (1 - intro.k) * 0.25
  renderer.render(scene, camera)
 })

 // Scroll-driven timeline across the hero.
 const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: 1.2 } })
 const ch = i => document.querySelector(`.chapter[data-ch="${i}"]`)
 tl.to(cam, { ...STOPS[1], duration: 1 }, 0)
  .to(cam, { ...STOPS[2], duration: 1 }, 1)
  .to(cam, { ...STOPS[3], duration: 1 }, 2)
  .to(ch(0), { autoAlpha: 0, y: -60, duration: 0.3, ease: 'power1.in' }, 0.05)
  .to('#scrollCue', { autoAlpha: 0, duration: 0.2 }, 0)
  .fromTo(ch(1), { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 0.6)
  .to(ch(1), { autoAlpha: 0, y: -60, duration: 0.3, ease: 'power1.in' }, 1.3)
  .fromTo(ch(2), { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 1.6)
  .to(ch(2), { autoAlpha: 0, y: -60, duration: 0.3, ease: 'power1.in' }, 2.3)
  .fromTo(ch(3), { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 2.6)
  .to({}, { duration: 0.5 }, 3)

 return {
  reveal() {
   gsap.to(canvas, { opacity: 1, duration: 1.2, ease: 'power2.out' })
   gsap.to(intro, { k: 1, duration: 2.2, ease: 'expo.out' })
  }
 }
}
