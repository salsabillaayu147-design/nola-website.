import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import PageRouter from './PageRouter.jsx'

// PageRouter memilih halaman berdasarkan alamat (daftar ada di routes.js)
// dan mengatur transisi antarhalaman yang halus tanpa reload.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PageRouter />
  </StrictMode>,
)