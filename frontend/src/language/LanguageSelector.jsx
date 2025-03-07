import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Box, Button, Typography } from "@mui/material";
import { fonts, colors, size } from "../ColorFont/color";

const LanguageSelector = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
    navigate("/home");
  };

  return (
    <Box
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff",
      padding: 2,
    }}
  >
    {/* Main Card */}
    <Box
      sx={{
        padding: 3,
        borderRadius: 4,
        backgroundColor: "#fff", // Clean white background
        textAlign: "center",
        width: "90%",
        maxWidth: "450px",
        color: "#333",
      }}
    >
      {/* Logo */}
      <Box sx={{ mb: 2}}>
        <img
          src="KrushiSetu.png"
          alt="KrushiSetu Logo"
          style={{ width: "80%", maxWidth: "200px" }}
        />
      </Box>
  
      {/* Title */}
      <Typography
        sx={{
          fontSize: 24,
          fontWeight: "bold",
          mb: 3,
          fontFamily: fonts.poppins,
          color: colors.primary_dark,
        }}
      >
        🌍 Choose Your Language
      </Typography>
  
      {/* Language Buttons */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {[
          { lang: "en", label: "English", icon: "letter-aa.png" },
          { lang: "hin", label: "हिन्दी", icon: "letter-a.png" },
          { lang: "mar", label: "मराठी", icon: "letter-k.png" },
        ].map(({ lang, label, icon }) => (
          <Button
            key={lang}
            variant="contained"
            onClick={() => changeLanguage(lang)}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
              fontSize: size.formLabel,
              padding: "8px 20px",
              borderRadius: 2,
              backgroundImage: colors.button, // Uses your existing button color
              color: "#fff",
              boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.15)",
            }}
          >
            <img
              src={icon}
              alt={label}
              style={{
                width: 30,
                height: 30,
                borderRadius: 5,
              }}
            />
            {t(label)}
          </Button>
        ))}
      </Box>
    </Box>
  </Box>
  
  
  );
};

export default LanguageSelector;
