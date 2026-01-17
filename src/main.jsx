import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './components/themcontext';
import { AuthProvider } from './components/authcontext';
import { CounterProvider } from './components/countercontext';
import { LanguageProvider } from './components/languagecontext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <CounterProvider>
          <LanguageProvider>
            <App />
          </LanguageProvider>
        </CounterProvider>
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>,
)
