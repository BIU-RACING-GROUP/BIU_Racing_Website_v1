import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { legacyHref } from './routes.js'
import './index.css'
import './pages.css'

const root = document.getElementById('root')
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

const moved = legacyHref(window.location.pathname, window.location.hash)
if (moved) {
  window.location.replace(moved)
} else if (root.firstElementChild) {
  // the built pages already contain their HTML (scripts/prerender.mjs)
  ReactDOM.hydrateRoot(root, app)
} else {
  ReactDOM.createRoot(root).render(app)
}
