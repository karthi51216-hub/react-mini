import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => useContext(LanguageContext);

const translations = {
  en: {
    welcome: 'Welcome, User!',
    loginPrompt: 'Please Log In',
    loginMessage: 'You need to log in to access the content.',
    login: 'Login',
    logout: 'Logout',
    switchTheme: 'Switch to',
    dark: 'Dark',
    light: 'Light',
    theme: 'Theme',
    counter: 'Counter:',
    increment: 'Increment',
    readDocs: 'Click on the Vite and React logos to learn more'
  },
  fr: {
    welcome: 'Bienvenue, Utilisateur!',
    loginPrompt: 'Veuillez vous connecter',
    loginMessage: 'Vous devez vous connecter pour accéder au contenu.',
    login: 'Se connecter',
    logout: 'Se déconnecter',
    switchTheme: 'Passer à',
    dark: 'Sombre',
    light: 'Clair',
    theme: 'Thème',
    counter: 'Compteur:',
    increment: 'Incrémenter',
    readDocs: 'Cliquez sur les logos Vite et React pour en savoir plus'
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'fr' : 'en');
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, translations: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};