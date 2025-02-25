import React from "react";
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Paper,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import QuestionAnswerIcon from "@mui/icons-material/QuestionAnswer";
import ContactSupportIcon from "@mui/icons-material/ContactSupport";
import { colors, fonts, size } from "../ColorFont/color";

const FAQs = () => {
  const faqs = [
    {
      question: "What is Krushisetu?",
      answer:
        "Krushisetu is an online platform that connects farmers directly with buyers, streamlining the agricultural marketplace.",
    },
    {
      question: "How does it work?",
      answer:
        "Farmers register and list their crops on the platform. Buyers can search for specific crops and purchase farmer contact details.",
    },
    {
      question: "Is there any registration fee for farmers?",
      answer: "No, farmers can register on Krushisetu for free.",
    },
    {
      question: "How do buyers get farmer contact details?",
      answer:
        "Buyers can purchase 10 farmer contacts for ₹1000 after a free trial.",
    },
    {
      question: "Can I list multiple crops as a farmer?",
      answer:
        "Yes, you can list multiple crops with different details for each crop.",
    },
    {
      question: "How do I contact customer support?",
      answer:
        "You can reach us at krushisetu@gmail.com or call us at 7040180680.",
    },
  ];

  return (
    <Box sx={{ margin: "14px" }}>
      <Typography
        sx={{
          fontFamily: fonts.poppins,
          fontWeight: 600,
          fontSize: size.title,
          color: colors.primary_dark,
          marginBottom: 5,
        }}
      >
        Frequently Asked Questions (FAQs)
      </Typography>

      <Paper
        elevation={3}
        sx={{
          padding: 2,
          borderRadius: 3,
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 3,
          }}
        >
          <QuestionAnswerIcon sx={{ marginRight: 1 }} />
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.title,
              fontWeight: 600,
            }}
          >
            Your Questions Answered
          </Typography>
        </Box>

        {faqs.map((faq, index) => (
          <Accordion key={index} sx={{ marginBottom: 2 }}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls={`panel${index}-content`}
              id={`panel${index}-header`}
              sx={{
                fontFamily: fonts.poppins,
                fontWeight: 600,
                backgroundColor: colors.primary,
                // borderRadius: 5,
                "&:hover": { backgroundColor: colors.primary_dark },
                fontSize: size.text,
              }}
            >
              {faq.question}
            </AccordionSummary>
            <AccordionDetails sx={{ backgroundColor: colors.primary_light }}>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.formLabel,
                  color: colors.text,
                }}
              >
                {faq.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}

        <Box
          sx={{
            marginTop: 4,
            padding: 2,
            backgroundColor: colors.primary_light,
            borderRadius: 5,
            textAlign: "center",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              marginBottom: 1,
            }}
          >
            <ContactSupportIcon sx={{ marginRight: 1 }} />
            <Typography
              sx={{
                fontWeight: 600,
                fontFamily: fonts.poppins,
                fontSize: size.label,
              }}
            >
              Need More Help?
            </Typography>
          </Box>

          <Typography
            sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
          >
            Contact us at{" "}
            <strong style={{ color: colors.primary_dark }}>
              krushisetu@gmail.com
            </strong>{" "}
            or call us at{" "}
            <strong style={{ color: colors.primary_dark }}>7040180680</strong>.
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default FAQs;
