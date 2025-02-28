import React, { useState, useEffect } from "react";
import { themes } from "../ColorFont/themes";
import { Button, Box, Typography, Paper } from "@mui/material";
import { fonts } from "../ColorFont/color";

const ColorTheme = () => {
  const [selectedTheme, setSelectedTheme] = useState(() => {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme || "classic";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--primary-color", themes[selectedTheme].primary);
    root.style.setProperty(
      "--primary-dark-color",
      themes[selectedTheme].primary_dark
    );
    root.style.setProperty(
      "--primary-light-color",
      themes[selectedTheme].primary_light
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
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        // background: `linear-gradient(135deg, ${themes[selectedTheme].primary_light}, ${themes[selectedTheme].primary})`,
        // transition: "all 0.5s ease-in-out",
        padding: 4,
      }}
    >
      {/* Theme Selection Buttons */}
      <Box
        sx={{
          display: "flex",
          gap: 3,
          marginBottom: 5,
        }}
      >
        {[
          { theme: "classic", color: "#49A74C" },
          { theme: "modern", color: "#6495ED" },
          { theme: "retro", color: "#FF8C00" },
        ].map(({ theme, color }) => (
          <Button
            key={theme}
            variant={selectedTheme === theme ? "contained" : "outlined"}
            onClick={() => handleThemeChange(theme)}
            sx={{
              width: 60,
              height: 60,
              background: color,
              borderRadius: "50%",
              boxShadow:
                selectedTheme === theme ? "0 8px 16px rgba(0,0,0,0.3)" : "none",
              transition: "transform 0.3s, box-shadow 0.3s",
              "&:hover": {
                transform: "scale(1.1)",
              },
            }}
          />
        ))}
      </Box>

      {/* Theme Display Section */}
      <Paper
        elevation={5}
        sx={{
          width: "60%",
          padding: 4,
          borderRadius: 4,
          backgroundColor: themes[selectedTheme].background,
          color: themes[selectedTheme].text,
          transition: "all 0.3s ease-in-out",
        }}
      >
        {/* Heading */}
        <Typography
          sx={{
            color: themes[selectedTheme].primary_dark,
            fontFamily: fonts.poppins,
            marginBottom: 2,
            textAlign: "center",
            fontSize:40,
            fontWeight:600
          }}
        >
          Theme Switcher
        </Typography>

        {/* Content */}
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            marginBottom: 3,
            textAlign: "center",
            lineHeight: 1.6,
          }}
        >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus
          repudiandae deserunt corrupti tenetur hic beatae, aut nulla
          consequuntur ad dolorem eos cupiditate accusantium obcaecati
          aspernatur sed quae molestias suscipit dolore?
        </Typography>

        {/* Apply Button */}
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Button
            variant="contained"
            sx={{
              background: themes[selectedTheme].button,
              // color: themes[selectedTheme].text,
              padding: "10px 30px",
              fontSize: "1rem",
              borderRadius: "30px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              transition: "transform 0.3s, box-shadow 0.3s",
              fontFamily: fonts.poppins,
              "&:hover": {
                transform: "scale(1.05)",
                boxShadow: "0 6px 16px rgba(0,0,0,0.3)",
                fontFamily:fonts.poppins
              },
            }}
            onClick={() => {
              window.location.reload();
            }}
          >
            Apply Theme
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default ColorTheme;
