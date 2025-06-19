import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  useTheme,
  useMediaQuery,
  Skeleton,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import QuestionAnswerIcon from "@mui/icons-material/QuestionAnswer";
import { colors, fonts, size } from "../ColorFont/color";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const FAQs = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500); // Simulate loading for 500ms
    return () => clearTimeout(timer);
  }, []);

  const faqs = [
    {
      question: t("question1"),
      answer: t("answer1"),
    },
    {
      question: t("question2"),
      answer: t("answer2"),
    },
    {
      question: t("question3"),
      answer: t("answer3"),
    },
    {
      question: t("question4"),
      answer: t("answer4"),
    },
    {
      question: t("question5"),
      answer: t("answer5"),
    },
    {
      question: t("question6"),
      answer: t("answer6"),
    },
  ];

  return (
    <Box sx={{ margin: isMobile ? "8px" : "14px" }}>
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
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
          {loading ? <Skeleton variant="text" width="60%" sx={{ mx: "auto" }} /> : t("faqsTitle")}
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
        {/* Header Section */}
        {loading ? (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          >
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", mb: isMobile ? 2 : 3 }}>
              <Skeleton variant="circular" width={isMobile ? 24 : 30} height={isMobile ? 24 : 30} sx={{ mr: 1 }} />
              <Skeleton variant="text" width="40%" height={isMobile ? 24 : 30} />
            </Box>
          </motion.div>
        ) : (
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: isMobile ? 2 : 3,
            }}
          >
            <QuestionAnswerIcon sx={{ 
              mr: 1, 
              color: colors.primary_dark,
              fontSize: isMobile ? 24 : 30
            }} />
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: isMobile ? size.formLabel : "20px",
                fontWeight: 700,
                color: colors.primary_dark,
              }}
            >
              {t("faqsSubTitle")}
            </Typography>
          </Box>
        </motion.div>
        )}

        {/* FAQs List */}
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
                <Accordion
                  sx={{
                    mb: isMobile ? 1.5 : 2,
                    borderRadius: isMobile ? "8px" : "10px",
                    overflow: "hidden",
                    borderLeft: isMobile ? `4px solid #e0e0e0` : `6px solid #e0e0e0`,
                    backgroundColor: "#fff",
                    boxShadow: "0px 1px 4px rgba(0,0,0,0.05)",
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon sx={{ color: "#e0e0e0", fontSize: isMobile ? 20 : 24 }} />}
                    aria-controls={`panel${index}-content`}
                    id={`panel${index}-header`}
                    sx={{
                      fontFamily: fonts.poppins,
                      fontWeight: 600,
                      fontSize: isMobile ? size.smallLabel : "16px",
                      padding: isMobile ? "8px 12px" : "14px",
                      color: colors.dark,
                      minHeight: isMobile ? "48px" : "64px",
                      "& .MuiAccordionSummary-content": {
                        margin: isMobile ? "8px 0" : "12px 0",
                      }
                    }}
                  >
                    <Skeleton variant="text" width="80%" height={isMobile ? 20 : 24} />
                  </AccordionSummary>
                  <AccordionDetails 
                    sx={{ 
                      backgroundColor: "#fff", 
                      p: isMobile ? 1.5 : 2,
                      pt: isMobile ? 0 : 2
                    }}
                  >
                    <Skeleton variant="text" width="95%" height={isMobile ? 16 : 20} />
                    <Skeleton variant="text" width="90%" height={isMobile ? 16 : 20} />
                  </AccordionDetails>
                </Accordion>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
          >
            {faqs.map((faq, index) => (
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
              <Accordion
                sx={{
                  mb: isMobile ? 1.5 : 2,
                  borderRadius: isMobile ? "8px" : "10px",
                  overflow: "hidden",
                  borderLeft: isMobile ? `4px solid ${colors.primary_dark}` : `6px solid ${colors.primary_dark}`,
                  backgroundColor: "#fff",
                  transition: isMobile ? "none" : "transform 0.2s ease-in-out",
                  "&:hover": {
                    transform: isMobile ? "none" : "scale(1.02)",
                    backgroundColor: colors.background_light,
                  },
                }}
              >
                <AccordionSummary
                  expandIcon={
                    <ExpandMoreIcon sx={{ 
                      color: colors.primary_dark,
                      fontSize: isMobile ? 20 : 24
                    }} />
                  }
                  aria-controls={`panel${index}-content`}
                  id={`panel${index}-header`}
                  sx={{
                    fontFamily: fonts.poppins,
                    fontWeight: 600,
                    fontSize: isMobile ? size.smallLabel : "16px",
                    padding: isMobile ? "8px 12px" : "14px",
                    color: colors.dark,
                    minHeight: isMobile ? "48px" : "64px",
                    "& .MuiAccordionSummary-content": {
                      margin: isMobile ? "8px 0" : "12px 0",
                    }
                  }}
                >
                  {faq.question}
                </AccordionSummary>
                <AccordionDetails 
                  sx={{ 
                    backgroundColor: "#fff", 
                    p: isMobile ? 1.5 : 2,
                    pt: isMobile ? 0 : 2
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: isMobile ? "12px" : "14px",
                      color: colors.text,
                      lineHeight: 1.5,
                    }}
                  >
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            </motion.div>
            ))}
          </motion.div>
        )}

        {/* Contact Support Section */}
        {loading ? (
          <Box sx={{ mt: isMobile ? 3 : 5, p: isMobile ? 2 : 3, backgroundColor: "#fff", borderRadius: isMobile ? 2 : 4, boxShadow: "0px 1px 4px rgba(0,0,0,0.05)", textAlign: "center" }}>
            <Skeleton variant="text" width="60%" sx={{ mx: "auto", mb: 1 }} />
            <Skeleton variant="text" width="90%" sx={{ mx: "auto" }} />
            <Skeleton variant="text" width="80%" sx={{ mx: "auto" }} />
          </Box>
        ) : (
        <Box
          sx={{
            mt: isMobile ? 3 : 5,
            p: isMobile ? 2 : 3,
            backgroundColor: "#fff",
            border: `1px solid ${colors.primary_dark}`,
            borderRadius: isMobile ? 2 : 4,
            textAlign: "center",
            boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mb: 1,
            }}
          >
            <Typography
              sx={{
                fontWeight: 700,
                fontFamily: fonts.poppins,
                fontSize: isMobile ? size.smallLabel : "16px",
                color: colors.dark,
              }}
            >
              {t("help")}
            </Typography>
          </Box>

          {/* Contact Info */}
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: isMobile ? "12px" : "14px",
              color: colors.dark,
              lineHeight: 1.5,
            }}
          >
            {t("contactUs")}{" "}
            <a
              href="mailto:krushisetu@gmail.com"
              style={{
                color: colors.primary_dark,
                textDecoration: "none",
                fontWeight: "bold",
                transition: "color 0.3s ease-in-out",
                fontSize: isMobile ? "12px" : "14px",
              }}
              onMouseOver={(e) => (e.target.style.color = "#000000")}
              onMouseOut={(e) => (e.target.style.color = colors.primary_dark)}
            >
               Krushisetuexporter@gmail.com
            </a>{" "}
            {t("orCall")}{" "}
            <a
              href="tel:+917040180680"
              style={{
                color: colors.primary_dark,
                textDecoration: "none",
                fontWeight: "bold",
                transition: "color 0.3s ease-in-out",
                fontSize: isMobile ? "12px" : "14px",
              }}
              onMouseOver={(e) => (e.target.style.color = "#000000")}
              onMouseOut={(e) => (e.target.style.color = colors.primary_dark)}
            >
              {t("number")}
            </a>
            .
          </Typography>
        </Box>
        )}
      </Box>
    </Box>
  );
};

export default FAQs;