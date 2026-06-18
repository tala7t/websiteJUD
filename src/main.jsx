import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './css/font-awesome.min.css'
import App from './App.jsx'
import { BrowserRouter as HashRouter } from 'react-router-dom'
import { DataProvider } from './website/context/StateData.jsx'
import { APIProvider } from './website/context/API.jsx'
import './website/components/Translation/i18n.jsx'
import { HelmetProvider } from 'react-helmet-async'; // استيراد المزود
import 'react-chatbot-kit/build/main.css';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
        <DataProvider>
        <APIProvider>
          <HelmetProvider>
    <App />
    </HelmetProvider>
    </APIProvider>
    
    </DataProvider>
    </HashRouter>

  </StrictMode>,
)
