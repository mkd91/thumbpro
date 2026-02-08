import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
// 1. IMPORTUJEMY PROVIDER (To jest kluczowe)
import { LanguageProvider } from './context/LanguageContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 2. OWIJAMY CAŁĄ APLIKACJĘ (App) W PROVIDER */}
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </React.StrictMode>,
)