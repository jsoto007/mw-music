// Build-time entry: renders a page to HTML for scripts/prerender.mjs.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { basenameOf } from './paths'

export { headTags, llmsTxt, SITE } from './seo'
export { localPath, routes } from './paths'

export const render = (lang, url) =>
  renderToString(
    <StrictMode>
      <StaticRouter basename={basenameOf(lang)} location={url}>
        <App lang={lang} />
      </StaticRouter>
    </StrictMode>,
  )
