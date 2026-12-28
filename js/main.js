import { initPage, split, reduce } from './page.js'
import { initPlanner } from './planner.js'
import { initI18n } from './i18n.js'

const page = initPage()
page.lenis?.stop()

/* loader: quick bar fill then reveal */
const bar = document.getElementById('loadBar')
const shown = { p: 0 }

gsap.to(shown, { p: 1, duration: 0.6, ease: 'power2.out', onUpdate: () => { bar.style.transform = `scaleX(${shown.p})` } })

/* hero h1 word reveal */
const h1 = document.querySelector('h1.split')
const heroWords = h1 ? split(h1) : []
if (heroWords.length) gsap.set(heroWords, { yPercent: 115 })

/* planner init */
try { initPlanner() } catch (err) { console.error(err); document.getElementById('plannerError').hidden = false }

/* i18n */
initI18n()

/* entrance after loader bar fills */
setTimeout(() => {
 const tl = gsap.timeline({ onComplete: () => { page.lenis?.start(); ScrollTrigger.refresh() } })
 tl.to('#loader', { yPercent: -100, duration: reduce ? 0.01 : 1.1, ease: 'expo.inOut' })
  .to(heroWords, { yPercent: 0, duration: 1.3, stagger: 0.09, ease: 'expo.out' }, '-=0.4')
  .from('.hero-content .eyebrow, .hero-content .lead, .hero-content .btn, .scroll-cue', { opacity: 0, y: 20, duration: 1, stagger: 0.08, ease: 'power3.out' }, '<0.2')
  .from('.nav', { opacity: 0, duration: 1 }, '<')
  .set('#loader', { display: 'none' })
}, 700)
