import React from "react";
import { Box, Typography, Paper, Divider } from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";
import InfoIcon from "@mui/icons-material/Info";
import SecurityIcon from "@mui/icons-material/Security";
import PersonIcon from "@mui/icons-material/Person";
import UpdateIcon from "@mui/icons-material/Update";
import { colors, fonts, size } from "../ColorFont/color";

const PrivacyPolicy = () => {
  const sections = [
    {
      icon: <InfoIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: "Information We Collect",
      content:
        "We collect personal information such as name, phone number, email, and location. Additionally, we gather business-related information like the type of crops, quantity, and expected harvest date.",
    },
    {
      icon: <PersonIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: "How We Use Information",
      content:
        "The information we collect helps connect farmers with buyers and enhances user experience by providing personalized recommendations.",
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: "Data Sharing & Security",
      content:
        "We do not sell user data to third parties. Our platform implements robust security measures to safeguard user information.",
    },
    {
      icon: <LockIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: "User Rights",
      content:
        "Users have the right to request deletion or modification of their personal data at any time.",
    },
    {
      icon: <UpdateIcon sx={{ fontSize: 30, color: colors.primary_dark }} />,
      title: "Changes to Policy",
      content:
        "We reserve the right to modify this privacy policy, and users will be notified of any significant changes.",
    },
  ];
  return (

    <Box sx={{margin:'14px'}}>
      {/* Title */}
      <Typography
        sx={{
          fontFamily: fonts.poppins,
          fontWeight: 700,
          fontSize:size.title,
          color: colors.primary_dark,
          mb: 4,
          textAlign:'center'
        }}
      >
        Privacy Policy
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
        Protecting Your Privacy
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
        Your privacy is important to us. This policy outlines how we collect,
        use, and protect your information.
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
            <Box sx={{ mr: 2, color: colors.primary_dark }}>{section.icon}</Box>
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontWeight: 600,
                fontSize: "16px",
                color:colors.dark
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
        © 2024 Krushisetu. All rights reserved.
      </Typography>
    </Box>
    </Box>
    
  );
};

export default PrivacyPolicy;
