import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CssBaseline } from '@mui/material'
import './index.css'
import Login from './pages/Login'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CssBaseline />
    <Login />
  </StrictMode>,
)
