import {tr,ar,localPiece,refresh} from './arabic.js'
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

const MODEL = 'models/sofa.glb'
const MODEL_BYTES = 3149844

export async function initHero(onProgress) {
 const canvas = document.getElementById('sofa3d')
 const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
 renderer.toneMapping = THREE.ACESFilmicToneMapping
 renderer.toneMappingExposure = 1.1
 renderer.shadowMap.enabled = true
 // The hero only renders when the sofa turns or changes colour, so real shadows cost nothing at rest.
 renderer.shadowMap.type = THREE.PCFSoftShadowMap

 const scene = new THREE.Scene()
 const pmrem = new THREE.PMREMGenerator(renderer)
 scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
 scene.environmentIntensity = 0.56;pmrem.dispose()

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
 floor.visible = false
 scene.add(floor)
 // Invisible ground that only shows the sofa's real shadow.
 const catcher = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: 0.34 }))
 catcher.rotation.x = -Math.PI / 2
 catcher.receiveShadow = true
 scene.add(catcher)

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
 sofa.add(blob);blob.scale.set(size.x * 1.25, size.z * 1.6, 1)
 key.target.position.set(0, 0.3, 0)

 const fabric=[]
 model.traverse(o=>{if(o.isMesh && /fabric/i.test(o.material.name)){o.material=o.material.clone();fabric.push(o.material)}})
 const colors={Beige:'#dcbf97',Greige:'#b2a698',Gray:'#83858a',Black:'#222224',White:'#faf8f3'}
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 const swatches=document.querySelector('#swatches')
 let angle=reduce?-.36:-.95,goal=-.36,visible=true,frame=0,previous=0,drag=null
 const shade=new THREE.Color(),target=new THREE.Color()
 function request(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(draw)}
 function draw(time){
  frame=0
  if(!visible||document.hidden)return
  const dt=Math.min(50,time-previous);previous=time
  const k=reduce||drag?1:1-Math.exp(-dt/105)
  angle+=(goal-angle)*k
  shade.lerp(target,k)
  const moving=Math.abs(angle-goal)>.001||Math.abs(shade.r-target.r)+Math.abs(shade.g-target.g)+Math.abs(shade.b-target.b)>.002
  if(!moving){angle=goal;shade.copy(target)}
  for(const m of fabric){m.color.copy(shade);if(m.sheenColor)m.sheenColor.copy(shade).multiplyScalar(.25)}
  sofa.rotation.y=angle
  renderer.render(scene,camera)
  if(!canvas.parentElement.classList.contains('ready')) canvas.parentElement.classList.add('ready')
  if(moving)request()
 }
 function choose(name){
  target.set(colors[name]).multiplyScalar(.54)
  for(const el of swatches.children)el.setAttribute('aria-pressed',el.dataset.original===name)
  request()
 }
 for(const [name,color] of Object.entries(colors)){
  const btn=document.createElement('button');btn.dataset.original=name;btn.textContent=tr(name);btn.style.setProperty('--c',color);btn.onclick=()=>choose(name);swatches.append(btn)
 }
 choose('Beige');shade.copy(target)
 function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return
  renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(2600000/(w*h))))
  renderer.setSize(w,h,false);camera.aspect=w/h
  const distance=Math.max(Math.hypot(size.x,size.z)*.56/camera.aspect,size.y*.78+size.z*.18)/Math.tan(Math.PI/12)+size.z*.32
  camera.zoom=w<560?1.12:1.04;camera.position.set(0,size.y*.49+distance*.22,distance);camera.lookAt(0,size.y*.49,0);camera.updateProjectionMatrix();request()
 }
 new ResizeObserver(resize).observe(canvas);resize()
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;request()}).observe(canvas)
 document.addEventListener('visibilitychange',request)
 canvas.onpointerdown=e=>{drag={x:e.clientX,a:angle};canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(drag){goal=drag.a+(e.clientX-drag.x)*.009;request()}}
 canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>{drag=null}
 function turn(n){goal+=n;request()}
 canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowLeft'?-.5:.5)}}
 document.querySelector('#prev').onclick=()=>turn(-.65)
 document.querySelector('#next').onclick=()=>turn(.65)
 document.querySelector('#reset').onclick=()=>{goal=-.36+Math.round((angle+.36)/(2*Math.PI))*2*Math.PI;request()}
 swatches.hidden=false;document.querySelector('.turn').hidden=false
}

