import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import FeaturesPage from './pages/FeaturesPage.jsx'

// Pemilih halaman sederhana (tanpa library router):
//   /fitur  -> halaman Fitur
//   lainnya -> halaman Beranda (App.jsx, tidak diubah)
const path = window.location.pathname.replace(/\/+$/, '').toLowerCase()
const Page = path === '/fitur' ? FeaturesPage : App

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
