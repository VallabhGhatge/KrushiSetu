// src/context/ThemeProvider.jsx

import React, { useState, createContext, useContext } from "react";
import { themes } from "./ColorFont/themes";

const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [selectedTheme, setSelectedTheme] = useState("classic");

  const handleThemeChange = (theme) => {
    setSelectedTheme(theme);
  };

  const currentTheme = themes[selectedTheme];

  return (
    <ThemeContext.Provider value={{ currentTheme, handleThemeChange }}>
      {children}
    </ThemeContext.Provider>
  );
};

export { ThemeProvider, ThemeContext };
