import { Button, Divider } from "@mui/material";
import React, { useState, useEffect } from "react";
import { themes } from "../ColorFont/themes";
import { Box, Typography, Paper } from "@mui/material";
import { colors, fonts, size } from "../ColorFont/color";
import { url } from "../ConstUrl/Url";
import { fontThemes } from "../ColorFont/fontTheme";

const Settings = ({ isUserID, userData }) => {
  const colorThemeArray = [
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
  ];

  const userId = isUserID;
  console.log("User ID:", userId);

  // Temporary state for selected theme and font theme
  const [tempSelectedTheme, setTempSelectedTheme] = useState(() => {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme && themes[storedTheme] ? storedTheme : "classic";
  });

  const [tempSelectedFontTheme, setTempSelectedFontTheme] = useState(() => {
    const storedFontTheme = localStorage.getItem("fontTheme");
    return storedFontTheme && fontThemes[storedFontTheme]
      ? storedFontTheme
      : "classic";
  });

  // Get the primary color for the selected theme
  const getPrimaryColor = () => {
    const selectedThemeData = colorThemeArray.find(
      (theme) => theme.theme === tempSelectedTheme
    );
    return selectedThemeData ? selectedThemeData.colorSet[0] : "#49A74C"; // Default to classic theme's primary color
  };

  // Apply changes on button click
  const handleApplyChanges = () => {
    // Save theme and font theme to localStorage
    localStorage.setItem("theme", tempSelectedTheme);
    localStorage.setItem("fontTheme", tempSelectedFontTheme);

    // Update the UI with the new theme and font theme
    const root = document.documentElement;
    root.style.setProperty("--primary-color", themes[tempSelectedTheme].primary);
    root.style.setProperty(
      "--primary-dark-color",
      themes[tempSelectedTheme].primary_dark
    );
    root.style.setProperty(
      "--primary-light-color",
      themes[tempSelectedTheme].primary_light
    );
    root.style.setProperty(
      "--primary-font",
      fontThemes[tempSelectedFontTheme].poppins
    );

    // Send the updated theme and font theme to the backend
    fetch(`${url}/api/users/${userId}/theme`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        theme: tempSelectedTheme,
        fontTheme: tempSelectedFontTheme,
      }),
    })
      .then((response) => response.json())
      .then((data) => console.log("Theme and font theme updated", data))
      .catch((error) =>
        console.error("Error updating theme and font theme", error)
      );

      window.location.reload();

  };

  return (
    <>
      <Divider />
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
          {colorThemeArray.map(({ theme, colorSet }) => (
            <Box key={theme}>
              <Paper
                elevation={5}
                onClick={() => setTempSelectedTheme(theme)} // Update temporary theme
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
                  border: tempSelectedTheme === theme ? "3px solid #333" : "none", // Highlight selection
                  boxShadow:
                    tempSelectedTheme === theme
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
              {tempSelectedTheme === theme && (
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
      </Box>
      <Divider />

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          padding: "14px",
        }}
      >
        <Box>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.title,
              fontWeight: 600,
              color: colors.primary_dark,
              marginBottom: 5,
            }}
          >
            Font Switcher
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 2, marginBottom: 5 }}>
          {Object.keys(fontThemes).map((theme) => (
            <Paper
              key={theme}
              elevation={3}
              onClick={() => setTempSelectedFontTheme(theme)} // Update temporary font theme
              sx={{
                padding: "6px 20px",
                borderRadius: 3,
                cursor: "pointer",
                border: tempSelectedFontTheme === theme ? "3px solid #333" : "none",
                textAlign: "center",
              }}
            >
              <Typography
                sx={{
                  fontFamily: fontThemes[theme].poppins,
                  fontSize: 20,
                  fontWeight: 600,
                }}
              >
                {theme}
              </Typography>
            </Paper>
          ))}
        </Box>

        <Paper elevation={5} sx={{ padding: 4, marginTop: 5, borderRadius: 5 }}>
          <Box>
            <Typography
              sx={{
                fontFamily: fontThemes[tempSelectedFontTheme].poppins,
                fontSize: size.title,
                fontWeight: 600,
                textAlign: "center",
                marginBottom: 2,
              }}
            >
              KrushiSetu
            </Typography>
            <Typography
              sx={{
                fontFamily: fontThemes[tempSelectedFontTheme].poppins,
                fontSize: size.label,
                textAlign: "center",
              }}
            >
              KrushiSetu is an agricultural platform designed to bridge the gap
              between farmers, buyers, and service providers. It offers a
              seamless website and mobile app where users can access key
              agricultural resources, buy and sell farm products, and connect
              with experts. The platform aims to empower farmers by providing
              real-time market insights, weather updates, and access to modern
              farming techniques. With features like direct farmer-to-buyer
              transactions, logistics support, and community discussions,
              KrushiSetu enhances productivity and profitability in the
              agricultural sector. 🚜🌱
            </Typography>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "center", marginTop: 5 }}>
            <Button
              variant="contained"
              sx={{
                backgroundColor: getPrimaryColor(), // Dynamically set button color
                padding: "10px 30px",
                fontSize: "1rem",
                borderRadius: "30px",
                boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.15)", // Added shadow
                transition: "transform 0.3s, box-shadow 0.3s",
                fontFamily: fonts.poppins,
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)", // Increased shadow on hover
                  backgroundColor: getPrimaryColor(), // Keep the same color on hover
                },
              }}
              onClick={handleApplyChanges} // Apply changes on button click
            >
              Apply Changes
            </Button>
          </Box>
        </Paper>
      </Box>
    </>
  );
};

export default Settings;