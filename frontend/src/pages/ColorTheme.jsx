import React, { useState, useEffect } from "react";
import { themes } from "../ColorFont/themes";
import { Button, Box, Typography, Paper } from "@mui/material";
import { colors, fonts, size } from "../ColorFont/color";

const ColorTheme = () => {
  const [selectedTheme, setSelectedTheme] = useState(() => {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme && themes[storedTheme] ? storedTheme : "classic"; // Ensure valid theme
  })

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
    if (storedTheme && themes[storedTheme]) {
      const root = document.documentElement;
      root.style.setProperty("--primary-color", themes[storedTheme].primary);
      root.style.setProperty("--primary-dark-color", themes[storedTheme].primary_dark);
      root.style.setProperty("--primary-light-color", themes[storedTheme].primary_light);
    } else {
      setSelectedTheme("classic"); // Reset to default theme if invalid
    }
  }, []);

  const handleThemeChange = (theme) => {
    setSelectedTheme(theme);
    localStorage.setItem("theme", theme);
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "14px",
      }}
    >
      {/* Heading */}
      <Typography
        sx={{
          color: themes[selectedTheme].primary_dark,
          fontFamily: fonts.poppins,
          marginBottom: 2,
          textAlign: "center",
          fontSize: 40,
          fontWeight: 600,
        }}
      >
        Theme Switcher
      </Typography>
      {/* Theme Selection Buttons */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          gap: 2,
          marginBottom: 4,
        }}
      >
        {[
          {
            theme: "classic",
            colorSet: ["#49A74C", "#AEDC81", "#EBFFD7", "#868889", "#fcfafa"],
          },
          {
            theme: "modern",
            colorSet: ["#4682B4", "#6495ED", "#87CEFA", "#868889", "#fcfafa"],
          },
          {
            theme: "tangerine",
            colorSet: ["#FF8C00", "#FFA07A", "#FFC080", "#868889", "#fcfafa"],
          },
          {
            theme: "bubblegum",
            colorSet: ["#814b56", "#b27883", "#e5a7b2", "#868889", "#fcfafa"],
          },
          {
            theme: "woodland",
            colorSet: ["#726e18", "#a39c46", "#d6cd74", "#868889", "#fcfafa"],
          },
        ].map(({ theme, colorSet }) => (
          <Box
            key={theme}
            sx={{
              position: "relative",
            }}
          >
            <Paper
              elevation={5}
              onClick={() => handleThemeChange(theme)} // Click event moved to Paper
              sx={{
                padding: 2,
                borderRadius: 5,
                textAlign: "center",
                minWidth: 200,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                cursor: "pointer",
                transition: "transform 0.3s, box-shadow 0.3s",
                border: selectedTheme === theme ? "3px solid #333" : "none", // Highlight selection
                boxShadow:
                  selectedTheme === theme
                    ? "0 10px 20px rgba(0,0,0,0.4)"
                    : "0 4px 8px rgba(0,0,0,0.2)",
                "&:hover": {
                  transform: "scale(1.05)",
                },
                position: "relative", // Required for arrow positioning
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: 600,
                  textAlign: "center",
                  marginBottom: 3,
                  fontSize: size.subtitle,
                }}
              >
                {theme.charAt(0).toUpperCase() + theme.slice(1)}
              </Typography>

              {/* Color Swatches */}
              <Box
                sx={{
                  position: "relative",
                  height: 30, // Adjust height as needed
                  width: (colorSet.length - 1) * 15 + 30, // Dynamic width based on colors
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {colorSet.map((color, index) => (
                  <Box
                    key={index}
                    sx={{
                      width: 40, // Circle size
                      height: 40,
                      background: color,
                      borderRadius: "50%",
                      position: "absolute",
                      left: `${index * 23}px`, // Overlapping effect
                      transform: "translateX(-50%)", // Centers them properly
                      zIndex: colorSet.length - index, // Ensures rightmost is on top
                      pointerEvents: "none",
                      border: "1px solid gray", // Adds contrast
                      boxShadow: "0 2px 4px rgba(0, 0, 0, 0.3)", // Adds depth
                    }}
                  />
                ))}
              </Box>
            </Paper>

            {/* Bottom Arrow Indicator */}
            {selectedTheme === theme && (
              <Box
                sx={{
                  position: "absolute",
                  bottom: -15, // Adjusts position below the Paper
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 0,
                  height: 0,
                  borderLeft: "10px solid transparent",
                  borderRight: "10px solid transparent",
                  borderTop: "12px solid #333", // Matches border color
                  zIndex: 2,
                }}
              />
            )}
          </Box>
        ))}
      </Box>

      {/* Theme Display Section */}
      <Paper
        elevation={5}
        sx={{
          width: "100%",
          padding: 4,
          borderRadius: 4,
          backgroundColor: themes[selectedTheme].background3,
          color: themes[selectedTheme].text,
          transition: "all 0.3s ease-in-out",
          boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)", // Added shadow
          textAlign: "center", // Center align content
        }}
      >
        {/* Title */}
        <Typography
          sx={{
            color: themes[selectedTheme].primary_dark,
            fontFamily: fonts.poppins,
            marginBottom: 3,
            fontSize: "1.8rem", // Increased font size
            fontWeight: 600,
          }}
        >
          Apply Custom Theme
        </Typography>

        {/* Content */}
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            marginBottom: 4, // Increased margin
            lineHeight: 1.6,
            color:colors.text
          }}
        >
          "Customize your experience with a fresh theme. Simply apply the theme
          to see the changes. Choose from a variety of carefully crafted themes
          to match your style and mood. Whether you prefer a classic look, a
          modern touch, or something bold and vibrant, there's a theme for
          everyone. Experiment with different colors and find the perfect match
          for your workspace or browsing experience." Let me know if you want
          any tweaks! 🚀🎨
        </Typography>

        {/* Apply Button */}
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Button
            variant="contained"
            sx={{
              background: themes[selectedTheme].button,
              padding: "10px 30px",
              fontSize: "1rem",
              borderRadius: "30px",
              boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.15)", // Added shadow
              transition: "transform 0.3s, box-shadow 0.3s",
              fontFamily: fonts.poppins,
              "&:hover": {
                transform: "scale(1.05)",
                boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)", // Increased shadow on hover
                fontFamily: fonts.poppins,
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
