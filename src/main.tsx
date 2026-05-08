import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from "react-hot-toast";
import './index.css'
import App from './App'
import { AuthProvider } from "./features/auth";
import { StoreProvider } from "./store/StoreContext";


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <StoreProvider>
        <App />
        <Toaster position="bottom-right" />
      </StoreProvider>
    </AuthProvider>
  </StrictMode>,
)
