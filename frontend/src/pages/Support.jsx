import React from "react";
import { Box, Typography, Paper, TextField, Button } from "@mui/material";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import { colors, fonts, size } from "../ColorFont/color";
import { useTranslation } from "react-i18next";

const Support = ({ faqsPage }) => {
    const { t } = useTranslation();
  
  return (
    <Box sx={{ margin: "14px" }}>
      <Typography
        sx={{
          fontWeight: 600,
          fontFamily: fonts.poppins,
          fontSize: size.title,
          color: colors.primary_dark,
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
            {t("reachUs")} {" "}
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
              support@krushisetu.com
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
            {t("supportTeam")} {" "}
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

      {/* Contact Form */}
      {/* <Paper
        elevation={4}
        sx={{
          marginTop: 6,
          padding: 4,
          borderRadius: 3,
          backgroundColor: "white",
          maxWidth: 600,
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 600, marginBottom: 2 }}>
          Contact Us
        </Typography>
        <TextField
          fullWidth
          label="Your Name"
          variant="outlined"
          sx={{ marginBottom: 2 }}
        />
        <TextField
          fullWidth
          label="Your Email"
          variant="outlined"
          sx={{ marginBottom: 2 }}
        />
        <TextField
          fullWidth
          label="Message"
          multiline
          rows={4}
          variant="outlined"
          sx={{ marginBottom: 2 }}
        />
        <Button variant="contained" color="primary" fullWidth>
          Send Message
        </Button>
      </Paper> */}
    </Box>
  );
};

export default Support;
