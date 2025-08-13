import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import PlayerContextProv from './context/PlayContext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <PlayerContextProv>
      <App />
    </PlayerContextProv>
    </BrowserRouter>
      
  </StrictMode>,
)
