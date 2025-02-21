import * as React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Divider,
  Paper,
  Button,
} from "@mui/material";
import { fontGrid } from "@mui/material/styles/cssUtils";
import { colors, fonts, size } from "../ColorFont/color";
import { Agriculture, Flag, Visibility } from "@mui/icons-material";

const data = [
  {
    text: "Farmers can list their crops with full details like quantity, location, and harvest time.",
    image: "file.png", // Replace with actual image path
  },
  {
    text: "Buyers can search for their required product based on location and quantity.",
    image: "search.png",
  },
  {
    text: "We offer verified contacts, ensuring trust and quality in every transaction.",
    image: "trust.png",
  },
  {
    text: "Additional services like transportation, packaging, and skilled labor make the trading process seamless.",
    image: "fair-trade.png",
  },
];

const info = [
  {
    title: "Direct Connections",
    text: " No middlemen, ensuring better profits for farmers and better deals for buyers.",
    image: "connection.png", // Replace with actual image path
  },
  {
    title: "User-Friendly Platform",
    text: " Easy-to-use website and mobile app for quick registrations and transactions.",
    image: "friends.png",
  },
  {
    title: "Affordable & Transparent Pricing",
    text: "Farmers list for free, and buyers get direct contacts with simple subscription plans.",
    image: "rupees.png",
  },
  {
    title: "Agricultural Growth & Innovation",
    text: " We empower rural farmers with digital tools and market insights to help them grow their business.",
    image: "grow.png",
  },
];

