import React, { useState, useEffect } from "react";
import { fontThemes } from "../ColorFont/fontTheme";
import { Box, Typography, Paper, Button, Divider } from "@mui/material";
import { colors, fonts, size } from "../ColorFont/color";

const FontTheme = () => {
  const [selectedFontTheme, setSelectedFontTheme] = useState(() => {
    const storedTheme = localStorage.getItem("fontTheme");
    return storedTheme && fontThemes[storedTheme] ? storedTheme : "classic";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty(
      "--primary-font",
      fontThemes[selectedFontTheme].poppins
    );
    // root.style.setProperty("--secondary-font", fontThemes[selectedFontTheme].secondary);
    // root.style.setProperty("--heading-font", fontThemes[selectedFontTheme].heading);
  }, [selectedFontTheme]);

  const handleFontThemeChange = (theme) => {
    setSelectedFontTheme(theme);
    localStorage.setItem("fontTheme", theme);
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
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: size.title,
            fontWeight: 600,
            color: colors.primary_dark,
            marginBottom:5
          }}
        >
          Font Switcher
        </Typography>
      </Box>

      <Box sx={{ display: "flex", gap: 2, marginBottom:5 }}>
        {Object.keys(fontThemes).map((theme) => (
          <Paper
            key={theme}
            elevation={3}
            onClick={() => handleFontThemeChange(theme)}
            sx={{
              padding: "6px 20px",
              borderRadius: 3,
              cursor: "pointer",
              border: selectedFontTheme === theme ? "3px solid #333" : "none",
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
              fontFamily: fontThemes[selectedFontTheme].poppins,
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
              fontFamily: fontThemes[selectedFontTheme].poppins,
              fontSize: size.label,
              textAlign: "center",
            }}
          >
            KrushiSetu is an agricultural platform designed to bridge the gap
            between farmers, buyers, and service providers. It offers a seamless
            website and mobile app where users can access key agricultural
            resources, buy and sell farm products, and connect with experts. The
            platform aims to empower farmers by providing real-time market
            insights, weather updates, and access to modern farming techniques.
            With features like direct farmer-to-buyer transactions, logistics
            support, and community discussions, KrushiSetu enhances productivity
            and profitability in the agricultural sector. 🚜🌱
          </Typography>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "center", marginTop: 5 }}>
          <Button
            variant="contained"
            sx={{
              backgroundImage: colors.button,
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
            Apply Font
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default FontTheme;
