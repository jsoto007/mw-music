import Lenis from 'lenis'

// One shared Lenis instance for the whole site. Desktop wheel and trackpad scrolling get eased;
// touch scrolling stays native (Lenis leaves it alone by default), which is what feels best on phones.
let lenis = null

export function startSmoothScroll() {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return lenis
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, autoRaf: true, anchors: true })
  return lenis
}

export function stopSmoothScroll() {
  lenis?.destroy()
  lenis = null
}

export const getLenis = () => lenis
