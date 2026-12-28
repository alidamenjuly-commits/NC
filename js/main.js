import { initPage, split, reduce } from './page.js'
import { initHero } from './hero.js'
import { initPlanner } from './planner.js'

const page = initPage()
page.lenis?.stop()

const bar = document.getElementById('loadBar'), count = document.getElementById('loadCount')
const shown = { p: 0 }
const showProgress = p => gsap.to(shown, { p, duration: 0.4, overwrite: true, onUpdate: () => { bar.style.transform = `scaleX(${shown.p})`; count.textContent = Math.round(shown.p * 100) } })

const heroWords = split(document.querySelector('h1.split'))
gsap.set(heroWords, { yPercent: 115 })

let hero = null
const heroReady = initHero(showProgress).then(h => (hero = h)).catch(err => {
 console.error('3D sofa failed to load', err)
 document.getElementById('sofa3d').hidden = true
 document.querySelector('.hero-fallback').hidden = false
})
const timeout = new Promise(r => setTimeout(r, 9000))

try { initPlanner() } catch (err) { console.error(err); document.getElementById('plannerError').hidden = false }

Promise.race([heroReady, timeout]).then(() => {
 showProgress(1)
 const tl = gsap.timeline({ delay: 0.45, onComplete: () => { page.lenis?.start(); ScrollTrigger.refresh() } })
 tl.to('#loader', { yPercent: -100, duration: reduce ? 0.01 : 1.1, ease: 'expo.inOut' })
  .add(() => hero?.reveal(), '-=0.5')
  .to(heroWords, { yPercent: 0, duration: 1.3, stagger: 0.09, ease: 'expo.out' }, '-=0.4')
  .from('.chapter[data-ch="0"] .eyebrow, .chapter[data-ch="0"] .lead, .scroll-cue', { opacity: 0, y: 20, duration: 1, stagger: 0.08, ease: 'power3.out' }, '<0.2')
  .from('.nav', { opacity: 0, duration: 1 }, '<')
  .set('#loader', { display: 'none' })
})
