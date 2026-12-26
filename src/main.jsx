import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { basenameOf, langOf } from './paths'
import { startSmoothScroll, stopSmoothScroll } from './smoothScroll'

// Smooth, eased scrolling site-wide (off for reduced-motion users). Started before the first render
// so components can subscribe to it as they mount.
startSmoothScroll()
if (import.meta.hot) import.meta.hot.dispose(stopSmoothScroll)

const url = window.location.pathname.replace(/(.)\/$/, '$1')
const lang = langOf(url)
const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter basename={basenameOf(lang)}>
      <App lang={lang} />
    </BrowserRouter>
  </StrictMode>
)

// Built pages arrive as finished HTML and React attaches to it. In dev, and on the 404 page
// (one file for every unknown address), there's nothing matching to attach to, so render from scratch.
if (root.dataset.page === url) hydrateRoot(root, app)
else {
  root.replaceChildren()
  createRoot(root).render(app)
}
