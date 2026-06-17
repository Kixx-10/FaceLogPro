import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { UserContextProvider } from './context/UserContext.jsx'  
import Route from './routing/Route.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserContextProvider>
     <Route/>
    </UserContextProvider>
  </StrictMode>
)