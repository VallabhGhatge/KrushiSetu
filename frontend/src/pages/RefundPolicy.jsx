import React from "react";
import {
  Box,
  Typography,
  Divider,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import RefundIcon from "@mui/icons-material/RequestQuote";
import ContactSupportIcon from "@mui/icons-material/ContactSupport";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PaymentIcon from "@mui/icons-material/Payment";
import VerifiedIcon from "@mui/icons-material/Verified";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import { colors, fonts, size } from "../ColorFont/color";
import { useTranslation } from "react-i18next";

const RefundPolicy = () => {
          const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const points = [
    {
      icon: <RefundIcon sx={{ fontSize: isMobile ? 24 : 30, color: colors.primary_dark }} />,
      title: t("rfPoint1"),
      content: t("rfDesc1"),
    },
    {
      icon: <ContactSupportIcon sx={{ fontSize: isMobile ? 24 : 30, color: colors.primary_dark }} />,
      title: t("rfPoint2"),
      content: t("rfDesc2"),
    },
    {
      icon: <AccessTimeIcon sx={{ fontSize: isMobile ? 24 : 30, color: colors.primary_dark }} />,
      title: t("rfPoint3"),
      content: t("rfDesc3"),
    },
    {
      icon: <PaymentIcon sx={{ fontSize: isMobile ? 24 : 30, color: colors.primary_dark }} />,
      title: t("rfPoint4"),
      content: t("rfDesc4"),
    },
    {
      icon: <VerifiedIcon sx={{ fontSize: isMobile ? 24 : 30, color: colors.primary_dark }} />,
      title: t("rfPoint5"),
      content: t("rfDesc5"),
    },
    {
      icon: <DoneAllIcon sx={{ fontSize: isMobile ? 24 : 30, color: colors.primary_dark }} />,
      title: t("rfPoint6"),
      content: t("rfDesc6"),
    },
  ];

  return (
    <Box sx={{ margin: isMobile ? "8px" : "14px" }}>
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
        {t("rfTitle")}
      </Typography>

      <Box
        sx={{
          maxWidth: "1200px",
          mx: "auto",
          p: isMobile ? 2 : 3,
          borderRadius: isMobile ? 2 : 3,
        }}
      >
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
          {t("rfSubTitle")}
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
         {t("rfDesc")}
        </Typography>

        {points.map((item, index) => (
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
              <Box sx={{ mr: isMobile ? 1 : 2, mt: isMobile ? 0.5 : 0 }}>
                {item.icon}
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
                {index + 1}. {item.title}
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
              {item.content}
            </Typography>
          </Box>
        ))}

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
          {t("rfFooter")}{" "}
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
    </Box>
  );
};

export default RefundPolicy;
