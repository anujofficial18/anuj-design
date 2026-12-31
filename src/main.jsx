import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/tasa-orbiter/400.css'
import '@fontsource/tasa-orbiter/500.css'
import '@fontsource/tasa-orbiter/600.css'
import '@fontsource/tasa-orbiter/700.css'
import '@fontsource/tasa-orbiter/800.css'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import './index.css'
import App from './App.jsx'

const rootEl = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

const currentPath = location.pathname.replace(/\/+$/, '') || '/'
const prerenderedPath = document.documentElement.dataset.prerenderedPath

if (rootEl.hasChildNodes() && prerenderedPath === currentPath) {
  hydrateRoot(rootEl, app)
} else {
  rootEl.innerHTML = ''
  createRoot(rootEl).render(app)
}
