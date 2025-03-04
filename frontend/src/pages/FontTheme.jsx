import React, { useState, useEffect } from "react";
import { fontThemes } from "../ColorFont/fontTheme";
import { Box, Typography, Paper, Button } from "@mui/material";
import { fonts } from "../ColorFont/color";

const FontTheme = () => {
  const [selectedFontTheme, setSelectedFontTheme] = useState(() => {
    const storedTheme = localStorage.getItem("fontTheme");
    return storedTheme && fontThemes[storedTheme] ? storedTheme : "classic";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--primary-font", fontThemes[selectedFontTheme].poppins);
    // root.style.setProperty("--secondary-font", fontThemes[selectedFontTheme].secondary);
    // root.style.setProperty("--heading-font", fontThemes[selectedFontTheme].heading);
  }, [selectedFontTheme]);

  const handleFontThemeChange = (theme) => {
    setSelectedFontTheme(theme);
    localStorage.setItem("fontTheme", theme);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", padding: 4 }}>
      <Typography sx={{ fontFamily: fonts.heading, fontSize: 30, fontWeight: 600 }}>Font Switcher</Typography>
      <Box sx={{ display: "flex", gap: 2, marginTop: 2 }}>
        {Object.keys(fontThemes).map((theme) => (
          <Paper
            key={theme}
            elevation={3}
            onClick={() => handleFontThemeChange(theme)}
            sx={{
              padding: 2,
              borderRadius: 3,
              cursor: "pointer",
              border: selectedFontTheme === theme ? "2px solid black" : "none",
              textAlign: "center",
            }}
          >
            <Typography sx={{ fontFamily: fontThemes[theme].heading, fontSize: 20 }}>{theme}</Typography>
          </Paper>
        ))}
      </Box>
      <Button
        variant="contained"
        sx={{ marginTop: 3, fontFamily: fonts.poppins }}
        onClick={() => window.location.reload()}
      >
        Apply Font Theme
      </Button>
    </Box>
  );
};

export default FontTheme;