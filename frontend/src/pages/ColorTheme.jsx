import React, { useState, useEffect } from "react";
import { themes } from "../ColorFont/themes";

const ColorTheme = () => {
  const [selectedTheme, setSelectedTheme] = useState(() => {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme || "classic";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty(
      "--primary-color",
      themes[selectedTheme].sidebar_primary
    );
    root.style.setProperty(
      "--primary-dark-color",
      themes[selectedTheme].sidebar_primary_dark
    );
    root.style.setProperty(
      "--primary-light-color",
      themes[selectedTheme].sidebar_primary_light
    );
  }, [selectedTheme]);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme) {
      const root = document.documentElement;
      root.style.setProperty("--primary-color", themes[storedTheme].primary);
      root.style.setProperty(
        "--primary-dark-color",
        themes[storedTheme].primary_dark
      );
      root.style.setProperty(
        "--primary-light-color",
        themes[storedTheme].primary_light
      );
    }
  }, []);

  const handleThemeChange = (theme) => {
    setSelectedTheme(theme);
    localStorage.setItem("theme", theme);
  };

  return (
    <div>
      <button onClick={() => handleThemeChange("classic")}>classic</button>
      <button onClick={() => handleThemeChange("modern")}>modern</button>
      <button onClick={() => handleThemeChange("retro")}>retro</button>
      <div
        style={{
          backgroundColor: themes[selectedTheme].background,
          color: themes[selectedTheme].text,
          padding: "20px",
        }}
      >
        <h1 style={{ color: themes[selectedTheme].primary }}>theme switch</h1>
        <p style={{ color: themes[selectedTheme].text }}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus
          repudiandae deserunt corrupti tenetur hic beatae, aut nulla
          consequuntur ad dolorem eos cupiditate accusantium obcaecati
          aspernatur sed quae molestias suscipit dolore?
        </p>
        <button
          style={{
            backgroundColor: themes[selectedTheme].button,
            color: themes[selectedTheme].text,
          }}
          onClick={() => {
            window.location.reload();
          }}
        >
          apply theme
        </button>
      </div>
    </div>
  );
};

export default ColorTheme;
