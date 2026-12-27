import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { PAGES, pageHref } from './routes.js'
export { headTags, meta, sitemap } from './seo.js'

export function render(page) {
  return renderToString(
    <React.StrictMode>
      <App initialPage={page} />
    </React.StrictMode>,
  )
}
