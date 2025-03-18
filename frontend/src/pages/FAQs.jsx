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
        Frequently Asked Questions (FAQs)
      </Typography>

      <Box
      sx={{
        maxWidth: "1200px",
        mx: "auto",
        p: 3,
        borderRadius: 3,
      }}
    >
      {/* Header Section */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 3,
        }}
      >
        <QuestionAnswerIcon sx={{ mr: 1, color: colors.primary_dark }} />
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: "20px",
            fontWeight: 700,
            color: colors.primary_dark,
          }}
        >
          Your Questions, Answered!
        </Typography>
      </Box>

      {/* FAQs List */}
      {faqs.map((faq, index) => (
        <Accordion
          key={index}
          sx={{
            mb: 2,
            borderRadius: "10px",
            overflow: "hidden",
            borderLeft: `6px solid ${colors.primary_dark}`,
            backgroundColor: "#fff",
            transition: "transform 0.2s ease-in-out",
            "&:hover": {
              transform: "scale(1.02)",
              backgroundColor: colors.background_light,
            },
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: colors.primary_dark }} />}
            aria-controls={`panel${index}-content`}
            id={`panel${index}-header`}
            sx={{
              fontFamily: fonts.poppins,
              fontWeight: 600,
              fontSize: "16px",
              padding: "14px",
              color:colors.dark
            }}
          >
            {faq.question}
          </AccordionSummary>
          <AccordionDetails sx={{ backgroundColor: "#fff", p: 2 }}>
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: "14px",
                color: colors.text,
              }}
            >
              {faq.answer}
            </Typography>
          </AccordionDetails>
        </Accordion>
      ))}

      {/* Contact Support Section */}
      <Box
        sx={{
          mt: 5,
          p: 3,
          backgroundColor: "#fff",
          border: `1px solid ${colors.primary_dark}`,
          borderRadius: 4,
          textAlign: "center",
          boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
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
          {/* <ContactSupportIcon sx={{ mr: 1 }} /> */}
          <Typography
            sx={{
              fontWeight: 700,
              fontFamily: fonts.poppins,
              fontSize: "16px",
              color:colors.dark
            }}
          >
            Need More Help?
          </Typography>
        </Box>

        {/* Contact Info */}
        <Typography sx={{ fontFamily: fonts.poppins, fontSize: "14px",color:colors.dark }}>
          Contact us at{" "}
          <a
            href="mailto:krushisetu@gmail.com"
            style={{
              color: colors.primary_dark,
              textDecoration: "none",
              fontWeight: "bold",
              transition: "color 0.3s ease-in-out",
            }}
            onMouseOver={(e) => (e.target.style.color = "#000000")}
            onMouseOut={(e) => (e.target.style.color = colors.primary_dark)}
          >
            krushisetu@gmail.com
          </a>{" "}
          or call us at{" "}
          <a
            href="tel:+917040180680"
            style={{
              color: colors.primary_dark,
              textDecoration: "none",
              fontWeight: "bold",
              transition: "color 0.3s ease-in-out",
            }}
            onMouseOver={(e) => (e.target.style.color = "#000000")}
            onMouseOut={(e) => (e.target.style.color = colors.primary_dark)}
          >
            7040180680
          </a>
          .
        </Typography>
      </Box>
    </Box>
    </Box>
    
  );
};

export default FAQs;
