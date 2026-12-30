import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import './index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The built page already contains the content, so React attaches to it.
// The development server starts with an empty page, so React draws it.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
