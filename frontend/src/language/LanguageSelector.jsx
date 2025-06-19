// LanguageSelector.jsx
import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Divider, IconButton } from "@mui/material";
import { fonts, size, colors } from "../ColorFont/color";
import LanguageIcon from '@mui/icons-material/Language';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';

const LanguageSelector = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
    navigate("/home");
  };

  const languages = [
    { 
      lang: "en", 
      label: "English", 
      flag: "🇬🇧",
      color: "#3A7BD5" // Blue
    },
    { 
      lang: "hin", 
      label: "हिन्दी", 
      flag: "🇮🇳",
      color: "#FF9933" // Saffron
    },
    { 
      lang: "mar", 
      label: "मराठी", 
      flag: "🇮🇳",
      color: "#138808" // Green
    }
  ];

  return (
    <Box sx={{ 
      width: 290,
      p: 3,
    }}>
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'center',
        mb: 3,
        p: 1,
        background: "rgba(255, 255, 255, 0.7)",
        borderRadius: 3,
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)"
      }}>
        <LanguageIcon sx={{ 
          mr: 2, 
          color: colors.primary_dark,
          fontSize: 28
        }} />
        <Typography variant="h6" sx={{
          fontFamily: fonts.poppins,
          fontWeight: 600,
          color: colors.primary_dark,
          flexGrow: 1
        }}>
          {t("selectLanguage")}
        </Typography>
      </Box>

      <Box sx={{ 
        display: 'flex',
        flexDirection: 'column',
        gap: 1
      }}>
        {languages.map(({ lang, label, flag, color }) => (
          <Box
            key={lang}
            onClick={() => changeLanguage(lang)}
            sx={{
              display: 'flex',
              alignItems: 'center',
              p: 2,
              borderRadius: 2,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              background: i18n.language === lang 
                ? `linear-gradient(90deg, ${color}20 0%, ${color}10 100%)`
                : 'transparent',
              border: i18n.language === lang 
                ? `1px solid ${color}30`
                : '1px solid transparent',
              '&:hover': {
                background: `linear-gradient(90deg, ${color}15 0%, ${color}05 100%)`,
                transform: 'translateX(5px)'
              }
            }}
          >
            <Box sx={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: `${color}20`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mr: 2,
              fontSize: 20
            }}>
              {flag}
            </Box>
            
            <Typography sx={{
              fontSize: size.label,
              fontFamily: fonts.poppins,
              fontWeight: i18n.language === lang ? 600 : 500,
              color: i18n.language === lang ? color : '#333',
              flexGrow: 1
            }}>
              {t(label)}
            </Typography>
            
            {i18n.language === lang && (
              <CheckCircleRoundedIcon sx={{ 
                color: color,
                fontSize: 24
              }} />
            )}
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default LanguageSelector;