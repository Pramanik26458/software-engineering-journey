import React, { createContext } from 'react';

export const StoryContextData = createContext();

const StoryContext = (props) => {
  const Sdata = "this is the Story context Data";

  return (
    <StoryContextData.Provider value={Sdata}>
      {props.children}
    </StoryContextData.Provider>
  );
};

export default StoryContext;