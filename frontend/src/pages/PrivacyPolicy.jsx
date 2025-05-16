import React from "react";
import {
  Box,
  Typography,
  Divider,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";
import InfoIcon from "@mui/icons-material/Info";
import SecurityIcon from "@mui/icons-material/Security";
import PersonIcon from "@mui/icons-material/Person";
import UpdateIcon from "@mui/icons-material/Update";
import { colors, fonts, size } from "../ColorFont/color";
import { t } from "i18next";

const PrivacyPolicy = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const sections = [
    {
      icon: (
        <InfoIcon
          sx={{ fontSize: isMobile ? 24 : 30, color: colors.primary_dark }}
        />
      ),
      title: t("ppPoint1"),
      content: t("ppDesc1"),
    },
    {
      icon: (
        <PersonIcon
          sx={{ fontSize: isMobile ? 24 : 30, color: colors.primary_dark }}
        />
      ),
      title: t("ppPoint2"),
      content: t("ppDesc2"),
    },
    {
      icon: (
        <SecurityIcon
          sx={{ fontSize: isMobile ? 24 : 30, color: colors.primary_dark }}
        />
      ),
      title: t("ppPoint3"),
      content: t("ppDesc3"),
    },
    {
      icon: (
        <LockIcon
          sx={{ fontSize: isMobile ? 24 : 30, color: colors.primary_dark }}
        />
      ),
      title: t("ppPoint4"),
      content: t("ppDesc4"),
    },
    {
      icon: (
        <UpdateIcon
          sx={{ fontSize: isMobile ? 24 : 30, color: colors.primary_dark }}
        />
      ),
      title: t("ppPoint5"),
      content: t("ppDesc5"),
    },
    {
      icon: (
        <UpdateIcon
          sx={{ fontSize: isMobile ? 24 : 30, color: colors.primary_dark }}
        />
      ),
      title: t("ppPoint6"),
      content: t("ppDesc6"),
    },
  ];

  return (
    <Box sx={{ margin: isMobile ? "8px" : "14px" }}>
      {/* Title */}
      <Typography
        sx={{
          fontFamily: fonts.poppins,
          fontWeight: 700,
          fontSize: isMobile ? size.subtitle : size.title,
          color: colors.primary_dark,
          mb: isMobile ? 2 : 4,
          textAlign: "center",
        }}
      >
        {t("ppTitle")}
      </Typography>

      <Box
        sx={{
          maxWidth: "1200px",
          mx: "auto",
          p: isMobile ? 2 : 3,
          borderRadius: isMobile ? 2 : 3,
        }}
      >
        {/* Intro Section */}
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: isMobile ? size.formLabel : "20px",
            fontWeight: 600,
            color: colors.primary_dark,
            textAlign: "center",
            mb: isMobile ? 1 : 2,
          }}
        >
          {t("ppSubTitle")}
        </Typography>
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: isMobile ? "12px" : "14px",
            textAlign: "center",
            color: colors.text,
            mb: isMobile ? 2 : 3,
            px: isMobile ? 1 : 0,
          }}
        >
          {t("ppDesc")}
        </Typography>

        {/* Privacy Sections */}
        {sections.map((section, index) => (
          <Box
            key={index}
            sx={{
              p: isMobile ? 1.5 : 2,
              borderRadius: isMobile ? 2 : 3,
              mb: isMobile ? 2 : 3,
              backgroundColor: "#fff",
              borderLeft: isMobile
                ? `4px solid ${colors.primary_dark}`
                : `6px solid ${colors.primary_dark}`,
              boxShadow: "0px 1px 4px rgba(0,0,0,0.1)",
              transition: isMobile ? "none" : "transform 0.2s ease-in-out",
              "&:hover": {
                transform: isMobile ? "none" : "scale(1.02)",
                backgroundColor: colors.background_light,
              },
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "flex-start",
                mb: isMobile ? 0.5 : 1,
              }}
            >
              <Box
                sx={{
                  mr: isMobile ? 1 : 2,
                  mt: isMobile ? 0.5 : 0,
                  color: colors.primary_dark,
                }}
              >
                {section.icon}
              </Box>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontWeight: 600,
                  fontSize: isMobile ? size.smallLabel : "16px",
                  color: colors.dark,
                  lineHeight: 1.3,
                }}
              >
                {index + 1}. {section.title}
              </Typography>
            </Box>
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: isMobile ? "12px" : "14px",
                color: colors.text,
                pl: isMobile ? "28px" : "38px",
                lineHeight: 1.5,
              }}
            >
              {section.content}
            </Typography>
          </Box>
        ))}

        <Box>
        <Typography sx={{fontFamily:fonts.poppins, textAlign:"center", marginTop:isMobile?2:3, fontSize:isMobile?"12px":"14px", color:colors.text}}>
            {t("footerPP")}
              <a
                href="mailto:krushisetuexporter@gmail.com"
                style={{
                  marginLeft: "5px",
                  color: "blue",
                  textDecoration: "underline",
                }}
              >
                krushisetuexporter@gmail.com
              </a>
            </Typography>
        </Box>

        {/* Footer Section */}
        <Divider sx={{ marginY: isMobile ? 2 : 3 }} />
        <Typography
          sx={{
            textAlign: "center",
            fontFamily: fonts.poppins,
            fontSize: isMobile ? "12px" : "14px",
            color: colors.text,
            px: isMobile ? 1 : 0,
          }}
        >
          {t("footer")}
        </Typography>
      </Box>
    </Box>
  );
};

export default PrivacyPolicy;
