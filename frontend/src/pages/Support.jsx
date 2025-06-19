import React from "react";
import { Box, Typography, Paper, useMediaQuery, useTheme } from "@mui/material";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import { colors, fonts, size } from "../ColorFont/color";
import { useTranslation } from "react-i18next";

const Support = ({ faqsPage }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box sx={{ margin: "14px" }}>
      <Typography
        sx={{
          fontFamily: "Poppins, sans-serif",
          fontSize: isMobile ? 24 : 35,
          fontWeight: 600,
          color: colors.primary_dark,
          textAlign: "center",
          paddingX: isMobile ? 2 : 0,
          textDecoration: "underline",
          textDecorationThickness: "3px", // Controls underline thickness
          textUnderlineOffset: "8px", // Controls distance from text
          marginBottom: 5,
        }}
      >
        {t("supportTitle")}
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 4,
        }}
      >
        <Paper
          elevation={4}
          sx={{
            padding: 3,
            borderRadius: 3,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            backgroundColor: "white",
            cursor: "pointer",
          }}
          onClick={() => {
            faqsPage();
          }}
        >
          <HelpOutlineIcon
            fontSize="large"
            sx={{ color: colors.primary_dark }}
          />
          <Typography
            sx={{
              fontWeight: 600,
              marginTop: 2,
              fontFamily: fonts.poppins,
              fontSize: size.title,
              color: colors.primary_dark,
            }}
          >
            FAQs
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              marginTop: 1,
              fontFamily: fonts.poppins,
              fontSize: size.formLabel,
              color: colors.dark,
            }}
          >
            {t("checkFAQs")}
          </Typography>
        </Paper>

        <Paper
          elevation={4}
          sx={{
            padding: 3,
            borderRadius: 3,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            backgroundColor: "white",
            cursor: "pointer",
          }}
        >
          <EmailIcon fontSize="large" sx={{ color: colors.primary_dark }} />
          <Typography
            sx={{
              fontWeight: 600,
              marginTop: 2,
              fontFamily: fonts.poppins,
              fontSize: size.title,
              color: colors.primary_dark,
            }}
          >
            {t("emailSupport")}
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              marginTop: 1,
              fontFamily: fonts.poppins,
              fontSize: size.formLabel,
              color: colors.dark,
            }}
          >
            {t("reachUs")}{" "}
            <a
              href="mailto:support@krushisetu.com"
              style={{
                color: "inherit",
                textDecoration: "none",
                fontWeight: "bold",
                transition: "color 0.3s ease-in-out",
              }}
              onMouseOver={(e) => (e.target.style.color = "#000000")} // Change to your preferred hover color
              onMouseOut={(e) => (e.target.style.color = "#49a74c")}
            >
              Krushisetuexporter@gmail.com
            </a>{" "}
            {t("for")}
          </Typography>
        </Paper>

        <Paper
          elevation={4}
          sx={{
            padding: 3,
            borderRadius: 3,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            backgroundColor: "white",
            cursor: "pointer",
          }}
        >
          <PhoneIcon fontSize="large" sx={{ color: colors.primary_dark }} />
          <Typography
            sx={{
              fontWeight: 600,
              marginTop: 2,
              fontFamily: fonts.poppins,
              fontSize: size.title,
              color: colors.primary_dark,
            }}
          >
            {t("callUs")}
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              marginTop: 1,
              fontFamily: fonts.poppins,
              fontSize: size.formLabel,
              color: colors.dark,
            }}
          >
            {t("supportTeam")}{" "}
            <a
              href="tel:+911234567890"
              style={{
                color: "inherit",
                textDecoration: "none",
                fontWeight: "bold",
                transition: "color 0.3s ease-in-out",
              }}
              onMouseOver={(e) => (e.target.style.color = "#000000")} // Change to preferred hover color
              onMouseOut={(e) => (e.target.style.color = "#49a74c")}
            >
              +91 7040180680
            </a>{" "}
            {t("during")}
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
};

export default Support;
