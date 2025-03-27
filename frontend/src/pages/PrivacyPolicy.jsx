import React from "react";
import { Box, Typography, Paper, Divider } from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";
import InfoIcon from "@mui/icons-material/Info";
import SecurityIcon from "@mui/icons-material/Security";
import PersonIcon from "@mui/icons-material/Person";
import UpdateIcon from "@mui/icons-material/Update";
import { colors, fonts, size } from "../ColorFont/color";
import { t } from "i18next";

const PrivacyPolicy = () => {
  const sections = [
    {
      icon: <InfoIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: t("ppPoint1"),
      content: t("ppDesc1"),
    },
    {
      icon: <PersonIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: t("ppPoint2"),
      content: t("ppDesc2"),
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: t("ppPoint3"),
      content: t("ppDesc3"),
    },
    {
      icon: <LockIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: t("ppPoint4"),
      content: t("ppDesc4"),
    },
    {
      icon: <UpdateIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: t("ppPoint5"),
      content: t("ppDesc5"),
    },
  ];
  return (
    <Box sx={{ margin: "14px" }}>
      {/* Title */}
      <Typography
        sx={{
          fontFamily: fonts.poppins,
          fontWeight: 700,
          fontSize: size.title,
          color: colors.primary_dark,
          mb: 4,
          textAlign: "center",
        }}
      >
        {t("ppTitle")}
      </Typography>

      <Box
        sx={{
          maxWidth: "1200px",
          mx: "auto",
          p: 3,
          borderRadius: 3,
        }}
      >
        {/* Intro Section */}
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: "20px",
            fontWeight: 600,
            color: colors.primary_dark,
            textAlign: "center",
            mb: 2,
          }}
        >
          {t("ppSubTitle")}
        </Typography>
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: "14px",
            textAlign: "center",
            color: colors.text,
            mb: 3,
          }}
        >
          {t("ppDesc")}
        </Typography>

        {/* Privacy Sections */}
        {sections.map((section, index) => (
          <Box
            key={index}
            sx={{
              p: 2,
              borderRadius: 3,
              mb: 3,
              backgroundColor: "#fff",
              borderLeft: `6px solid ${colors.primary_dark}`,
              boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
              transition: "transform 0.2s ease-in-out",
              "&:hover": {
                transform: "scale(1.02)",
                backgroundColor: colors.background_light,
              },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
              <Box sx={{ mr: 2, color: colors.primary_dark }}>
                {section.icon}
              </Box>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontWeight: 600,
                  fontSize: "16px",
                  color: colors.dark,
                }}
              >
                {index + 1}. {section.title}
              </Typography>
            </Box>
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: "14px",
                color: colors.text,
              }}
            >
              {section.content}
            </Typography>
          </Box>
        ))}

        {/* Footer Section */}
        <Divider sx={{ marginY: 3 }} />
        <Typography
          sx={{
            textAlign: "center",
            fontFamily: fonts.poppins,
            fontSize: "14px",
            color: colors.text,
          }}
        >
          {t("footer")}
        </Typography>
      </Box>
    </Box>
  );
};

export default PrivacyPolicy;
