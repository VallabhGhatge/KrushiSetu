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
const TermsAndConditions = () => {
  const terms = [
    {
      icon: (
        <DescriptionIcon sx={{ fontSize: 30, color: colors.primary_dark }} />
      ),
      title: "Definitions",
      content: `"Platform" refers to our website and mobile application. "We", "Us", "Our" refers to Krushisetu. "User" refers to farmers, buyers, and any individual using our services.`,
    },
    {
      icon: <GavelIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: "Services Provided",
      content:
        "We provide a platform for farmers to list their agricultural products and for buyers to connect with them. We do not directly sell or buy any products.",
    },
    {
      icon: (
        <AccountCircleIcon sx={{ fontSize: 30, color: colors.primary_dark }} />
      ),
      title: "User Responsibilities",
      content:
        "Users must provide accurate information during registration. Any fraudulent activity will result in suspension. Buyers must respect the privacy of farmers and not misuse contact details.",
    },
    {
      icon: <PaymentIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: "Payment & Subscription",
      content:
        "Buyers are charged ₹1000 for 10 farmer contacts after the free trial. Payments are non-refundable.",
    },
    {
      icon: <WarningIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: "Limitation of Liability",
      content:
        "We act as an intermediary and are not responsible for the quality, pricing, or delivery of agricultural products.",
    },
    {
      icon: <LockIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: "Account Termination",
      content:
        "We reserve the right to suspend or terminate accounts violating our policies.",
    },
    {
      icon: <UpdateIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: "Changes to Terms",
      content:
        "We may update these terms, and users will be notified accordingly.",
    },
  ];
  return (
    <Box sx={{margin:'14px'}}>
      <Typography
        sx={{
          fontFamily: fonts.poppins,
          fontWeight: 700,
          fontSize: size.title,
          color: colors.primary_dark,
          mb: 4,
          textAlign:'center'
        }}
      >
        Terms & Conditions
      </Typography>

      <Box sx={{ maxWidth: "1200px", mx: "auto", p: 3, borderRadius: 3 }}>
        {/* Title Section */}

        {/* Intro Section */}
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontWeight: 600,
            fontSize:size.subtitle,
            textAlign: "center",
            color: colors.primary_dark,
            mb: 2,
          }}
        >
          Welcome to{" "}
          <Typography
            component="span"
            sx={{ color: colors.primary_dark, fontWeight: 700 , fontSize:size.subtitle, fontFamily:fonts.poppins}}
          >
            KrushiSetu
          </Typography>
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
          By accessing or using our platform, you agree to abide by the
          following terms and conditions.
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
                  color:colors.dark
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
          © 2024 Krushisetu. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default TermsAndConditions;
