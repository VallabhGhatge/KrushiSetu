import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Box, Button, Typography } from "@mui/material";
import { fonts, colors } from "../ColorFont/color";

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
        height: "80vh", 
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:colors.primary_dark,
        color: "#fff",
      }}
    >
      <Box
        sx={{
          padding: 5,
          borderRadius: 3,
          backdropFilter: "blur(10px)",
          background: "rgba(255, 255, 255, 0.1)",
          boxShadow: "0px 10px 30px rgba(0,0,0,0.2)",
          textAlign: "center",
          width: "90%",
          maxWidth: "400px",
        }}
      >
        <Typography
          sx={{
            fontSize: 28,
            fontWeight: "bold",
            marginBottom: 3,
            fontFamily: fonts.poppins,
            letterSpacing: 1,
          }}
        >
          🌍 Select Your Language
        </Typography>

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
                fontSize: 20,
                padding: "12px 20px",
                borderRadius: 10,
                background: "rgba(255, 255, 255, 0.2)",
                color: "#fff",
                backdropFilter: "blur(5px)",
                fontFamily: fonts.poppins,
                transition: "all 0.3s",
                "&:hover": {
                  background: "rgba(255, 255, 255, 0.4)",
                  transform: "scale(1.05)",
                  boxShadow: "0px 5px 15px rgba(0,0,0,0.3)",
                },
              }}
            >
              <img
                src={icon}
                alt={label}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "20%",
                  background: "white",
                  padding: 5,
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
