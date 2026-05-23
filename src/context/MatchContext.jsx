import React, { createContext, useState } from 'react';

export const MatchContext = createContext();

export const MatchProvider = ({ children }) => {
  const [activeMatchId, setActiveMatchId] = useState(null);

  return (
    <MatchContext.Provider value={{ activeMatchId, setActiveMatchId }}>
      {children}
    </MatchContext.Provider>
  );
};
