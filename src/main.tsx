import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import "nprogress/nprogress.css";
import './index.css'
import App from './App'
import { AuthProvider } from "./features/auth";
import Footer from "./shared/components/Footer";
import Navbar from "./shared/components/Navbar";
import RouteProgress from "./shared/components/RouteProgress";
import { StoreProvider } from "./store";


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <StoreProvider>
          <RouteProgress />
          <div className="appShell">
            <Navbar />
            <div className="appMain">
              <App />
            </div>
            <Footer />
          </div>
          <Toaster position="bottom-right" />
        </StoreProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
