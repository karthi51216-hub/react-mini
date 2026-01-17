import React from 'react';
import { useCounter } from './countercontext';
import { useLanguage } from './languagecontext';

function CounterDisplay() {
  const { count } = useCounter();
  const { translations } = useLanguage();
  return <h3>{translations.counter} {count}</h3>;
}

export default CounterDisplay;