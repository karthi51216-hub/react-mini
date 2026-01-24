import React from 'react';
import { useLanguage } from './languagecontext';

function CounterDisplay({ count }) {
  const { translations } = useLanguage();
  return <h3>{translations.counter} {count}</h3>;
}

export default CounterDisplay;