const About = () => {
  return (
    <>
      <Box sx={{ margin: "14px" }}>
        <Box>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontWeight: 600,
              fontSize: size.title,
              color: colors.primary_dark,
              marginBottom: 5,
            }}
          >
            About Us
          </Typography>
        </Box>

        <Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              marginBottom: 2,
            }}
          >
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontWeight: 600,
                color: colors.primary_dark,
                fontSize: 30,
                textAlign: "center",
              }}
            >
              Empowering Farmers, Connecting Buyers, <br /> The Future of
              Agriculture Starts Here!
            </Typography>
          </Box>

          <Box>
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                textAlign: "center",
                fontSize: size.label,
              }}
            >
              Welcome to{" "}
              <Typography
                component="span"
                sx={{
                  fontFamily: fonts.poppins,
                  fontWeight: 600,
                  color: colors.primary_dark,
                  fontSize: size.label,
                }}
              >
                KrushiSetu
              </Typography>
              , a revolutionary agritech platform dedicated to bridging the gap
              between farmers and buyers. We are on a mission to simplify
              agricultural trade, ensuring that farmers get fair value for their
              produce while buyers find authentic, high-quality crops directly
              from the source.
            </Typography>
          </Box>
        </Box>
        <Divider sx={{ marginTop: 5 }} />

        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            marginTop: 5,
          }}
        >
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontWeight: 600,
              fontSize: 30,
              color: colors.primary_dark,
              marginBottom: 2,
            }}
          >
            Who we are?
          </Typography>
        </Box>

        <Box>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.label,
              textAlign: "center",
            }}
          >
            We are a team of passionate individuals with deep roots in the
            agricultural and technology sectors. Our founder, coming from a
            farmer’s family, understands the challenges farmers face in selling
            their crops at the right price. Leveraging technology and digital
            innovation, we aim to eliminate middlemen and create a direct,
            transparent, and profitable ecosystem for farmers and buyers.
          </Typography>
        </Box>
        <Divider sx={{ marginTop: 5 }} />

        <Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              marginTop: 5,
            }}
          >
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontWeight: 600,
                fontSize: 30,
                color: colors.primary_dark,
              }}
            >
              What we do?
            </Typography>
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: size.subtitle,
                textAlign: "center",
                marginTop: 2,
                fontWeight: 600,
              }}
            >
              At{" "}
              <Typography
                component="span"
                sx={{
                  fontFamily: fonts.poppins,
                  fontWeight: 600,
                  fontSize: size.subtitle,
                  color: colors.primary_dark,
                }}
              >
                KrushiSetu
              </Typography>
              , we provide a smart, digital marketplace where
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: 3,
            }}
          >
            {data.map((item, index) => (
              <Paper
                elevation={5}
                key={index}
                sx={{
                  borderRadius: 5,
                  padding: 1,
                  marginTop: 5,
                  width: "90%", // Responsive width
                  maxWidth: "400px", // Prevents content from stretching too wide
                  height: "auto", // Adjust height dynamically
                  minHeight: "35vh", // Ensures proper spacing
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  background: colors.primary_light,
                  transition: "background 0.3s ease-in-out",
                  textAlign: "center",
                  "&:hover": {
                    background: colors.primary,
                  },
                }}
              >
                <Box
                  component="img"
                  src={item.image}
                  alt="Feature Image"
                  sx={{
                    width: "60px", // Fixed size for consistency
                    height: "60px",
                    marginBottom: 2,
                  }}
                />
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.text,
                    textAlign: "center",
                    fontWeight: 600,
                    wordWrap: "break-word", // Prevents overflow of long words
                    paddingX: 2, // Adds horizontal padding for better spacing
                  }}
                >
                  {item.text}
                </Typography>
              </Paper>
            ))}
          </Box>
        </Box>
        <Divider sx={{ marginTop: 5 }} />

        <Box>
          <Box>
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontWeight: 600,
                fontSize: 30,
                color: colors.primary_dark,
                marginTop: 5,
                textAlign: "center",
              }}
            >
              Why choose KrushiSetu?
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: 5,
            }}
          >
            {info.map((item, index) => (
              <Paper
                elevation={5}
                key={index}
                sx={{
                  borderEndStartRadius: 50,
                  borderTopRightRadius: 50,
                  padding: 1,
                  marginTop: 5,
                  width: "90%", // Make it responsive
                  maxWidth: "400px", // Prevent overflow on larger screens
                  height: "auto", // Adjust height dynamically based on content
                  minHeight: "40vh", // Ensures proper spacing
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  background: colors.primary_light,
                  transition: "background 0.3s ease-in-out",
                  "&:hover": {
                    background: colors.primary,
                  },
                }}
              >
                <Box
                  component="img"
                  src={item.image}
                  alt="Feature Image"
                  sx={{
                    width: "60px", // Keep the image size fixed
                    height: "60px",
                    marginBottom: 2,
                  }}
                />
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.text,
                    fontWeight: 600,
                    textAlign: "center",
                    color: colors.primary_dark,
                    marginBottom: 1,
                    wordWrap: "break-word", // Ensures long words don't overflow
                  }}
                >
                  {item.title}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    textAlign: "center",
                    fontWeight: 600,
                    paddingX: 2, // Adds padding to prevent text from touching edges
                  }}
                >
                  {item.text}
                </Typography>
              </Paper>
            ))}
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 3,
            marginTop: 20,
            gap: 4,
            padding: 5,
            minHeight: "50vh",
            background:
              "linear-gradient(135deg,rgb(40, 128, 46), #2E7D32, #388E3C)", // Fresh green gradient
          }}
        >
          {[
            {
              icon: (
                <Visibility
                  sx={{
                    fontSize: 60,
                    color: "white",
                  }}
                />
              ),
              title: "Our Vision",
              text: "To digitize and revolutionize Indian agriculture, making it profitable, efficient, and transparent for every farmer and buyer.",
            },
            {
              icon: (
                <Flag
                  sx={{
                    fontSize: 60,
                    color: "white",
                  }}
                />
              ),
              title: "Our Mission",
              text: "To become India’s leading agritech platform, connecting millions of farmers to a wide network of buyers, exporters, and businesses, ensuring fair trade and sustainable growth.",
            },
          ].map((item, index) => (
            <Paper
              key={index}
              elevation={10}
              sx={{
                borderRadius: 5,
                padding: 2,
                width: { xs: "90%", md: "40%" },
                height: "40vh", // Fixed height to keep all cards equal
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                boxShadow: "0px 8px 20px rgba(0, 100, 0, 0.3)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                transition: "transform 0.3s ease-in-out, box-shadow 0.3s",
                overflow: "hidden", // Prevents content from overflowing
                "&:hover": {
                  transform: "translateY(-8px)",
                  // boxShadow: "0px 12px 25px rgba(0, 255, 0, 0.4)",
                },
              }}
            >
              {item.icon}
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontWeight: 600,
                  fontSize: 25,
                  color: "white",
                }}
              >
                {item.title}
              </Typography>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  maxWidth: "90%", // Prevents text from stretching out of the card
                  overflowWrap: "break-word", // Ensures text doesn't overflow
                }}
              >
                {item.text}
              </Typography>
            </Paper>
          ))}
        </Box>

        <Box
          sx={{
            marginTop: 10,
            width: "100%",
            minHeight: "50vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            padding: 5,
            background:
              "linear-gradient(135deg,rgb(40, 128, 46), #2E7D32, #388E3C)", // Green gradient
            color: "#fff",
            borderRadius: 3,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Icon */}
          <Agriculture
            sx={{ fontSize: 60, color: "#FFEB3B", marginBottom: 2 }}
          />

          {/* Headline */}
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: 25,
              fontWeight: 600,
              marginBottom: 2,
            }}
          >
            Join Us in This Revolution!
          </Typography>

          {/* Description */}
          <Typography
            sx={{
              maxWidth: "90%",
              lineHeight: 1.6,
              marginBottom: 3,
              fontFamily: fonts.poppins,
            }}
          >
            Be part of a movement that transforms agriculture and empowers
            farmers with the power of technology. Whether you’re a farmer
            looking for the best buyers or a business seeking quality produce
            directly from farms,
            <strong> KrushiSetu </strong> is your trusted partner.
          </Typography>

          {/* Call to Action Button */}
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#FFEB3B", // Yellow button for contrast
              color: "#2E7D32",
              fontWeight: 700,
              padding: "10px 25px",
              borderRadius: "30px",
              fontSize: "1rem",
              transition: "0.3s",
              "&:hover": {
                backgroundColor: "#FBC02D",
                transform: "scale(1.05)",
              },
              fontFamily: fonts.poppins,
            }}
          >
            Join Now
          </Button>
        </Box>

        <Box sx={{marginBottom:5}} >
          <Typography sx={{fontFamily:fonts.poppins, fontWeight:600, fontSize:30, marginBottom:2, color:colors.primary_dark, textAlign:'center', marginTop:10}}>
            "Let’s build a better future for agriculture together!"
          </Typography>
        </Box>
      </Box>
    </>
  );
};

export default About;
