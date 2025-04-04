import { Box, Typography, Paper, Divider, useTheme, useMediaQuery } from "@mui/material";
import GavelIcon from "@mui/icons-material/Gavel";
import DescriptionIcon from "@mui/icons-material/Description";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import PaymentIcon from "@mui/icons-material/Payment";
import WarningIcon from "@mui/icons-material/Warning";
import LockIcon from "@mui/icons-material/Lock";
import UpdateIcon from "@mui/icons-material/Update";
import { colors, fonts, size } from "../ColorFont/color";
import { useTranslation } from "react-i18next";

const TermsAndConditions = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const terms = [
    {
      icon: (
        <DescriptionIcon sx={{ fontSize: isMobile ? 24 : 30, color: colors.primary_dark }} />
      ),
      title: t("t&cPoint1"),
      content: t("t&cDesc1"),
    },
    {
      icon: <GavelIcon sx={{ fontSize: isMobile ? 24 : 30, color: colors.primary_dark }} />,
      title: t("t&cPoint2"),
      content: t("t&cDesc2"),
    },
    {
      icon: (
        <AccountCircleIcon sx={{ fontSize: isMobile ? 24 : 30, color: colors.primary_dark }} />
      ),
      title: t("t&cPoint3"),
      content: t("t&cDesc3"),
    },
    {
      icon: <PaymentIcon sx={{ fontSize: isMobile ? 24 : 30, color: colors.primary_dark }} />,
      title: t("t&cPoint4"),
      content: t("t&cDesc4"),
    },
    {
      icon: <WarningIcon sx={{ fontSize: isMobile ? 24 : 30, color: colors.primary_dark }} />,
      title: t("t&cPoint5"),
      content: t("t&cDesc5"),
    },
    {
      icon: <LockIcon sx={{ fontSize: isMobile ? 24 : 30, color: colors.primary_dark }} />,
      title: t("t&cPoint6"),
      content: t("t&cDesc6"),
    },
    {
      icon: <UpdateIcon sx={{ fontSize: isMobile ? 24 : 30, color: colors.primary_dark }} />,
      title: t("t&cPoint7"),
      content: t("t&cDesc7"),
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
        {t("t&cTitle")}
      </Typography>

      <Box sx={{ 
        maxWidth: "1200px", 
        mx: "auto", 
        p: isMobile ? 1 : 3, 
        borderRadius: isMobile ? 2 : 3 
      }}>
        {/* Intro Section */}
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontWeight: 600,
            fontSize: isMobile ? size.formLabel : size.subtitle,
            textAlign: "center",
            color: colors.primary_dark,
            mb: isMobile ? 1 : 2,
          }}
        >
          {t("t&cWelcome")}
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
          {t("t&cDesc")}
        </Typography>

        {/* Terms & Conditions Sections */}
        {terms.map((term, index) => (
          <Box
            key={index}
            sx={{
              p: isMobile ? 2 : 3,
              borderRadius: isMobile ? 2 : 3,
              mb: isMobile ? 2 : 3,
              backgroundColor: "#fff",
              borderLeft: `4px solid ${colors.primary_dark}`,
              boxShadow: "0px 1px 4px rgba(0,0,0,0.1)",
              transition: "transform 0.2s ease-in-out",
              "&:hover": {
                transform: isMobile ? "none" : "scale(1.02)",
                backgroundColor: colors.background_light,
              },
            }}
          >
            <Box sx={{ 
              display: "flex", 
              alignItems: "flex-start", 
              mb: isMobile ? 0.5 : 1 
            }}>
              <Box sx={{ 
                mr: isMobile ? 1 : 2, 
                mt: isMobile ? 0.5 : 0,
                color: colors.primary_dark 
              }}>
                {term.icon}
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
                {index + 1}. {term.title}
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
              {term.content}
            </Typography>
          </Box>
        ))}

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

export default TermsAndConditions;