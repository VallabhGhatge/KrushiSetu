import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Box, Button, Divider, Typography } from "@mui/material";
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
      }}
    >
      {/* Main Card */}
      <Box
        sx={{
          borderRadius: 4,
          backgroundColor: "#fff", // Clean white background
          textAlign: "center",
          width: "100%", // Full width by default
          maxWidth: "250px", // Reduced width for the box
          color: "#333",
        }}
      >
        {/* Language Buttons */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {[
            { lang: "en", label: "English", icon: "letter-aa.png" },
            { lang: "hin", label: "हिन्दी", icon: "letter-a.png" },
            { lang: "mar", label: "मराठी", icon: "letter-k.png" },
          ].map(({ lang, label, icon }) => (
            <Box
              key={lang} // Add a key for each item
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 3, // Add gap between icon and text
              }}
            >
              <img
                src={icon}
                alt={label}
                style={{
                  width: 30,
                  height: 30,
                  // borderRadius: 5,
                  cursor: "pointer",
                  borderRadius:10,
                }}
                onClick={() => changeLanguage(lang)}
              />
              <Typography
                onClick={() => changeLanguage(lang)}
                sx={{
                  fontSize: size.formLabel,
                  cursor: "pointer",
                  flexGrow: 1, // Allow text to take remaining space
                  textAlign: "left", // Align text to the left
                  fontFamily:fonts.poppins,
                  fontWeight:600,
                  fontSize:size.label
                }}
              >
                {t(label)}
                <Divider/>
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default LanguageSelector;
