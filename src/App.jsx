import React from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import { useTheme } from './components/themcontext';
import { useAuth } from './components/authcontext';
import { useCounter } from './components/useCounter';
import CounterDisplay from './components/CounterDisplay';
import { useLanguage } from './components/languagecontext';
import useHover from './components/hooks.jsx/useHover';
import useMediaQuery from './components/hooks.jsx/useMediaQuery';

function App() {
  const { theme, toggleTheme } = useTheme();
  const { isLoggedIn, login, logout } = useAuth();
  const { count, increment, decrement, reset } = useCounter();
  const { language, toggleLanguage, translations } = useLanguage();
  const [hoverRef, isHovering] = useHover();
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <div className={theme}>
       <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      {isLoggedIn ? (
        <div>
          <h2>{translations.welcome}</h2>
          <p>{translations.loginMessage}</p>
          <button onClick={logout}>{translations.logout}</button>
        </div>
      ) : (
        <div>
          <h2>{translations.loginPrompt}</h2>
          <p>{translations.loginMessage}</p>
          <button onClick={login}>{translations.login}</button>
        </div>
      )} 
      <div>
        <CounterDisplay count={count} />
        <button onClick={increment}>{translations.increment}</button>
        <button onClick={decrement}>{translations.decrement || 'Decrement'}</button>
        <button onClick={reset}>{translations.reset || 'Reset'}</button>
      </div>
      <div ref={hoverRef} style={{ padding: '20px', border: '1px solid black', margin: '10px' }}>
        Hover me! Is hovering: {isHovering ? 'Yes' : 'No'}
      </div>
      <p>Is mobile: {isMobile ? 'Yes' : 'No'}</p>
       <button onClick={toggleTheme}>
        {translations.switchTheme} {theme === 'light' ? translations.dark : translations.light} {translations.theme}
      </button>
      <button onClick={toggleLanguage}>
        Switch to {language === 'en' ? 'Français' : 'English'}
      </button>
      <p className="read-the-docs">
        {translations.readDocs}
      </p>

         
     </div> 
  

 
  
  );
}

export default App;
