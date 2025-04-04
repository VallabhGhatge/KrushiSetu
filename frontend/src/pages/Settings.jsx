import { Button, Divider, useMediaQuery, useTheme } from "@mui/material";
import React, { useState, useEffect } from "react";
import { themes } from "../ColorFont/themes";
import { Box, Typography, Paper } from "@mui/material";
import { colors, fonts, size } from "../ColorFont/color";
import { url } from "../ConstUrl/Url";
import { fontThemes } from "../ColorFont/fontTheme";

const Settings = ({ isUserID, userData }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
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
    root.style.setProperty(
      "--primary-color",
      themes[tempSelectedTheme].primary
    );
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
        "Access-Control-Allow-Methods": "PUT",
        "Access-Control-Allow-Origin": "https://krushisetu.com",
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
          padding: isMobile ? "8px" : "14px",
        }}
      >
        <Box>
          {/* Heading */}
          <Typography
            sx={{
              color: colors.primary_dark,
              fontFamily: fonts.poppins,
              marginBottom: isMobile ? 3 : 5,
              fontSize: isMobile ? size.subtitle : size.title,
              fontWeight: 600,
              textAlign: isMobile ? "center" : "left",
            }}
          >
            Theme Switcher
          </Typography>
        </Box>

        {/* Theme Selection Buttons */}
        <Box
          sx={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: isMobile ? 2 : 4,
            marginBottom: isMobile ? 3 : 5,
            alignItems: "center",
            justifyContent: isMobile ? "center" : "flex-start",
          }}
        >
          {colorThemeArray.map(({ theme, colorSet }) => (
            <Box
              key={theme}
              sx={{
                width: isMobile ? "100%" : "auto",
                maxWidth: isMobile ? "300px" : "none",
              }}
            >
              <Paper
                elevation={isMobile ? 3 : 5}
                onClick={() => setTempSelectedTheme(theme)}
                sx={{
                  padding: isMobile ? 1.5 : 2,
                  borderRadius: isMobile ? 3 : 5,
                  textAlign: "center",
                  minWidth: isMobile ? "100%" : 200,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  cursor: "pointer",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  border:
                    tempSelectedTheme === theme ? "3px solid #333" : "none",
                  boxShadow:
                    tempSelectedTheme === theme
                      ? "0 6px 12px rgba(0,0,0,0.3)"
                      : "0 3px 6px rgba(0,0,0,0.2)",
                  "&:hover": {
                    transform: isMobile ? "none" : "scale(1.05)",
                  },
                  position: "relative",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontWeight: 600,
                    textAlign: "center",
                    marginBottom: isMobile ? 1.5 : 3,
                    fontSize: isMobile ? size.formLabel : size.subtitle,
                  }}
                >
                  {theme.charAt(0).toUpperCase() + theme.slice(1)}
                </Typography>

                {/* Color Swatches */}
                <Box
                  sx={{
                    position: "relative",
                    height: isMobile ? 20 : 30,
                    width:
                      (colorSet.length - 1) * (isMobile ? 10 : 15) +
                      (isMobile ? 20 : 30),
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    mb: isMobile ? 1 : 0,
                  }}
                >
                  {colorSet.map((color, index) => (
                    <Box
                      key={index}
                      sx={{
                        width: isMobile ? 30 : 40,
                        height: isMobile ? 30 : 40,
                        background: color,
                        borderRadius: "50%",
                        position: "absolute",
                        left: `${index * (isMobile ? 15 : 23)}px`,
                        transform: "translateX(-50%)",
                        zIndex: colorSet.length - index,
                        pointerEvents: "none",
                        border: "1px solid gray",
                        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.2)",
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
                    bottom: isMobile ? -12 : -15,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 0,
                    height: 0,
                    borderLeft: isMobile
                      ? "8px solid transparent"
                      : "10px solid transparent",
                    borderRight: isMobile
                      ? "8px solid transparent"
                      : "10px solid transparent",
                    borderTop: isMobile ? "10px solid #333" : "12px solid #333",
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
          padding: isMobile ? "8px" : "14px",
        }}
      >
        <Box>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: isMobile ? size.subtitle : size.title,
              fontWeight: 600,
              color: colors.primary_dark,
              marginBottom: isMobile ? 3 : 5,
              textAlign: isMobile ? "center" : "left",
            }}
          >
            Font Switcher
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            gap: isMobile ? 1 : 2,
            marginBottom: isMobile ? 3 : 5,
            flexWrap: isMobile ? "wrap" : "nowrap",
            justifyContent: isMobile ? "center" : "flex-start",
          }}
        >
          {Object.keys(fontThemes).map((theme) => (
            <Paper
              key={theme}
              elevation={isMobile ? 2 : 3}
              onClick={() => setTempSelectedFontTheme(theme)}
              sx={{
                padding: isMobile ? "4px 12px" : "6px 20px",
                borderRadius: 2,
                cursor: "pointer",
                border:
                  tempSelectedFontTheme === theme ? "2px solid #333" : "none",
                textAlign: "center",
                minWidth: isMobile ? "80px" : "auto",
                flex: isMobile ? "1 0 auto" : "none",
                margin: isMobile ? "4px" : "0",
              }}
            >
              <Typography
                sx={{
                  fontFamily: fontThemes[theme].poppins,
                  fontSize: isMobile ? 16 : 20,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                }}
              >
                {theme}
              </Typography>
            </Paper>
          ))}
        </Box>

        <Paper
          elevation={isMobile ? 3 : 5}
          sx={{
            padding: isMobile ? 2 : 4,
            marginTop: isMobile ? 3 : 5,
            borderRadius: isMobile ? 3 : 5,
          }}
        >
          <Box>
            <Typography
              sx={{
                fontFamily: fontThemes[tempSelectedFontTheme].poppins,
                fontSize: isMobile ? size.subtitle : size.title,
                fontWeight: 600,
                textAlign: "center",
                marginBottom: isMobile ? 1 : 2,
              }}
            >
              KrushiSetu
            </Typography>
            <Typography
              sx={{
                fontFamily: fontThemes[tempSelectedFontTheme].poppins,
                fontSize: isMobile ? size.smallLabel : size.label,
                textAlign: "center",
                lineHeight: 1.5,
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

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              marginTop: isMobile ? 3 : 5,
            }}
          >
            <Button
              variant="contained"
              sx={{
                backgroundColor: getPrimaryColor(),
                padding: isMobile ? "6px 20px" : "10px 30px",
                fontSize: isMobile ? "0.9rem" : "1rem",
                borderRadius: 2,
                boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
                transition: "transform 0.3s, box-shadow 0.3s",
                fontFamily: fonts.poppins,
                "&:hover": {
                  transform: isMobile ? "none" : "scale(1.05)",
                  boxShadow: "0px 3px 8px rgba(0, 0, 0, 0.15)",
                  backgroundColor: getPrimaryColor(),
                },
                textTransform: "none",
              }}
              onClick={handleApplyChanges}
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
