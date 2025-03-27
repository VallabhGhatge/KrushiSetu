import { Box, Typography, Paper, Divider } from "@mui/material";
import GavelIcon from "@mui/icons-material/Gavel";
import DescriptionIcon from "@mui/icons-material/Description";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import PaymentIcon from "@mui/icons-material/Payment";
import WarningIcon from "@mui/icons-material/Warning";
import LockIcon from "@mui/icons-material/Lock";
import UpdateIcon from "@mui/icons-material/Update";
import { Divide } from "lucide-react";
import { colors, fonts, size } from "../ColorFont/color";
import { useTranslation } from "react-i18next";

const TermsAndConditions = () => {
  const { t } = useTranslation();

  const terms = [
    {
      icon: (
        <DescriptionIcon sx={{ fontSize: 30, color: colors.primary_dark }} />
      ),
      title: t("t&cPoint1"),
      content: t("t&cDesc1"),
    },
    {
      icon: <GavelIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: t("t&cPoint2"),
      content: t("t&cDesc2"),
    },
    {
      icon: (
        <AccountCircleIcon sx={{ fontSize: 30, color: colors.primary_dark }} />
      ),
      title: t("t&cPoint3"),
      content: t("t&cDesc3"),
    },
    {
      icon: <PaymentIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: t("t&cPoint4"),
      content: t("t&cDesc4"),
    },
    {
      icon: <WarningIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: t("t&cPoint5"),
      content: t("t&cDesc5"),
    },
    {
      icon: <LockIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: t("t&cPoint6"),
      content: t("t&cDesc6"),
    },
    {
      icon: <UpdateIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: t("t&cPoint7"),
      content: t("t&cDesc7"),
    },
  ];
  return (
    <Box sx={{ margin: "14px" }}>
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
        {t("t&cTitle")}
      </Typography>

      <Box sx={{ maxWidth: "1200px", mx: "auto", p: 3, borderRadius: 3 }}>
        {/* Title Section */}

        {/* Intro Section */}
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontWeight: 600,
            fontSize: size.subtitle,
            textAlign: "center",
            color: colors.primary_dark,
            mb: 2,
          }}
        >
          {t("t&cWelcome")}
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
          {t("t&cDesc")}
        </Typography>

        {/* Terms & Conditions Sections */}
        {terms.map((term, index) => (
          <Box
            key={index}
            sx={{
              p: 3,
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
              <Box sx={{ mr: 2, color: colors.primary_dark }}>{term.icon}</Box>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontWeight: 600,
                  fontSize: "16px",
                  color: colors.dark,
                }}
              >
                {index + 1}. {term.title}
              </Typography>
            </Box>
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: "14px",
                color: colors.text,
              }}
            >
              {term.content}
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

export default TermsAndConditions;
