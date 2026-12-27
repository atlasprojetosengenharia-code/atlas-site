import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import App from './App'
import './index.css'

// VITE_PREVIEW=1 gera uma prévia que navega sem alterar o endereço (usada fora do domínio).
const Router = import.meta.env.VITE_PREVIEW ? MemoryRouter : BrowserRouter

createRoot(document.getElementById('root')!).render(<StrictMode><Router><App /></Router></StrictMode>)
