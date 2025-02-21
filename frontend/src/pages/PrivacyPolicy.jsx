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
      icon: <InfoIcon sx={{fontSize:30, color: colors.primary_dark}} />,
      title: "Information We Collect",
      content:
        "We collect personal information such as name, phone number, email, and location. Additionally, we gather business-related information like the type of crops, quantity, and expected harvest date.",
    },
    {
      icon: <PersonIcon sx={{fontSize:30, color: colors.primary_dark}} />,
      title: "How We Use Information",
      content:
        "The information we collect helps connect farmers with buyers and enhances user experience by providing personalized recommendations.",
    },
    {
      icon: <SecurityIcon sx={{fontSize:30, color: colors.primary_dark}} />,
      title: "Data Sharing & Security",
      content:
        "We do not sell user data to third parties. Our platform implements robust security measures to safeguard user information.",
    },
    {
      icon: <LockIcon sx={{fontSize:30, color: colors.primary_dark}} />,
      title: "User Rights",
      content:
        "Users have the right to request deletion or modification of their personal data at any time.",
    },
    {
      icon: <UpdateIcon sx={{fontSize:30, color: colors.primary_dark}} />,
      title: "Changes to Policy",
      content:
        "We reserve the right to modify this privacy policy, and users will be notified of any significant changes.",
    },
  ];
  return (
    <Box sx={{ margin:'14px'}}>
      <Typography
        sx={{fontFamily:fonts.poppins, fontWeight:600, fontSize:size.title, color:colors.primary_dark, marginBottom:5}}
      >
        Privacy Policy
      </Typography>

      <Paper
        elevation={3}
        sx={{
          padding: 2,
          borderRadius: 3,
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Typography sx={{fontFamily:fonts.poppins, fontSize:size.title, fontWeight:600}}>
          Protecting Your Privacy
        </Typography>
        <Typography  sx={{fontFamily:fonts.poppins, fontSize:size.text, marginBottom:3}}>
          Your privacy is important to us. This policy outlines how we collect,
          use, and protect your information.
        </Typography>

        {sections.map((section, index) => (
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
            <Box>{section.icon}</Box>
            <Box>
              <Typography sx={{fontFamily:fonts.poppins, fontWeight:600, fontSize:size.subtitle}}>
                {index + 1}. {section.title}
              </Typography>
              <Typography sx={{fontFamily:fonts.poppins, fontSize:size.formLabel, color:colors.text}}>
                {section.content}
              </Typography>
            </Box>
          </Box>
        ))}

        <Divider sx={{ marginY: 2 }} />

        <Typography sx={{ textAlign: "center", fontFamily:fonts.poppins, fontSize:size.formLabel, color:colors.text}}>
          © 2024 Krushisetu. All rights reserved.
        </Typography>
      </Paper>
    </Box>
  );
};

export default PrivacyPolicy;
