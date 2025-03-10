import React, { useState, useEffect } from "react";
import { themes } from "../ColorFont/themes";
import { Box, Typography, Paper } from "@mui/material";
import { colors, fonts, size } from "../ColorFont/color";
import { url } from "../ConstUrl/Url";

const ColorTheme = ({ userId }) => {
  // const userId = "67bc629b627bb3fdecd6b04c";
  // const isUserID = "6799b8b2c3740257e178111a";
  const [selectedTheme, setSelectedTheme] = useState(() => {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme && themes[storedTheme] ? storedTheme : "classic";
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
    console.log("stored theme", themes[storedTheme]?.primary_dark);
    console.log("user id for test", userId);

    if (storedTheme && themes[storedTheme]) {
      const root = document.documentElement;
      root?.style.setProperty("--primary-color", themes[storedTheme].primary);
      root?.style.setProperty(
        "--primary-dark-color",
        themes[storedTheme].primary_dark
      );
      root?.style.setProperty(
        "--primary-light-color",
        themes[storedTheme].primary_light
      );
    } else {
      setSelectedTheme("classic"); // Reset to default theme if invalid
    }
  }, []);

  const handleThemeChange = (theme) => {
    setSelectedTheme(theme);
    localStorage.setItem("theme", theme);
    console.log("userId");

    fetch(`${url}/api/users/${userId}/theme`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ theme }),
    })
      .then((response) => response.json())
      .then((data) => console.log("Theme updated", userId))
      .catch((error) => console.error("Error updating theme", error));
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        padding: "14px",
      }}
    >
      <Box>
        {/* Heading */}
        <Typography
          sx={{
            color: colors.primary_dark,
            fontFamily: fonts.poppins,
            marginBottom: 5,
            fontSize: size.title,
            fontWeight: 600,
          }}
        >
          Theme Switcher
        </Typography>
      </Box>

      {/* Theme Selection Buttons */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          gap: 4,
          marginBottom: 5,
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
          <Box key={theme}>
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
    </Box>
  );
};

export default ColorTheme;
