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
    <Box sx={{ margin: "14px" }}>
      <Box sx={{ marginBottom: 5 }}>
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontWeight: 600,
            fontSize: size.title,
            color: colors.primary_dark,
          }}
        >
          Terms & Conditions
        </Typography>
      </Box>

      <Paper
        elevation={3}
        sx={{
          padding: 2,
          borderRadius: 3,
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontWeight: 600,
            fontSize: size.title,
          }}
        >
          Welcome to{" "}
          <Typography
            component="span"
            sx={{
              fontFamily: fonts.poppins,
              fontWeight: 600,
              fontSize: size.title,
              color: colors.primary_dark,
            }}
          >
            KrushiSetu
          </Typography>
        </Typography>
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: size.text,
            marginBottom: 3,
          }}
        >
          By accessing or using our platform, you agree to abide by the
          following terms and conditions.
        </Typography>

        {terms.map((term, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "flex-start",
              gap: 2,
              marginBottom: 3,
            }}
          >
            <Box>{term.icon}</Box>
            <Box>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontWeight: 600,
                  fontSize: size.subtitle,
                }}
              >
                {index + 1}. {term.title}
              </Typography>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  color: colors.text,
                  fontSize: size.formLabel,
                }}
              >
                {term.content}
              </Typography>
            </Box>
          </Box>
        ))}

        <Divider sx={{ marginY: 2 }} />

        <Typography
          sx={{
            fontFamily: fonts.poppins,
            textAlign: "center",
            color: colors.text,
            fontSize: size.formLabel,
          }}
        >
          © 2024 Krushisetu. All rights reserved.
        </Typography>
      </Paper>
    </Box>
  );
};

export default TermsAndConditions;
