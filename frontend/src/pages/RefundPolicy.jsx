import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Divider,
  useTheme,
  useMediaQuery,
  Skeleton,
} from "@mui/material";
import RefundIcon from "@mui/icons-material/RequestQuote";
import ContactSupportIcon from "@mui/icons-material/ContactSupport";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PaymentIcon from "@mui/icons-material/Payment";
import VerifiedIcon from "@mui/icons-material/Verified";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import { colors, fonts, size } from "../ColorFont/color";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const RefundPolicy = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500); // Simulate loading for 500ms
    return () => clearTimeout(timer);
  }, []);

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
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.08, ease: "easeOut" }}
      >
        <Typography
           sx={{
                       fontFamily: "Poppins, sans-serif",
                       fontSize: isMobile ? 24 : 35,
                       fontWeight: 600,
                       color: colors.primary_dark,
                       textAlign: "center",
                       paddingX: isMobile ? 2 : 0,
                       textDecoration: "underline",
                       textDecorationThickness: "3px", // Controls underline thickness
                       textUnderlineOffset: "8px", // Controls distance from text
                     }}
        >
          {loading ? <Skeleton variant="text" width="60%" sx={{ mx: "auto" }} /> : t("rfTitle")}
        </Typography>
      </motion.div>

      <Box
        sx={{
          maxWidth: "1200px",
          mx: "auto",
          p: isMobile ? 2 : 3,
          borderRadius: isMobile ? 2 : 3,
        }}
      >
        {loading ? (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          >
            <Box sx={{ mb: isMobile ? 2 : 3 }}>
              <Skeleton variant="text" width="80%" sx={{ mx: "auto", mb: 1 }} />
              <Skeleton variant="text" width="90%" sx={{ mx: "auto" }} />
              <Skeleton variant="text" width="70%" sx={{ mx: "auto" }} />
            </Box>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          >
            <>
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
            </>
          </motion.div>
        )}

        {loading ? (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
          >
            {Array.from({ length: 6 }).map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ 
                  duration: 0.5, 
                  ease: "easeOut", 
                  delay: 0.7 + (index * 0.1) 
                }}
              >
                <Box
                  sx={{
                    p: isMobile ? 1.5 : 2,
                    borderRadius: isMobile ? 2 : 3,
                    mb: isMobile ? 2 : 3,
                    backgroundColor: "#fff",
                    borderLeft: isMobile
                      ? `4px solid #e0e0e0`
                      : `6px solid #e0e0e0`,
                    boxShadow: "0px 1px 4px rgba(0,0,0,0.05)",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "flex-start", mb: isMobile ? 0.5 : 1 }}>
                    <Skeleton variant="circular" width={isMobile ? 24 : 30} height={isMobile ? 24 : 30} sx={{ mr: isMobile ? 1 : 2 }} />
                    <Skeleton variant="text" width="70%" height={isMobile ? 20 : 24} />
                  </Box>
                  <Skeleton variant="text" width="95%" height={isMobile ? 16 : 20} sx={{ ml: isMobile ? "28px" : "38px" }} />
                  <Skeleton variant="text" width="85%" height={isMobile ? 16 : 20} sx={{ ml: isMobile ? "28px" : "38px" }} />
                </Box>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
          >
            {points.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ 
                  duration: 0.5, 
                  ease: "easeOut", 
                  delay: 0.7 + (index * 0.1) 
                }}
              >
                <Box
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
              </motion.div>
            ))}
          </motion.div>
        )}

        <Divider sx={{ marginY: isMobile ? 2 : 3 }} />
        {loading ? (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.9 }}
          >
            <Skeleton variant="text" width="70%" sx={{ mx: "auto" }} />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.9 }}
          >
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
          </motion.div>
        )}
      </Box>
    </Box>
  );
};

export default RefundPolicy;
