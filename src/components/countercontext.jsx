import React, { createContext, useContext, useState } from 'react';

const CounterContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useCounter = () => useContext(CounterContext);

export const CounterProvider = ({ children }) => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(prev => prev + 1);
  };

  return (
    <CounterContext.Provider value={{ count, increment }}>
      {children}
    </CounterContext.Provider>
  );
};