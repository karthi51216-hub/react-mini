import React from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import { useTheme } from './components/themcontext';
import { useAuth } from './components/authcontext';
import { useCounter } from './components/countercontext';
import CounterDisplay from './components/CounterDisplay';
import { useLanguage } from './components/languagecontext';

function App() {
  const { theme, toggleTheme } = useTheme();
  const { isLoggedIn, login, logout } = useAuth();
  const { count, increment } = useCounter();
  const { language, toggleLanguage, translations } = useLanguage();
  const [activeTask, setActiveTask] = React.useState(null);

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
        <CounterDisplay />
        <button onClick={increment}>{translations.increment}</button>
      </div>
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
