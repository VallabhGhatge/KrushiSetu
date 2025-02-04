import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import "./LanguageSelector.css";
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
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        // height:'100vh',
        // backgroundImage:colors.button1,
        margin:20
      }}
    >
      <Box>
        <Typography
          sx={{
            fontSize: 30,
            fontWeight: 600,
            marginBottom: 3,
            fontFamily: fonts.poppins,
            color:colors.primary_dark
          }}
        >
          Select Language/भाषा चुनें/भाषा निवडा
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 3,
          }}
        >
          <Button
            variant="contained"
            onClick={() => changeLanguage("en")}
            sx={{
              width: "80%",
              backgroundImage: colors.button,
              display: "flex",
              flexDirection: "row",
              fontSize: 20,
              padding: 1,
              gap:2,
              borderRadius:4
            }}
          >
            <img
              src="letter-aa.png"
              alt=""
              style={{ width: 40 }}
            />
            <Typography sx={{fontFamily:fonts.poppins}}>{t("english")}</Typography>
          </Button>
          <Button
            variant="contained"
            onClick={() => changeLanguage("hin")}
            sx={{
              width: "80%",
              backgroundImage: colors.button,
              display: "flex",
              flexDirection: "row",
              fontSize: 20,
              padding: 1,
              gap:2,
              borderRadius:4
            }}
          >
            <img
              src="letter-a.png"
              alt=""
              style={{ width: 40, borderRadius: 15 }}
            />
            <Typography sx={{fontFamily:fonts.poppins}}>{t("हिन्दी")}</Typography>
          </Button>

          <Button
            variant="contained"
            onClick={() => changeLanguage("mar")}
            sx={{
              width: "80%",
              backgroundImage: colors.button,
              display: "flex",
              flexDirection: "row",
              fontSize: 20,
              padding: 1,
              gap:2,
              borderRadius:4
            }}
          >
            <img
              src="letter-k.png"
              alt=""
              style={{ width: 40, borderRadius: 15 }}
            />
            <Typography>{t("मराठी")}</Typography>
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default LanguageSelector;
